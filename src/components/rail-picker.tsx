import { TARGET_BANDS } from "@/features/settings/types";
import { band, type Lang } from "@/lib/i18n";

/** The same ruler, used to choose the target. Plain radio buttons underneath. */
export function RailPicker({ lang, value }: { lang: Lang; value: number }) {
  return (
    <div className="grid grid-cols-9">
      {TARGET_BANDS.map((option) => (
        <label key={option} className="group relative flex flex-col items-center">
          <input
            type="radio"
            name="targetBand"
            value={option}
            defaultChecked={option === value}
            className="peer absolute inset-0 size-full cursor-pointer opacity-0"
          />
          <span className="flex h-10 w-full items-end justify-center border-b-2 border-ink">
            <span
              className={`w-0.5 bg-ink group-has-checked:h-9 group-has-checked:w-1.5 group-has-checked:rounded-t-full group-has-checked:bg-marigold ${
                Number.isInteger(option) ? "h-5" : "h-2.5"
              }`}
            />
          </span>
          <span className="mt-1 rounded px-1 text-sm peer-checked:bg-marigold peer-checked:font-semibold peer-checked:text-on-marigold peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-petrol sm:px-1.5 sm:text-base">
            {band(lang, option)}
          </span>
        </label>
      ))}
    </div>
  );
}
