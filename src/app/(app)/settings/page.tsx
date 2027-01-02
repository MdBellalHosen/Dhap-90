import type { Metadata } from "next";

import { Bi } from "@/components/bi";
import { Segmented } from "@/components/segmented";
import { SubmitButton } from "@/components/submit-button";
import { signOut } from "@/app/login/actions";
import { MoveForm } from "@/features/plan/move-form";
import { getPlan } from "@/features/plan/queries";
import { setTheme } from "@/features/settings/actions";
import { BackupButton } from "@/features/backup/backup-button";
import { RestoreForm } from "@/features/backup/restore-form";
import { pushKeys } from "@/features/reminders/push";
import { getDevices } from "@/features/reminders/queries";
import { ReminderForm } from "@/features/reminders/reminder-form";
import { timesOf } from "@/features/reminders/times";
import { SettingsForm } from "@/features/settings/settings-form";
import { requireUser } from "@/lib/auth/session";
import { appToday, formatDate } from "@/lib/dates";
import { pick } from "@/lib/i18n";
import { getLang, getTheme } from "@/lib/prefs";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await requireUser();
  const [lang, theme, plan, keys, devices] = await Promise.all([
    getLang(),
    getTheme(),
    getPlan(user.id),
    pushKeys(),
    getDevices(user.id),
  ]);

  return (
    <div className="grid max-w-xl grid-cols-[minmax(0,1fr)] gap-10">
      <h1 className="text-4xl font-bold">Settings</h1>

      <SettingsForm lang={lang} settings={user.settings} />

      <section id="reminder" className="border-t border-line pt-6">
        <h2 className="text-xl font-bold">{pick(lang, { en: "Reminder", bn: "Reminder" })}</h2>
        <p className="mt-1 mb-4">
          <Bi
            lang={lang}
            text={{
              en: "A message on your phone or computer with what there is to do today. Nothing comes when the day is done. On Fridays the weekly report comes too.",
              bn: "আজ কী করার আছে, phone বা computer-এ তার message আসবে। দিনের কাজ শেষ হলে আসবে না। শুক্রবার সাপ্তাহিক রিপোর্টও আসবে।",
            }}
          />
        </p>
        <ReminderForm lang={lang} publicKey={keys.publicKey} times={timesOf(user.settings)} devices={devices} />
      </section>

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
            { value: "contrast", label: pick(lang, { en: "Yellow on black", bn: "কালোতে হলুদ" }) },
          ]}
        />
      </section>

      <section id="backup" className="border-t border-line pt-6">
        <h2 className="text-xl font-bold">Backup</h2>
        <p className="mt-1">
          <Bi
            lang={lang}
            text={{
              en: "One file with everything that is yours: plan, scores, essays, mistakes, words and chat. The sound of your recordings is not in it, only the words.",
              bn: "আপনার সবকিছু এক file-এ: plan, score, essay, ভুল, শব্দ আর chat। Recording-এর audio থাকে না, শুধু কী বলেছিলেন তা লেখা থাকে।",
            }}
          />
        </p>
        <p className="mt-2 mb-4 text-soft">
          {user.settings.backupOn
            ? pick(lang, {
                en: `Last backup: ${formatDate(user.settings.backupOn, "en")}`,
                bn: `শেষ backup: ${formatDate(user.settings.backupOn, "bn")}`,
              })
            : pick(lang, { en: "No backup yet. Save one every month.", bn: "এখনও backup নেই। মাসে একটা নামিয়ে রাখুন।" })}
        </p>
        <BackupButton lang={lang} today={appToday()} />
        <div className="mt-6">
          <RestoreForm lang={lang} today={appToday()} />
        </div>
      </section>

      <section className="border-t border-line pt-6">
        <h2 className="text-xl font-bold">{pick(lang, { en: "On your phone", bn: "Phone-এ" })}</h2>
        <p className="mt-1">
          <Bi
            lang={lang}
            text={{
              en: "Put Dhap 90 on the home screen and it opens like an app. iPhone: in Safari, Share, then Add to Home Screen. Android: in Chrome, the menu, then Add to Home screen.",
              bn: "Dhap 90 home screen-এ রাখলে app-এর মতো খোলে। iPhone: Safari-তে Share, তারপর Add to Home Screen। Android: Chrome-এর menu থেকে Add to Home screen।",
            }}
          />
        </p>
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
