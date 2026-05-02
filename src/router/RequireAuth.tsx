import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

export function RequireAuth() {
  const { user } = useAuth();

  // ❌ non connecté → login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // ✅ connecté → on rend la route demandée
  return <Outlet />;
}