import "server-only";

import { randomUUID } from "node:crypto";

import { and, asc, eq, isNull, or, sql } from "drizzle-orm";
import { cookies } from "next/headers";
import { z } from "zod";

import { getDb } from "@/db";
import type { Db } from "@/db/connect";
import {
  attempts,
  bandTables,
  planDays,
  questionGroups,
  questions,
  studyLessons,
  tests,
  testSections,
  users,
  wordReviews,
  words,
} from "@/db/schema";
import { PLACES, TABS } from "@/components/menu";
import { TARGET_BANDS } from "@/features/settings/types";
import { testRows } from "@/features/tests/rows";
import { insertOwn, ownInput } from "@/features/words/own";
import { PARTS_OF_SPEECH } from "@/features/words/types";
import type { User } from "@/lib/auth/session";
import { addDays, appToday, daysBetween, formatDate, isDateString } from "@/lib/dates";
import { LANGS, num, type Text } from "@/lib/i18n";
import { LANG_COOKIE, THEME_COOKIE, THEMES } from "@/lib/prefs";

import { TEST_TYPES, writeLesson, writeTest } from "./author";
import { lessonShape, testShape, toLesson, toTest } from "./author-shapes";

/* Everything the chat can change (PRD 10). Nothing outside this list is possible. */

type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

/** The AI asked for something that cannot be done. The message goes back to it, so it can tell the learner. */
export class Refused extends Error {}

export type Change = { label: Text; before: unknown; after: unknown; href?: string };
type Draft<P> = { label: Text; preview: string[]; payload: P };

type Direct<A extends z.ZodType> = {
  kind: "direct";
  about: string;
  args: A;
  apply: (tx: Tx, user: User, args: z.infer<A>) => Promise<Change>;
  undo: (tx: Tx, user: User, before: never, after: never) => Promise<void>;
};
type Asked<A extends z.ZodType, P extends z.ZodType> = {
  /** preview: saved after a look. confirm: something goes away. */
  kind: "preview" | "confirm";
  about: string;
  args: A;
  payload: P;
  draft: (user: User, args: z.infer<A>) => Promise<Draft<z.infer<P>>>;
  apply: (tx: Tx, user: User, payload: z.infer<P>) => Promise<Change>;
  undo: (tx: Tx, user: User, before: never, after: never) => Promise<void>;
};

const direct = <A extends z.ZodType>(one: Omit<Direct<A>, "kind">): Direct<A> => ({ kind: "direct", ...one });
const asked = <A extends z.ZodType, P extends z.ZodType>(one: Asked<A, P>): Asked<A, P> => one;

const dateText = z.string().refine(isDateString, "Use YYYY-MM-DD");
const dayNo = z.number().int().min(1).max(90);
const level = z.string().trim().max(60).default("B1");
const said = (date: string): Text => ({ en: formatDate(date, "en"), bn: formatDate(date, "bn") });

/* Plan */

type DayDate = { dayNo: number; date: string };

async function datesOf(tx: Tx, user: User): Promise<(DayDate & { done: boolean })[]> {
  const rows = await tx
    .select({ dayNo: planDays.dayNo, date: planDays.date, completedAt: planDays.completedAt })
    .from(planDays)
    .where(eq(planDays.userId, user.id))
    .orderBy(asc(planDays.dayNo));
  if (rows.length === 0) throw new Refused("The plan has not been started yet.");
  return rows.map((row) => ({ dayNo: row.dayNo, date: row.date, done: row.completedAt !== null }));
}

async function setDates(tx: Tx, user: User, list: DayDate[]) {
  for (const { dayNo: no, date } of list) {
    await tx
      .update(planDays)
      .set({ date })
      .where(and(eq(planDays.userId, user.id), eq(planDays.dayNo, no)));
  }
}

/* Settings */

type Patch = Partial<Pick<User["settings"], "targetBand" | "dayLength" | "examDate" | "exam" | "hidden">>;

/** Read again, because one message can change two things. */
async function settingsNow(tx: Tx, user: User): Promise<User["settings"]> {
  const [row] = await tx.select({ settings: users.settings }).from(users).where(eq(users.id, user.id)).for("update");
  return { ...user.settings, ...row?.settings };
}

