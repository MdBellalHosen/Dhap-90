import "@fontsource-variable/anek-bangla/wght.css";
import "@fontsource-variable/anek-latin/wght.css";
import "@fontsource-variable/literata/wght.css";
import "./globals.css";

import type { Metadata, Viewport } from "next";

import { singleLang } from "@/lib/i18n";
import { getLang, getTheme } from "@/lib/prefs";

export const metadata: Metadata = {
  title: { default: "Dhap 90", template: "%s | Dhap 90" },
  description: "A 90-day IELTS study plan in English and Bangla.",
  robots: { index: false, follow: false },
  appleWebApp: { capable: true, title: "Dhap 90", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f7fc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1428" },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [lang, theme] = await Promise.all([getLang(), getTheme()]);
  return (
    <html lang={singleLang(lang)} data-theme={theme}>
      <body>{children}</body>
    </html>
  );
}
