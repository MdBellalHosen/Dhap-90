import { LanguageSwitch } from "@/components/language-switch";
import { Nav } from "@/components/nav";
import { Mark } from "@/components/weave";
import { ChatPanel } from "@/features/chat/panel";
import { countDue } from "@/features/mistakes/queries";
import { countWordsDue } from "@/features/words/queries";
import { requireUser } from "@/lib/auth/session";
import { getLang } from "@/lib/prefs";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const [lang, words, mistakes] = await Promise.all([getLang(), countWordsDue(user.id), countDue(user.id)]);

  return (
    <div className="mx-auto max-w-6xl md:grid md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 md:px-6 print:block print:max-w-none print:p-0">
      <a
        href="#content"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-2 focus-visible:left-2 focus-visible:z-20 focus-visible:rounded-lg focus-visible:bg-brand focus-visible:px-4 focus-visible:py-2 focus-visible:text-on-brand"
      >
        {lang === "bn" ? "মূল অংশে যান" : "Skip to content"}
      </a>
      <div className="contents print:hidden">
        <Nav lang={lang} due={{ words, mistakes }} hidden={user.settings.hidden ?? []} />
      </div>
      <div className="px-4 pb-28 md:px-0 md:pb-16 print:p-0">
        <header className="flex items-center justify-between gap-4 py-3 md:justify-end md:py-4 print:hidden">
          <span className="flex items-center gap-2 font-wide text-xl md:hidden">
            <Mark className="size-5 text-brand" />
            {lang === "bn" ? "ধাপ ৯০" : "Dhap 90"}
          </span>
          <LanguageSwitch lang={lang} />
        </header>
        <main id="content" tabIndex={-1} className="outline-none">
          {children}
        </main>
      </div>
      <div className="contents print:hidden">
        <ChatPanel lang={lang} />
      </div>
    </div>
  );
}