async function patchSettings(tx: Tx, user: User, patch: Patch): Promise<Patch> {
  const now = await settingsNow(tx, user);
  const before = Object.fromEntries(Object.keys(patch).map((key) => [key, now[key as keyof Patch] ?? null])) as Patch;
  await tx
    .update(users)
    .set({ settings: sql`${users.settings} || ${JSON.stringify(patch)}::jsonb` })
    .where(eq(users.id, user.id));
  return before;
}

const undoSettings = async (tx: Tx, user: User, before: Patch) => {
  await patchSettings(tx, user, before.hidden === null ? { ...before, hidden: [] } : before);
};

const COOKIE = { path: "/", maxAge: 365 * 86_400, sameSite: "lax" } as const;

async function setCookie(name: string, value: string, normal: string): Promise<string> {
  const jar = await cookies();
  const before = jar.get(name)?.value ?? normal;
  jar.set(name, value, COOKIE);
  return before;
}

const SECTIONS = PLACES.filter((item) => item.href !== "/" && item.href !== "/settings" && item.href !== "/ai");

/* Words */

const WORD_FIELDS = { bn: words.bn, meaning: words.meaning, example: words.example, exampleBn: words.exampleBn, goesWith: words.goesWith };

async function findWord(tx: Tx, user: User, en: string, pos?: string) {
  const rows = await tx
    .select()
    .from(words)
    .where(
      and(
        sql`lower(${words.en}) = lower(${en})`,
        isNull(words.archivedAt),
        or(isNull(words.userId), eq(words.userId, user.id)),
      ),
    )
    .orderBy(sql`${words.userId} is null`, asc(words.position));
  const fitting = pos ? rows.filter((row) => row.pos === pos) : rows;
  if (fitting.length === 0) throw new Refused(`The word "${en}" is not in the list.`);
  if (fitting.length > 1 && !pos && new Set(fitting.map((row) => row.pos)).size > 1) {
    throw new Refused(`"${en}" is there more than once: ${fitting.map((row) => `${row.pos} (${row.bn})`).join(", ")}. Give "pos".`);
  }
  return fitting[0]!;
}

/* Tests and lessons of the learner's own */

const ownId = () => `own-${randomUUID().slice(0, 13)}`;

async function insertTest(tx: Tx, user: User, made: z.infer<typeof testShape>): Promise<Change> {
  const test = toTest(ownId(), made);
  const { sectionRows, groupRows, questionRows } = testRows([test]);
  await tx.insert(tests).values({
    id: test.id,
    kind: test.kind,
    position: 1000,
    titleEn: test.title.en,
    titleBn: test.title.bn,
    userId: user.id,
  });
  await tx.insert(testSections).values(sectionRows);
  await tx.insert(questionGroups).values(groupRows);
  await tx.insert(questions).values(questionRows);
  return {
    label: { en: `New reading practice: ${made.title}`, bn: `নতুন reading practice: ${made.title}` },
    before: null,
    after: { id: test.id },
    href: "/tests",
  };
}

const archive = (at: Date | null) => ({ archivedAt: at });

/** What goes away with a word, so that it can come back. */
type WordBefore = {
  review: { step: number; dueOn: string | null; right: number; wrong: number; sentence: string } | null;
};

const archivable = z.object({ type: z.enum(["word", "lesson", "test"]), id: z.string().min(1).max(80) });

async function findOwn(user: User, { type, id }: z.infer<typeof archivable>): Promise<{ id: string; name: string }> {
  const db = getDb();
  const mine = { word: words, lesson: studyLessons, test: tests }[type];
  const [row] = await db
    .select({ id: mine.id, name: type === "word" ? words.en : type === "lesson" ? studyLessons.titleEn : tests.titleEn })
    .from(mine)
    .where(
      and(
        eq(mine.userId, user.id),
        isNull(mine.archivedAt),
        type === "word" ? or(eq(words.id, id), sql`lower(${words.en}) = lower(${id})`) : eq(mine.id, id),
      ),
    );
  if (!row) throw new Refused(`Only the learner's own words, lessons and tests can be put away, and there is no such ${type}. Use search_content to find its id.`);
  return row;
}

const lessonSet = z.object({ made: lessonShape, withRule: z.boolean() });

