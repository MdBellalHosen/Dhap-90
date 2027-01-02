import "server-only";

import { and, asc, desc, eq, ilike, isNull, or } from "drizzle-orm";

import { getDb } from "@/db";
import { prompts, questionGroups, questions, studyLessons, submissions, testSections, words } from "@/db/schema";
import { findExercises } from "@/features/lessons/find";
import { getMistakes } from "@/features/mistakes/queries";
import { getPlan } from "@/features/plan/queries";
import { situationOn } from "@/features/plan/schedule";
import { getResults } from "@/features/results/queries";
import { getEssays } from "@/features/scoring/queries";
import { scoreBand } from "@/features/scoring/feedback-view";
import { examOf } from "@/features/settings/types";
import { getScores, latestBand } from "@/features/scores/queries";
import { questionText } from "@/features/tests/gaps";
import { getAccuracy, getTests } from "@/features/tests/queries";
import type { ExamSkill } from "@/features/tests/types";
import type { User } from "@/lib/auth/session";
import { appToday, isDateString } from "@/lib/dates";

/* What the assistant may read. Each answer is small: it goes back to the AI as text. */

const SKILLS: ExamSkill[] = ["listening", "reading", "writing", "speaking"];

export async function getToday(user: User, date?: string) {
  const plan = await getPlan(user.id);
  const today = appToday();
  const wanted = date && isDateString(date) ? date : today;
  const days = plan.filter((day) => day.date === wanted);
  const situation = situationOn(plan, today);
  return {
    today,
    missed_days: situation.kind === "missed" ? situation.missed : [],
    days: days.map((day) => ({
      day: day.dayNo,
      date: day.date,
      title: day.title.en,
      finished: day.done,
      tasks: day.tasks.map((task) => ({
        name: task.title.en,
        minutes: user.settings.dayLength === "short" ? task.shortMinutes : task.minutes,
        done: day.tasksDone.includes(task.key),
      })),
    })),
    plan_started: plan.length > 0,
  };
}

export async function getProgress(user: User) {
  const [scores, accuracy, plan, lessons] = await Promise.all([
    getScores(user.id),
    getAccuracy(user.id),
    getPlan(user.id),
    getResults(user.id, "lesson"),
  ]);
  return {
    target: user.settings.targetBand,
    exam_date: user.settings.examDate,
    version: examOf(user.settings),
    latest_bands: Object.fromEntries(SKILLS.map((skill) => [skill, latestBand(scores, skill)])),
    last_tests: scores.slice(0, 8).map(({ skill, band, raw, date }) => ({ skill, band, raw, date })),
    weakest_question_types: accuracy
      .filter((row) => row.total >= 3)
      .map((row) => ({ type: row.type, skill: row.skill, right: row.right, total: row.total }))
      .sort((a, b) => a.right / a.total - b.right / b.total)
      .slice(0, 6),
    days_finished: plan.filter((day) => day.done).length,
    lessons_done: lessons.size,
  };
}

export async function explainMistakes(user: User, count: number, skill?: string) {
  const { open } = await getMistakes(user.id);
  const list = open
    .filter((one) => !skill || one.skill === skill)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, count);
  const exercises = await findExercises(list.flatMap((one) => one.exerciseKey ?? []));
  const details = await Promise.all(
    list.map(async (one) => {
      const source = one.questionId ? await questionDetails(one.questionId) : null;
      const exercise = one.exerciseKey ? exercises.get(one.exerciseKey) : undefined;
      return {
        skill: one.skill,
        question: one.text,
        their_answer: one.lastValue,
        right_answer: source?.accepted ?? exercise?.exercise.accepted ?? one.rightAnswer,
        explanation: source?.explanation ?? exercise?.exercise.explain.en ?? one.note,
        evidence: source?.evidence,
        times_wrong: one.timesWrong,
      };
    }),
  );
  return { open_mistakes: open.length, mistakes: details };
}

