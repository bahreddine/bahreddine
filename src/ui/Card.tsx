import type { ReactNode } from "react";

export function Card({ children }: { children: ReactNode }) {
  return (
    <div
      className="
        rounded-2xl
        bg-white
        border border-white/60
        shadow-[0_10px_30px_rgba(15,23,42,0.06)]
      "
    >
      {children}
    </div>
  );
}

/* export function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
      {children}
    </div>
  );
} */