const lessonAction = (withRule: boolean) =>
  asked({
    kind: "preview",
    about: withRule
      ? 'Writes a new lesson with a rule, examples and exercises. args: {"topic": string in English, "level": "A1".."C1", "count": number of exercises 5-12}'
      : 'Writes a set of practice questions on grammar or words. args: {"topic": string in English, "level": "A1".."C1", "count": 3-15}. For reading questions use create_test_draft.',
    args: z.object({ topic: z.string().trim().min(2).max(200), level, count: z.number().int().min(3).max(15).default(8) }),
    payload: lessonSet,
    draft: async (_user, args) => {
      const made = await writeLesson({ ...args, withRule });
      return {
        label: withRule
          ? { en: `New lesson: ${made.title_en}`, bn: `নতুন lesson: ${made.title_bn}` }
          : { en: `New practice: ${made.title_en}`, bn: `নতুন practice: ${made.title_bn}` },
        preview: [
          ...made.points.map((point) => point.text_en),
          ...made.exercises.map((one, i) => `${i + 1}. ${one.question} → ${one.answers[0]}`),
        ],
        payload: { made, withRule },
      };
    },
    apply: async (tx, user, { made }) => {
      const { id, kind, title, minutes, dayNo: _day, slot: _slot, ...body } = toLesson(ownId(), made);
      void _day;
      void _slot;
      await tx.insert(studyLessons).values({
        id,
        kind,
        position: 10_000,
        titleEn: title.en,
        titleBn: title.bn,
        minutes,
        body,
        userId: user.id,
      });
      return {
        label: { en: `New lesson: ${title.en}`, bn: `নতুন lesson: ${title.bn}` },
        before: null,
        after: { id },
        href: `/lessons/${id}`,
      };
    },
    undo: async (tx, user, _before: null, after: { id: string }) => {
      await tx
        .update(studyLessons)
        .set(archive(new Date()))
        .where(and(eq(studyLessons.id, after.id), eq(studyLessons.userId, user.id)));
    },
  });

const questionChange = z.object({
  question_id: z.string().min(1).max(80),
  prompt: z.string().trim().min(1).max(500).optional(),
  accepted: z.array(z.string().trim().min(1).max(100)).min(1).max(8).optional(),
  explain_en: z.string().trim().min(1).max(600).optional(),
  explain_bn: z.string().trim().min(1).max(600).optional(),
});

const lessonChange = z.object({
  lesson_id: z.string().min(1).max(60),
  title_en: z.string().trim().min(1).max(100).optional(),
  title_bn: z.string().trim().min(1).max(100).optional(),
  add_point_en: z.string().trim().min(1).max(600).optional(),
  add_point_bn: z.string().trim().min(1).max(600).optional(),
});

const bandChange = z.object({
  paper: z.enum(["listening", "reading_academic", "reading_general"]),
  band: z.number().min(2.5).max(9),
  raw_min: z.number().int().min(1).max(40),
});

