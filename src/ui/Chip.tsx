import { X } from "lucide-react";

export function Chip({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-brand-line bg-white px-2.5 py-1 text-xs text-slate-700">
      {label}
      <button className="rounded-full p-0.5 hover:bg-slate-100">
        <X className="h-3.5 w-3.5 text-slate-500" />
      </button>
    </span>
  );
}