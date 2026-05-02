import type { ReactNode } from "react";

export function Input({
  placeholder,
  leftIcon,
}: {
  placeholder?: string;
  leftIcon?: ReactNode;
}) {
  return (
    <div className="relative">
      {leftIcon && (
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          {leftIcon}
        </span>
      )}
      <input
        placeholder={placeholder}
        className="w-full rounded-xl bg-white border border-[#289295]/20 px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#289295]/25"
      />
    </div>
  );
}