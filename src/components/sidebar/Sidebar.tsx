import type React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";
import { enterprises } from "../../data/mock";
import { getUserContext } from "../../utils/getUserContext";

import { sidebarItems } from "./sidebar.items";
import clsx from "clsx";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import LogoutButton from "../auth/LogoutButton";

function Item({
  to,
  label,
  icon: Icon,
  collapsed,
}: {
  to: string;
  label: string;
  icon: React.ElementType;
  collapsed: boolean;
}) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        clsx(
          "group relative mb-1 flex items-center rounded-xl px-3 py-2.5 text-sm transition-all",
          collapsed ? "justify-center px-2" : "gap-3",

          // ✅ barre verticale active à gauche (Pennylane-like)
          "before:absolute before:left-0 before:top-2 before:bottom-2 before:w-1 before:rounded-r-full before:content-['']",
          isActive
            ? "before:bg-white before:opacity-100 bg-white/15 text-white"
            : "before:opacity-0 text-white/80 hover:bg-white/10 hover:text-white",
        )
      }
      aria-label={collapsed ? label : undefined}
    >
      {/* icon */}
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 ring-1 ring-white/10">
        <Icon className="h-4.5 w-4.5" />
      </span>

      {!collapsed && <span className="font-medium">{label}</span>}

      {/* ✅ tooltip when collapsed */}
      {collapsed && (
        <span
          className="
            pointer-events-none absolute left-full top-1/2 -translate-y-1/2
            ml-3 whitespace-nowrap rounded-lg
            bg-slate-900 text-white
            px-2 py-1 text-xs font-semibold
            opacity-0 shadow-lg
            group-hover:opacity-100
          "
        >
          {label}
        </span>
      )}
    </NavLink>
  );
}

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const { user } = useAuth();
  const { enterpriseName, companyName } = getUserContext(user, enterprises);

  if (!user) return null;

  return (
    <aside
      className={clsx(
        "hidden lg:flex lg:flex-col shrink-0 transition-all duration-300",
        // ✅ background teal foncé
        "bg-gradient-to-b from-[#0F766E] to-[#0B5250] ring-1 ring-white/10",
        collapsed ? "w-20" : "w-[280px]",
      )}
    >
      {/* Header */}

      <div
        className={clsx(
          "py-5 border-b border-white/20 mb-5",
          collapsed ? "px-2" : "px-4",
        )}
      >
        <div
          className={clsx(
            "flex items-center",
            collapsed ? "justify-center" : "justify-between",
          )}
        >
          {/* ✅ Logo toujours visible */}
          <div
            className="
                h-11 w-11
                rounded-2xl
                bg-white/10 ring-1 ring-white/10
                flex items-center justify-center
                overflow-hidden"
          >
            <img
              src="/images/logo-seul.png"
              alt="Logo"
              className="h-full w-full object-contain p-1"
            />
          </div>

          {/* ✅ Texte seulement en expanded */}
          {!collapsed && (
            <div className="ml-3 leading-tight">
              <div className="text-sm font-semibold text-white truncate">
                {user?.role === "admin"
                  ? "EBS Groupe"
                  : (enterpriseName ?? "—")}
              </div>

              <div className="text-xs text-white/70 truncate">
                {user?.role === "admin"
                  ? "Plateforme"
                  : user?.role === "client"
                    ? "Toutes les sociétés"
                    : (companyName ?? "—")}
              </div>
              {/* badge pour afficher utilisateur connecté et son rôle (optionnel) */}
              {/* <span className="text-[10px] px-2 py-0.5 rounded bg-white/10">
                {user?.role.toUpperCase()}
              </span> */}
            </div>
          )}

          {/* ✅ Bouton collapse (uniquement en expanded) */}
          {!collapsed && (
            <button
              onClick={() => setCollapsed(true)}
              className="rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white"
              aria-label="Collapse sidebar"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* ✅ Bouton expand quand collapsed */}
        {collapsed && (
          <div className="mt-3 flex justify-center">
            <button
              onClick={() => setCollapsed(false)}
              className="rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white"
              aria-label="Expand sidebar"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>

      {/* Menu UNIQUE */}
      <nav className="px-3">
        {sidebarItems
          .filter((item) => item.roles.includes(user.role))
          .map((item) => (
            <Item
              key={item.label}
              to={item.getTo({
                enterpriseId: user.enterpriseId,
                companyId: user.companyId,
              })}
              label={item.label}
              icon={item.icon}
              collapsed={collapsed}
            />
          ))}
        <div className="mt-4 border-t border-white/60 pt-4">
          <LogoutButton />
        </div>
      </nav>

      {/* Footer (optional) */}
      {!collapsed && (
        <div className="mt-auto p-4">
          <div className="rounded-2xl bg-white/10 ring-1 ring-white/10 p-4">
            <div className="text-sm font-semibold text-white">Info</div>
            <p className="mt-1 text-xs text-white/70">
              Navigation unifiée sur toute la plateforme.
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}