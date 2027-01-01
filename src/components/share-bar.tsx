import { type Lang, num } from "@/lib/i18n";

/** How many out of how many, as a bar with the numbers beside it. */
export function ShareBar({
  lang,
  label,
  right,
  total,
}: {
  lang: Lang;
  label: React.ReactNode;
  right: number;
  total: number;
}) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1">
      <span>{label}</span>
      <span className="text-right tabular-nums">
        <strong>{num(lang, right)}</strong> / {num(lang, total)}
      </span>
      <span aria-hidden="true" className="col-span-2 h-2 overflow-hidden rounded-full bg-petrol-wash">
        <span
          className="block h-full rounded-r-full bg-petrol"
          style={{ width: `${total === 0 ? 0 : (right / total) * 100}%` }}
        />
      </span>
    </div>
  );
}
