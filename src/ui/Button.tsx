import clsx from "clsx";
import type { ReactNode } from "react";

type Props = {
  children?: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "icon";
  leftIcon?: ReactNode;
  ariaLabel?: string;
  onClick?: () => void;
};

export function Button({
  children,
  variant = "secondary",
  size = "md",
  leftIcon,
  ariaLabel,
  onClick,
}: Props) {
  return (
    <button
      aria-label={ariaLabel}
      onClick={onClick}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition",
        size === "md" && "px-3.5 py-2 text-sm",
        size === "icon" && "h-10 w-10",
        variant === "primary" &&
          " rounded-xl bg-[#289295] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-95 focus:outline-none focus:ring-4 focus:ring-[#289295]/25",
        variant === "secondary" &&
          "rounded-xl bg-white border border-[#289295]/20 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-[#289295]/5 focus:ring-4 focus:ring-[#289295]/20",
        variant === "ghost" && "bg-transparent text-slate-700 hover:bg-slate-100"
      )}
    >
      {leftIcon}
      {children}
    </button>
  );
}