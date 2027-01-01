import { RESOURCES } from "@content/guide/resources";
import type { Metadata } from "next";

import { Bi } from "@/components/bi";
import { Links } from "@/features/guide/links";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Free resources" };

export default async function ResourcesPage() {
  await requireUser();
  const lang = await getLang();
  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-10">
      <div>
        <h1 className="text-4xl font-bold">{pick(lang, { en: "Free resources", bn: "বিনামূল্যের উৎস" })}</h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "A few good pages are worth more than a hundred. All of these are free, and most come from the people who make the test.",
              bn: "একশোটা পাতার চেয়ে কয়েকটা ভালো পাতা কাজে লাগে। সবগুলো বিনামূল্যে, বেশির ভাগ পরীক্ষার নির্মাতাদেরই।",
            }}
          />
        </p>
      </div>
      {RESOURCES.map((group) => (
        <section key={group.id}>
          <h2 className="text-2xl font-bold">{pick(lang, group.title)}</h2>
          <p className="mt-2 max-w-prose">
            <Bi lang={lang} text={group.about} />
          </p>
          <Links lang={lang} links={group.links} />
        </section>
      ))}
    </div>
  );
}
