import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, LogOut, User } from "lucide-react";
import { useAuth } from "../../auth/useAuth";

// Helper: 1 lettre (comme dans ta topbar)
function getInitialLetter(name?: string) {
  const safe = (name ?? "").trim();
  if (!safe) return "U";
  return safe[0].toUpperCase();
}

export function ClientProfileMenu({
  displayName,
  email,
  onViewProfile,
}: {
  displayName: string;
  email?: string;
  onViewProfile?: () => void;
}) {
  // ✅ on récupère aussi `user` depuis le contexte auth
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  // ✅ rôle réel depuis user.role
  const shownRole = user?.name ?? "—";

  // ✅ Initial = lettre du rôle (comme ta capture: A pour admin)
  // si role manquant => fallback sur displayName
  const initial = useMemo(
    () => getInitialLetter(user?.role ?? displayName),
    [user?.role, displayName]
  );

  // ✅ Couleur: vert fixe (cohérent avec ton UI)
  const bg = "#22c55e"; // green-500 (tu peux changer si tu veux)

  const close = () => setOpen(false);

  // Click outside + ESC
  useEffect(() => {
    if (!open) return;

    const onDocMouseDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (menuRef.current?.contains(target)) return;
      if (btnRef.current?.contains(target)) return;
      close();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        btnRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", onDocMouseDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocMouseDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const handleProfile = () => {
    close();
    if (onViewProfile) onViewProfile();
    else navigate("/profile");
  };

  return (
    <div className="relative">
      {/* ✅ Bouton topbar (style dashboard) */}
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-[#289295]/20"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {/* avatar */}
        <span
          className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold text-white"
          style={{ backgroundColor: bg }}
          aria-hidden="true"
        >
          {initial}
        </span>

        {/* ✅ rôle réel */}
        <span className="text-sm font-semibold text-slate-700">{shownRole}</span>

        <ChevronDown className="h-4 w-4 text-slate-400" />
      </button>

      {/* ✅ Dropdown compact */}
      {open && (
        <div
          ref={menuRef}
          role="menu"
          className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-1 shadow-md"
        >
          <div className="px-3 py-2">
            {/* <div className="text-xs text-slate-500">Connecté en tant que</div> */}
            <div className="truncate text-sm font-semibold text-slate-900 mb-2">
                <span className="text-sm text-slate-500 mr-2">Bonjour </span>
              {displayName}
            </div>
            <div className="truncate text-sm text-slate-600">{email ?? "—"}</div>
          </div>

          <div className="my-1 border-t border-slate-200" />

          <button
            type="button"
            role="menuitem"
            onClick={handleProfile}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <User className="h-4 w-4 text-slate-500" />
            Voir profil
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-4 w-4 text-red-500" />
            Déconnexion
          </button>
        </div>
      )}
    </div>
  );
}