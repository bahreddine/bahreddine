import type { ElementType, ReactNode } from "react";
import { NavLink } from "react-router-dom";

type Props = {
  to: string;
  icon: ElementType;
  label: ReactNode;
  onClick?: () => void;
  // utile pour un bouton (logout) qui n’est pas un lien
  asButton?: boolean;
  disabled?: boolean;
};

export function SidebarLink({ to, icon: Icon, label, onClick, asButton, disabled }: Props) {
  const base =
    "group flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition";

  const enabled =
    "text-white/80 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/20";

  const active =
    "bg-white/10 text-white";

  const iconBase =
    "h-4 w-4 shrink-0 text-white/70 group-hover:text-white";

  // ✅ Cas “button” (logout)
  if (asButton) {
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className={[
          base,
          enabled,
          disabled ? "cursor-not-allowed opacity-50" : "",
        ].join(" ")}
      >
        <Icon className={iconBase} />
        <span className="truncate">{label}</span>
      </button>
    );
  }

  // ✅ Cas “NavLink” (items sidebar)
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [base, enabled, isActive ? active : ""].join(" ")
      }
    >
      <Icon className={iconBase} />
      <span className="truncate">{label}</span>
    </NavLink>
  );
}