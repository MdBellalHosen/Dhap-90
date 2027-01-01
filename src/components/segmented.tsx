/** A small set of choices that apply as soon as one is pressed. */
export function Segmented<T extends string>({
  label,
  name,
  value,
  options,
  action,
}: {
  label: string;
  name: string;
  value: T;
  options: { value: T; label: string; lang?: string }[];
  action: (form: FormData) => Promise<void>;
}) {
  return (
    <form action={action}>
      <div role="group" aria-label={label} className="inline-flex rounded-lg border border-line bg-sheet p-0.5">
        {options.map((option) => (
          <button
            key={option.value}
            type="submit"
            name={name}
            value={option.value}
            lang={option.lang}
            aria-pressed={option.value === value}
            className="min-h-10 rounded-md px-3 text-[0.9375rem] aria-pressed:bg-petrol aria-pressed:font-semibold aria-pressed:text-on-petrol"
          >
            {option.label}
          </button>
        ))}
      </div>
    </form>
  );
}