/** One question with what proves its answer. Used when the learner presses "Explain this". */
export async function questionDetails(id: string) {
  const [row] = await getDb()
    .select({ question: questions, group: questionGroups, section: testSections })
    .from(questions)
    .innerJoin(questionGroups, eq(questionGroups.id, questions.groupId))
    .innerJoin(testSections, eq(testSections.id, questionGroups.sectionId))
    .where(eq(questions.id, id));
  if (!row) return null;
  const { question, group, section } = row;
  const source =
    section.passage?.find((paragraph) => paragraph.en.includes(question.evidence))?.en ??
    section.script?.flatMap((item) => (item.kind === "line" && item.en.includes(question.evidence) ? [item.en] : []))[0];
  return {
    id: question.id,
    type: group.type,
    instruction: group.instruction.en,
    question: questionText({ ...group, questions: [question] }, question.number),
    choices: question.options ?? group.options ?? undefined,
    accepted: [...question.accepted, ...question.extraAccepted],
    evidence: question.evidence,
    paragraph: source,
    explanation: question.explain.en,
  };
}

export async function exerciseDetails(key: string) {
  const found = (await findExercises([key])).get(key);
  if (!found) return null;
  const { exercise, title } = found;
  return {
    lesson: title.en,
    question: exercise.prompt,
    heard: exercise.say,
    choices: exercise.options,
    accepted: exercise.accepted,
    explanation: exercise.explain.en,
  };
}

export async function lastFeedback(user: User, count: number) {
  const essays = (await getEssays(user.id)).slice(0, count);
  const [spoken] = await getDb()
    .select()
    .from(submissions)
    .where(and(eq(submissions.userId, user.id), eq(submissions.skill, "speaking"), eq(submissions.state, "done")))
    .orderBy(desc(submissions.id))
    .limit(1);
  return {
    essays: essays.map(({ work, title, part }) => ({
      task: part,
      title: title.en,
      text: work.text.slice(0, 3500),
      band: work.score ? scoreBand(work.score) : null,
      criteria: work.score?.criteria.map((one) => ({ name: one.key, band: one.band, why: one.why.en })),
      corrections: work.score?.feedback.corrections.map((one) => ({ wrong: one.wrong, right: one.right, why: one.why.en })),
    })),
    last_speaking: spoken ? { said: spoken.text.slice(0, 2500) } : null,
  };
}

export async function searchContent(user: User, query: string) {
  const like = `%${query.replace(/[\\%_]/g, "\\$&")}%`;
  const db = getDb();
  const [lessonRows, wordRows, promptRows, tests] = await Promise.all([
    db
      .select({ id: studyLessons.id, title: studyLessons.titleEn, titleBn: studyLessons.titleBn, day: studyLessons.dayNo })
      .from(studyLessons)
      .where(
        and(
          isNull(studyLessons.archivedAt),
          or(isNull(studyLessons.exam), eq(studyLessons.exam, examOf(user.settings))),
          or(ilike(studyLessons.titleEn, like), ilike(studyLessons.titleBn, like)),
        ),
      )
      .orderBy(asc(studyLessons.position))
      .limit(8),
    db
      .select({ id: words.id, en: words.en, pos: words.pos, bn: words.bn, meaning: words.meaning, example: words.example, own: words.userId })
      .from(words)
      .where(and(isNull(words.archivedAt), or(isNull(words.userId), eq(words.userId, user.id)), or(ilike(words.en, like), ilike(words.bn, like))))
      .orderBy(asc(words.position))
      .limit(8),
    db
      .select({ id: prompts.id, title: prompts.titleEn, skill: prompts.skill, part: prompts.part })
      .from(prompts)
      .where(or(ilike(prompts.titleEn, like), ilike(prompts.titleBn, like), ilike(prompts.topic, like)))
      .limit(8),
    getTests(),
  ]);
  const needle = query.toLowerCase();
  return {
    lessons: lessonRows.map((row) => ({ ...row, link: `/lessons/${row.id}` })),
    words: wordRows.map(({ own, ...row }) => ({ ...row, own: own !== null })),
    tasks: promptRows.map((row) => ({ ...row, link: `/${row.skill}/${row.id}` })),
    tests: tests
      .filter((test) => `${test.title.en} ${test.title.bn}`.toLowerCase().includes(needle))
      .slice(0, 8)
      .map((test) => ({ id: test.id, title: test.title.en, own: test.own })),
  };
}