export const CHANGES = {
  add_words: direct({
    about:
      'Adds words to the learner\'s own list and review. args: {"words": [{"en", "pos": "n|v|adj|adv|prep|conj|phr", "bn": Bangla meaning, "meaning": simple English, "example": English sentence, "exampleBn": its Bangla}]}, 1 to 20 words. Choose useful IELTS words, not very easy ones, unless told otherwise.',
    args: z.object({ words: z.array(ownInput).min(1).max(20) }),
    apply: async (tx, user, args) => {
      const added = await insertOwn(tx, user.id, args.words.map((one) => ({ ...one, source: one.source || "Chat" })));
      if (added.length === 0) throw new Refused("All of these words are already in the learner's own list.");
      const names = added.map((one) => one.en).join(", ");
      return {
        label: {
          en: `${added.length === 1 ? "1 new word" : `${added.length} new words`}: ${names}`,
          bn: `${num("bn", added.length)}টা নতুন শব্দ: ${names}`,
        },
        before: null,
        after: { ids: added.map((one) => one.id) },
        href: "/words?show=own",
      };
    },
    undo: async (tx, user, _before: null, after: { ids: string[] }) => {
      for (const id of after.ids) await tx.delete(words).where(and(eq(words.id, id), eq(words.userId, user.id)));
    },
  }),

  edit_word: direct({
    about:
      'Changes what the app says about a word. args: {"en": the word, "pos"?: "n|v|adj|...", and one or more of "bn", "meaning", "example", "exampleBn", "goesWith"}',
    args: z
      .object({
        en: z.string().trim().min(1).max(60),
        pos: z.enum(PARTS_OF_SPEECH).optional(),
        bn: z.string().trim().min(1).max(120).optional(),
        meaning: z.string().trim().max(200).optional(),
        example: z.string().trim().max(300).optional(),
        exampleBn: z.string().trim().max(300).optional(),
        goesWith: z.string().trim().max(200).optional(),
      })
      .refine((one) => Object.keys(WORD_FIELDS).some((key) => one[key as keyof typeof one] !== undefined), "Nothing to change"),
    apply: async (tx, user, { en, pos, ...fields }) => {
      const word = await findWord(tx, user, en, pos);
      const change = Object.fromEntries(Object.entries(fields).filter(([, value]) => value !== undefined));
      const before = Object.fromEntries(Object.keys(change).map((key) => [key, word[key as keyof typeof WORD_FIELDS]]));
      await tx.update(words).set({ ...change, edited: true }).where(eq(words.id, word.id));
      return {
        label: { en: `Changed the word "${word.en}"`, bn: `"${word.en}" শব্দটা বদলানো হয়েছে` },
        before: { id: word.id, fields: before, edited: word.edited },
        after: change,
        href: `/words?q=${encodeURIComponent(word.en)}`,
      };
    },
    undo: async (tx, _user, before: { id: string; fields: Record<string, string>; edited: boolean }) => {
      await tx.update(words).set({ ...before.fields, edited: before.edited }).where(eq(words.id, before.id));
    },
  }),

  move_day: direct({
    about:
      'Moves a day of the plan to another date. args: {"day": 1-90, "date": "YYYY-MM-DD", "move_later_days": true to push all unfinished days after it by the same number of days}. When the learner loses a day, use true.',
    args: z.object({ day: dayNo, date: dateText, move_later_days: z.boolean().default(true) }),
    apply: async (tx, user, args) => {
      const all = await datesOf(tx, user);
      const day = all.find((one) => one.dayNo === args.day)!;
      const today = appToday();
      if (args.date < today || args.date > addDays(today, 180)) throw new Refused("The date must be from today up to 180 days ahead.");
      if (day.done) throw new Refused(`Day ${args.day} is already finished.`);
      const shift = daysBetween(day.date, args.date);
      if (shift === 0) throw new Refused(`Day ${args.day} is already on that date.`);
      const moved = args.move_later_days
        ? all.filter((one) => one.dayNo >= args.day && !one.done).map((one) => ({ dayNo: one.dayNo, date: addDays(one.date, shift) }))
        : [{ dayNo: args.day, date: args.date }];
      await setDates(tx, user, moved);
      const to = said(args.date);
      const more = moved.length - 1;
      return {
        label: {
          en: `Day ${args.day} moved to ${to.en}${more > 0 ? `, and ${more} later days with it` : ""}`,
          bn: `দিন ${num("bn", args.day)} গেছে ${to.bn}${more > 0 ? `, সাথে পরের ${num("bn", more)}টা দিন` : ""}`,
        },
        before: all.filter((one) => moved.some((two) => two.dayNo === one.dayNo)).map(({ dayNo: no, date }) => ({ dayNo: no, date })),
        after: moved,
        href: `/plan/${args.day}`,
      };
    },
    undo: (tx, user, before: DayDate[]) => setDates(tx, user, before),
  }),

  swap_lesson: direct({
    about: 'Lets two days of the plan change places. args: {"day_a": 1-90, "day_b": 1-90}',
    args: z.object({ day_a: dayNo, day_b: dayNo }),
    apply: async (tx, user, args) => {
      const all = await datesOf(tx, user);
      const [a, b] = [args.day_a, args.day_b].map((no) => all.find((one) => one.dayNo === no)!) as [DayDate & { done: boolean }, DayDate & { done: boolean }];
      if (a.dayNo === b.dayNo) throw new Refused("These are the same day.");
      if (a.done || b.done) throw new Refused("A finished day cannot be moved.");
      const after = [
        { dayNo: a.dayNo, date: b.date },
        { dayNo: b.dayNo, date: a.date },
      ];
      await setDates(tx, user, after);
      return {
        label: {
          en: `Day ${a.dayNo} and Day ${b.dayNo} changed places`,
          bn: `দিন ${num("bn", a.dayNo)} আর দিন ${num("bn", b.dayNo)} জায়গা বদল করেছে`,
        },
        before: [
          { dayNo: a.dayNo, date: a.date },
          { dayNo: b.dayNo, date: b.date },
        ],
        after,
        href: "/plan",
      };
    },
    undo: (tx, user, before: DayDate[]) => setDates(tx, user, before),
  }),

  set_daily_time: direct({
    about: 'Chooses full days (about 3 hours) or short days (about 90 minutes). args: {"length": "full" | "short"}',
    args: z.object({ length: z.enum(["full", "short"]) }),
    apply: async (tx, user, { length }) => ({
      before: await patchSettings(tx, user, { dayLength: length }),
      after: { dayLength: length },
      label:
        length === "full"
          ? { en: "Full days, about 3 hours", bn: "পুরো দিন, প্রায় ৩ ঘণ্টা" }
          : { en: "Short days, about 90 minutes", bn: "ছোট দিন, প্রায় ৯০ মিনিট" },
      href: "/",
    }),
    undo: undoSettings,
  }),

  set_exam_date: direct({
    about: 'Sets or clears the date of the real exam. args: {"date": "YYYY-MM-DD" or null}',
    args: z.object({ date: dateText.nullable() }),
    apply: async (tx, user, { date }) => ({
      before: await patchSettings(tx, user, { examDate: date }),
      after: { examDate: date },
      label: date
        ? { en: `Exam date: ${said(date).en}`, bn: `পরীক্ষার তারিখ: ${said(date).bn}` }
        : { en: "No exam date", bn: "পরীক্ষার তারিখ নেই" },
      href: "/settings",
    }),
    undo: undoSettings,
  }),

  set_target: direct({
    about: 'Sets the target band. args: {"band": 5 to 9 in steps of 0.5}',
    args: z.object({ band: z.number().refine((value) => TARGET_BANDS.includes(value), "5 to 9 in half steps") }),
    apply: async (tx, user, { band }) => ({
      before: await patchSettings(tx, user, { targetBand: band }),
      after: { targetBand: band },
      label: { en: `Target band ${band.toFixed(1)}`, bn: `লক্ষ্য band ${num("bn", band)}` },
      href: "/bands",
    }),
    undo: undoSettings,
  }),

  switch_mode: direct({
    about:
      'Chooses the version of IELTS. Reading and Writing Task 1 differ, and nothing is lost. args: {"exam": "academic" | "general"}',
    args: z.object({ exam: z.enum(["academic", "general"]) }),
    apply: async (tx, user, { exam }) => ({
      before: await patchSettings(tx, user, { exam }),
      after: { exam },
      label: exam === "general" ? { en: "General Training", bn: "General Training" } : { en: "Academic", bn: "Academic" },
      href: "/settings",
    }),
    undo: undoSettings,
  }),

  set_theme: direct({
    about: 'Changes the colours on this device. args: {"theme": "light" | "dark" | "contrast" | "system"}. "contrast" is yellow on black, for tired eyes',
    args: z.object({ theme: z.enum(THEMES) }),
    apply: async (_tx, _user, { theme }) => ({
      before: { theme: await setCookie(THEME_COOKIE, theme, "system") },
      after: { theme },
      label: {
        light: { en: "Light colours", bn: "হালকা রং" },
        dark: { en: "Dark colours", bn: "গাঢ় রং" },
        contrast: { en: "Yellow on black", bn: "কালোতে হলুদ লেখা" },
        system: { en: "The colours of the device", bn: "Device-এর রং" },
      }[theme],
    }),
    undo: async (_tx, _user, before: { theme: string }) => {
      await setCookie(THEME_COOKIE, before.theme, "system");
    },
  }),

  set_language: direct({
    about: 'Changes the language of the app on this device. args: {"language": "en" | "bn" | "both"}',
    args: z.object({ language: z.enum(LANGS) }),
    apply: async (_tx, _user, { language }) => ({
      before: { language: await setCookie(LANG_COOKIE, language, "both") },
      after: { language },
      label: {
        en: { en: "English only", bn: "শুধু English" },
        bn: { en: "Bangla only", bn: "শুধু বাংলা" },
        both: { en: "English and Bangla", bn: "English ও বাংলা" },
      }[language],
    }),
    undo: async (_tx, _user, before: { language: string }) => {
      await setCookie(LANG_COOKIE, before.language, "both");
    },
  }),

  toggle_section: direct({
    about: `Shows or hides a place in the menu. args: {"section": one of ${SECTIONS.map((item) => `"${item.href.slice(1)}"`).join(", ")}, "show": true | false}`,
    args: z.object({
      section: z.string().refine((value) => SECTIONS.some((item) => item.href === `/${value}`), "There is no such section"),
      show: z.boolean(),
    }),
    apply: async (tx, user, { section, show }) => {
      const href = `/${section}`;
      if (!show && TABS.some((item) => item.href === href)) throw new Refused("The main tabs cannot be hidden.");
      const hidden = ((await settingsNow(tx, user)).hidden ?? []).filter((one) => one !== href);
      const next = show ? hidden : [...hidden, href];
      const name = SECTIONS.find((item) => item.href === href)!.text;
      return {
        before: await patchSettings(tx, user, { hidden: next }),
        after: { hidden: next },
        label: show
          ? { en: `${name.en} is in the menu`, bn: `${name.bn} menu-তে আছে` }
          : { en: `${name.en} is hidden from the menu`, bn: `${name.bn} menu থেকে লুকানো` },
      };
    },
    undo: undoSettings,
  }),

  create_lesson: lessonAction(true),
  create_exercise: lessonAction(false),

  edit_lesson: asked({
    kind: "preview",
    about:
      'Changes the title of a lesson, or adds one more point to it. args: {"lesson_id": from search_content, "title_en"?, "title_bn"?, "add_point_en"? and "add_point_bn"? (both together)}',
    args: lessonChange,
    payload: lessonChange,
    draft: async (_user, args) => {
      const [lesson] = await getDb().select().from(studyLessons).where(and(eq(studyLessons.id, args.lesson_id), isNull(studyLessons.archivedAt)));
      if (!lesson) throw new Refused("There is no such lesson. Use search_content to find its id.");
      if (Boolean(args.add_point_en) !== Boolean(args.add_point_bn)) throw new Refused("A new point needs both English and Bangla.");
      if (!args.title_en && !args.title_bn && !args.add_point_en) throw new Refused("Nothing to change.");
      return {
        label: { en: `Change the lesson "${lesson.titleEn}"`, bn: `"${lesson.titleBn}" lesson বদলানো` },
        preview: [args.title_en, args.title_bn, args.add_point_en, args.add_point_bn].filter((one) => one !== undefined),
        payload: args,
      };
    },
    apply: async (tx, _user, args) => {
      const [lesson] = await tx.select().from(studyLessons).where(eq(studyLessons.id, args.lesson_id)).for("update");
      if (!lesson) throw new Refused("There is no such lesson.");
      const body =
        args.add_point_en && args.add_point_bn
          ? { ...lesson.body, points: [...lesson.body.points, { text: { en: args.add_point_en, bn: args.add_point_bn } }] }
          : lesson.body;
      await tx
        .update(studyLessons)
        .set({ titleEn: args.title_en ?? lesson.titleEn, titleBn: args.title_bn ?? lesson.titleBn, body, edited: true })
        .where(eq(studyLessons.id, lesson.id));
      return {
        label: { en: `Changed the lesson "${args.title_en ?? lesson.titleEn}"`, bn: `"${args.title_bn ?? lesson.titleBn}" lesson বদলানো হয়েছে` },
        before: { id: lesson.id, titleEn: lesson.titleEn, titleBn: lesson.titleBn, points: lesson.body.points, edited: lesson.edited },
        after: args,
        href: `/lessons/${lesson.id}`,
      };
    },
    undo: async (
      tx,
      _user,
      before: { id: string; titleEn: string; titleBn: string; points: (typeof studyLessons.$inferSelect)["body"]["points"]; edited: boolean },
    ) => {
      const [lesson] = await tx.select().from(studyLessons).where(eq(studyLessons.id, before.id)).for("update");
      if (!lesson) return;
      await tx
        .update(studyLessons)
        .set({ titleEn: before.titleEn, titleBn: before.titleBn, body: { ...lesson.body, points: before.points }, edited: before.edited })
        .where(eq(studyLessons.id, before.id));
    },
  }),

  create_test_draft: asked({
    kind: "preview",
    about: `Writes a new reading passage with questions. args: {"topic": string in English, "level": "A2".."C1", "type": ${TEST_TYPES.map((type) => `"${type}"`).join(" | ")}}. There is no new listening: the app cannot record voices.`,
    args: z.object({ topic: z.string().trim().min(2).max(200), level, type: z.enum(TEST_TYPES).default("mixed") }),
    payload: testShape,
    draft: async (_user, args) => {
      const made = await writeTest(args);
      const test = toTest("new", made);
      const list = test.sections[0]!.groups.flatMap((group) => group.questions);
      return {
        label: { en: `New reading practice: ${made.title}`, bn: `নতুন reading practice: ${made.title}` },
        // Without the answers: the learner still has to do it.
        preview: [`${made.paragraphs[0]!.en.slice(0, 220)}...`, `${list.length} questions`],
        payload: made,
      };
    },
    apply: insertTest,
    undo: async (tx, user, _before: null, after: { id: string }) => {
      await tx.update(tests).set(archive(new Date())).where(and(eq(tests.id, after.id), eq(tests.userId, user.id)));
    },
  }),

  edit_question: asked({
    kind: "preview",
    about:
      'Corrects a question of a test: its text, its right answers or its explanation. args: {"question_id": from the question that is shown, and one or more of "prompt", "accepted": string[], "explain_en", "explain_bn"}. Only when the learner has found a real mistake.',
    args: questionChange,
    payload: questionChange,
    draft: async (_user, args) => {
      const [row] = await getDb()
        .select({ question: questions, type: questionGroups.type })
        .from(questions)
        .innerJoin(questionGroups, eq(questionGroups.id, questions.groupId))
        .where(eq(questions.id, args.question_id));
      if (!row) throw new Refused("There is no such question.");
      if (args.accepted && !row.question.accepted.every((one) => /\s|[a-z]{2}/.test(one)) && args.accepted.some((one) => one.length > 9)) {
        throw new Refused("This question is answered with a letter, so the answer has to be one of its letters.");
      }
      return {
        label: { en: `Change question ${row.question.number}`, bn: `প্রশ্ন ${num("bn", row.question.number)} বদলানো` },
        preview: [
          args.prompt,
          args.accepted && `${row.question.accepted.join(", ")} → ${args.accepted.join(", ")}`,
          args.explain_en,
          args.explain_bn,
        ].filter((one) => typeof one === "string"),
        payload: args,
      };
    },
    apply: async (tx, _user, args) => {
      const [row] = await tx.select().from(questions).where(eq(questions.id, args.question_id)).for("update");
      if (!row) throw new Refused("There is no such question.");
      await tx
        .update(questions)
        .set({
          prompt: args.prompt ?? row.prompt,
          accepted: args.accepted ?? row.accepted,
          explain: { en: args.explain_en ?? row.explain.en, bn: args.explain_bn ?? row.explain.bn },
          edited: true,
        })
        .where(eq(questions.id, row.id));
      return {
        label: { en: `Changed question ${row.number}`, bn: `প্রশ্ন ${num("bn", row.number)} বদলানো হয়েছে` },
        before: { id: row.id, prompt: row.prompt, accepted: row.accepted, explain: row.explain, edited: row.edited },
        after: args,
      };
    },
    undo: async (tx, _user, { id, ...before }: { id: string; prompt: string | null; accepted: string[]; explain: Text; edited: boolean }) => {
      await tx.update(questions).set(before).where(eq(questions.id, id));
    },
  }),

  edit_band_table: asked({
    kind: "preview",
    about:
      'Changes how many right answers a band needs. args: {"paper": "listening" | "reading_academic" | "reading_general", "band": 2.5 to 9, "raw_min": 1-40}',
    args: bandChange,
    payload: bandChange,
    draft: async (_user, args) => {
      const rows = await getDb().select().from(bandTables).where(eq(bandTables.paper, args.paper));
      const row = rows.find((one) => one.band === args.band);
      const above = rows.find((one) => one.band === args.band + 0.5);
      const below = rows.find((one) => one.band === args.band - 0.5);
      if (!row) throw new Refused("There is no such band in the table.");
      if ((above && args.raw_min >= above.rawMin) || (below && args.raw_min <= below.rawMin)) {
        throw new Refused(`It has to stay between ${below?.rawMin ?? 0} and ${above?.rawMin ?? 41}, the limits of the bands beside it.`);
      }
      return {
        label: { en: `Band ${args.band} from ${args.raw_min} right answers`, bn: `${num("bn", args.raw_min)}টা ঠিক হলে band ${num("bn", args.band)}` },
        preview: [`${args.paper}: ${row.rawMin} → ${args.raw_min}`],
        payload: args,
      };
    },
    apply: async (tx, _user, args) => {
      const rows = await tx.select().from(bandTables).where(eq(bandTables.paper, args.paper)).for("update");
      const before = rows.map(({ id, rawMin, rawMax }) => ({ id, rawMin, rawMax }));
      const row = rows.find((one) => one.band === args.band);
      const below = rows.find((one) => one.band === args.band - 0.5);
      if (!row) throw new Refused("There is no such band in the table.");
      await tx.update(bandTables).set({ rawMin: args.raw_min }).where(eq(bandTables.id, row.id));
      if (below) await tx.update(bandTables).set({ rawMax: args.raw_min - 1 }).where(eq(bandTables.id, below.id));
      return {
        label: { en: `Band ${args.band} now starts at ${args.raw_min}`, bn: `Band ${num("bn", args.band)} এখন ${num("bn", args.raw_min)} থেকে` },
        before,
        after: args,
        href: "/bands",
      };
    },
    undo: async (tx, _user, before: { id: number; rawMin: number; rawMax: number }[]) => {
      for (const { id, ...limits } of before) await tx.update(bandTables).set(limits).where(eq(bandTables.id, id));
    },
  }),

  archive_item: asked({
    kind: "confirm",
    about:
      'Puts away one of the learner\'s own words, lessons or tests. args: {"type": "word" | "lesson" | "test", "id": the word itself, or the id from search_content}. It can be brought back.',
    args: archivable,
    payload: archivable.extend({ name: z.string() }),
    draft: async (user, args) => {
      const found = await findOwn(user, args);
      const kind = { word: { en: "word", bn: "শব্দ" }, lesson: { en: "lesson", bn: "lesson" }, test: { en: "test", bn: "test" } }[args.type];
      return {
        label: { en: `Put away the ${kind.en} "${found.name}"`, bn: `"${found.name}" ${kind.bn}টা সরিয়ে রাখা` },
        preview: [],
        payload: { type: args.type, id: found.id, name: found.name },
      };
    },
    apply: async (tx, user, { type, id, name }) => {
      let before: WordBefore = { review: null };
      if (type === "word") {
        const [review] = await tx
          .delete(wordReviews)
          .where(and(eq(wordReviews.userId, user.id), eq(wordReviews.wordId, id)))
          .returning();
        before = { review: review ? { step: review.step, dueOn: review.dueOn, right: review.right, wrong: review.wrong, sentence: review.sentence } : null };
        await tx.update(words).set(archive(new Date())).where(and(eq(words.id, id), eq(words.userId, user.id)));
      } else if (type === "lesson") {
        await tx.update(studyLessons).set(archive(new Date())).where(and(eq(studyLessons.id, id), eq(studyLessons.userId, user.id)));
      } else {
        await tx.update(tests).set(archive(new Date())).where(and(eq(tests.id, id), eq(tests.userId, user.id)));
        await tx.delete(attempts).where(and(eq(attempts.testId, id), eq(attempts.userId, user.id), isNull(attempts.submittedAt)));
      }
      return { label: { en: `Put away: ${name}`, bn: `সরিয়ে রাখা হয়েছে: ${name}` }, before, after: { type, id } };
    },
    undo: async (tx, user, before: WordBefore, after: { type: "word" | "lesson" | "test"; id: string }) => {
      const table = { word: words, lesson: studyLessons, test: tests }[after.type];
      await tx.update(table).set(archive(null)).where(and(eq(table.id, after.id), eq(table.userId, user.id)));
      if (after.type === "word" && before.review) {
        await tx.insert(wordReviews).values({ ...before.review, userId: user.id, wordId: after.id }).onConflictDoNothing();
      }
    },
  }),
};

export type ChangeName = keyof typeof CHANGES;
export const isChange = (name: string): name is ChangeName => name in CHANGES;
