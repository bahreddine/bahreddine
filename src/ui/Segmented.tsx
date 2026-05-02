import clsx from "clsx";

export function Segmented({
  value,
  onChange,
  items,
}: {
  value: string;
  onChange: (v: string) => void;
  items: { key: string; label: string }[];
}) {
  return (
    <div className="inline-flex rounded-xl border border-brand-line bg-white p-1">
      {items.map((it) => (
        <button
          key={it.key}
          onClick={() => onChange(it.key)}
          className={clsx(
            "rounded-lg px-3 py-1.5 text-xs font-semibold transition",
            value === it.key
              ? "bg-brand-soft text-brand-ink"
              : "text-slate-600 hover:bg-slate-50"
          )}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}