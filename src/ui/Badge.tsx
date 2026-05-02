import clsx from "clsx";
import type { ReactNode } from "react";

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "info" | "success" | "warning";
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold",
        tone === "neutral" && "bg-slate-100 text-slate-700",
        tone === "info" && "bg-brand-blue/10 text-brand-blue",
        tone === "success" && "bg-emerald-100 text-emerald-700",
        tone === "warning" && "bg-brand-orange/10 text-brand-orange"
      )}
    >
      {children}
    </span>
  );
}