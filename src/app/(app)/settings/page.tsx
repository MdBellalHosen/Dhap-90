import type { Metadata } from "next";

import { Bi } from "@/components/bi";
import { Segmented } from "@/components/segmented";
import { SubmitButton } from "@/components/submit-button";
import { signOut } from "@/app/login/actions";
import { MoveForm } from "@/features/plan/move-form";
import { getPlan } from "@/features/plan/queries";
import { setTheme } from "@/features/settings/actions";
import { SettingsForm } from "@/features/settings/settings-form";
import { requireUser } from "@/lib/auth/session";
import { appToday } from "@/lib/dates";
import { pick } from "@/lib/i18n";
import { getLang, getTheme } from "@/lib/prefs";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await requireUser();
  const [lang, theme, plan] = await Promise.all([getLang(), getTheme(), getPlan(user.id)]);

  return (
    <div className="grid max-w-xl gap-10">
      <h1 className="text-4xl font-bold">Settings</h1>

      <SettingsForm lang={lang} settings={user.settings} />

      {plan.length > 0 && (
        <section className="border-t border-line pt-6">
          <h2 className="text-xl font-bold">{pick(lang, { en: "Take a break", bn: "বিরতি নিন" })}</h2>
          <p className="mt-1 mb-4">
            <Bi
              lang={lang}
              text={{
                en: "Unfinished days move to start on the date you choose. Finished days stay as they are.",
                bn: "যে দিনগুলো শেষ হয়নি, সেগুলো আপনার দেওয়া তারিখ থেকে আবার শুরু হবে। শেষ হওয়া দিন আগের মতোই থাকবে।",
              }}
            />
          </p>
          <MoveForm lang={lang} today={appToday()} />
        </section>
      )}

      <section className="border-t border-line pt-6">
        <h2 className="mb-3 text-xl font-bold">{pick(lang, { en: "Colours", bn: "রং" })}</h2>
        <Segmented
          label={pick(lang, { en: "Colours", bn: "রং" })}
          name="theme"
          value={theme}
          action={setTheme}
          options={[
            { value: "system", label: pick(lang, { en: "Same as device", bn: "Device-এর মতো" }) },
            { value: "light", label: pick(lang, { en: "Light", bn: "হালকা" }) },
            { value: "dark", label: pick(lang, { en: "Dark", bn: "গাঢ়" }) },
          ]}
        />
      </section>

      <section className="border-t border-line pt-6">
        <h2 className="text-xl font-bold">{pick(lang, { en: "Account", bn: "Account" })}</h2>
        <p className="mt-1">{user.email}</p>
        <p className="mt-1 mb-4 text-soft">
          <Bi
            lang={lang}
            text={{
              en: "To change the email or password, update ADMIN_EMAIL or ADMIN_PASSWORD_HASH in Vercel, then redeploy.",
              bn: "Email বা password বদলাতে Vercel-এ ADMIN_EMAIL বা ADMIN_PASSWORD_HASH বদলান, তারপর redeploy করুন।",
            }}
          />
        </p>
        <form action={signOut}>
          <SubmitButton className="button button-plain">
            {pick(lang, { en: "Sign out", bn: "Sign out করুন" })}
          </SubmitButton>
        </form>
      </section>
    </div>
  );
}
