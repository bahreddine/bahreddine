import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import type { UserRole } from "../auth/auth.types";

export function RequireRole({
  allow,
  redirectTo = "/dashboard",
}: {
  allow: UserRole[];
  redirectTo?: string;
}) {
  const { user } = useAuth();

  // sécurité : si jamais RequireAuth n'est pas au-dessus
  if (!user) return <Navigate to="/login" replace />;

  if (!allow.includes(user.role)) {
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
}
