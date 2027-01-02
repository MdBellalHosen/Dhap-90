import { SOUNDS, STRESS } from "@content/labs/sounds";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Bi } from "@/components/bi";
import { ClipButton } from "@/components/clip-button";
import { Voices } from "@/features/gym/voices";
import { QuickPractice } from "@/features/labs/quick-practice";
import { clipsFor } from "@/features/labs/recordings";
import { soundTrials } from "@/features/labs/trials";
import { SoundPairs } from "@/features/labs/sound-pairs";
import type { Exercise } from "@/features/lessons/types";
import { getResults } from "@/features/results/queries";
import { mixed, mixer } from "@/features/words/quiz";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Pronunciation" };

const BACK = { href: "/pronunciation", text: { en: "Choose another sound", bn: "আরেকটা বাছুন" } };

export default async function SoundPage({ params }: Props) {
  const user = await requireUser();
  const { id } = await params;
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "sounds")]);
  const times = results.get(id)?.times ?? 0;
  const random = mixer((times + 1) * 104_729);
  const back = (
    <Link href="/pronunciation" className="link">
      Pronunciation Lab
    </Link>
  );

  if (id === "stress") {
    const audio = "labs/stress";
    const clips = clipsFor(audio);
    const exercises = mixed(STRESS.map((one, i) => ({ one, clip: clips[i]! })), random)
      .slice(0, 10)
      .map(({ one, clip }, i): Exercise => {
        const shown = one.parts.map((_, j) => one.parts.map((part, k) => (k === j ? part.toUpperCase() : part)).join("-"));
        return {
          no: i + 1,
          kind: "choose",
          prompt: one.word,
          options: shown,
          accepted: [shown[one.strong]!],
          explain: {
            en: `${shown[one.strong]}: this part is longer and louder.`,
            bn: `${shown[one.strong]}: এই অংশটা লম্বা আর জোরে। অর্থ: ${one.bn}।`,
          },
          say: one.word,
          clip,
        };
      });
    return (
      <div className="max-w-3xl">
        {back}
        <h1 className="mt-2 text-3xl font-bold">{pick(lang, { en: "The strong part of a word", bn: "শব্দের কোন অংশে জোর" })}</h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "In every long English word one part is longer, louder and higher. If the stress is in the wrong place, the listener may not know the word. It can move inside a family: PHOtograph, phoTOgrapher, photoGRAphic.",
              bn: "প্রতিটা লম্বা English শব্দের একটা অংশ বেশি লম্বা, জোরে আর উঁচু। জোর ভুল জায়গায় পড়লে শ্রোতা শব্দটা না-ও চিনতে পারেন। একই পরিবারের শব্দে জোর সরে যায়: PHOtograph, phoTOgrapher, photoGRAphic।",
            }}
          />
        </p>
        <QuickPractice
          lang={lang}
          kind="sounds"
          practiceKey="stress"
          exercises={exercises}
          audio={audio}
          start={{ en: "Listen and choose: 10 words", bn: "শুনে বাছুন: ১০টা শব্দ" }}
          back={BACK}
        >
          <ul className="divide-y divide-line border-y border-line">
            {STRESS.map((one, i) => (
              <li key={one.word} className="flex items-center gap-4 py-2">
                <ClipButton audio={audio} clip={clips[i] ?? null} label={`${pick(lang, { en: "Listen", bn: "শুনুন" })}: ${one.word}`} />
                <span lang="en" className="text-lg">
                  {one.parts.map((part, j) => (
                    <span key={j} className={j === one.strong ? "font-bold text-brand" : ""}>
                      {part}
                    </span>
                  ))}
                </span>
                <span lang="bn" className="text-soft">
                  {one.bn}
                </span>
              </li>
            ))}
          </ul>
        </QuickPractice>
      </div>
    );
  }

  const set = SOUNDS.find((one) => one.id === id);
  if (!set) notFound();
  const audio = `labs/sounds-${set.id}`;
  const clips = clipsFor(audio);
  const exercises = mixed(set.pairs.map((pair, i) => ({ pair, i, j: random() < 0.5 ? 0 : 1 })), random).map(
    ({ pair, i, j }, at): Exercise => ({
      no: at + 1,
      kind: "choose",
      prompt: "Which word do you hear? Say ___ again.",
      options: [...pair],
      accepted: [pair[j]!],
      explain: { en: `You heard “${pair[j]}”.`, bn: `শুনেছেন “${pair[j]}”।` },
      say: pair[j],
      clip: clips[i * 2 + j]!,
    }),
  );
  const places = clipsFor(`labs/voices-${set.id}`);
  const voices = mixed(
    soundTrials(set.pairs).flatMap(({ word, pair }, i) => (places[i] ? [{ word, pair, clip: places[i] }] : [])),
    random,
  ).slice(0, 16);

  return (
    <div className="max-w-3xl">
      {back}
      <h1 className="mt-2 text-3xl font-bold">{pick(lang, set.title)}</h1>
      <dl className="mt-4 grid gap-4">
        {set.how.map((one, i) => (
          <div key={i} className="grid grid-cols-[3rem_1fr] gap-x-3">
            <dt lang="en" className="text-2xl font-bold text-brand">
              {one.sound}
            </dt>
            <dd>
              <Bi lang={lang} text={one.text} />
            </dd>
          </div>
        ))}
      </dl>
      <QuickPractice
        lang={lang}
        kind="sounds"
        practiceKey={set.id}
        exercises={exercises}
        audio={audio}
        start={{ en: "Which word do you hear? 8 questions", bn: "কোনটা শুনছেন? ৮টা প্রশ্ন" }}
        back={BACK}
      >
        <SoundPairs lang={lang} audio={audio} pairs={set.pairs} clips={clips} />
      </QuickPractice>
      {voices.length > 0 && (
        <section className="mt-10 border-t border-line pt-6">
          <h2 className="text-2xl">{pick(lang, { en: "The same words in four voices", bn: "একই শব্দ চার কণ্ঠে" })}</h2>
          <p className="mt-1 mb-4 max-w-prose">
            {pick(lang, {
              en: "An ear that knows one speaker is not ready. In studies, training with many voices helped with new speakers too.",
              bn: "এক কণ্ঠে অভ্যস্ত কান যথেষ্ট নয়। গবেষণায় দেখা গেছে, অনেক কণ্ঠে শিখলে নতুন মানুষের কথাও ভালো ধরা যায়।",
            })}
          </p>
          <Voices lang={lang} id={set.id} audio={`labs/voices-${set.id}`} trials={voices} back={BACK} />
        </section>
      )}
    </div>
  );
}
