import { type Lang, type Text, tied } from "@/lib/i18n";

/**
 * Content in the learner's language. With "both", Bangla sits under English.
 * `second` styles the Bangla line.
 */
export function Bi({
  lang,
  text,
  second = "block text-[0.9em] font-normal text-soft",
}: {
  lang: Lang;
  text: Text;
  second?: string;
}) {
  if (lang === "en" || (lang === "both" && text.en === text.bn)) return <span lang="en">{text.en}</span>;
  if (lang === "bn") return <span lang="bn">{tied(text.bn)}</span>;
  return (
    <>
      <span lang="en">{text.en}</span>{" "}
      <span lang="bn" className={second}>
        {tied(text.bn)}
      </span>
    </>
  );
}
