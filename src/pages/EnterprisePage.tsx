import { Navigate, Outlet, useParams } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { canAccessEnterprise } from "../auth/permissions";

export function EnterprisePage() {
  const { enterpriseId } = useParams<{ enterpriseId: string }>();
  const { user } = useAuth();

  // 1) pas connecté
  if (!user) return <Navigate to="/login" replace />;

  // 2) URL invalide
  if (!enterpriseId) return <Navigate to="/entreprises" replace />;

  // 3) pas autorisé
  if (!canAccessEnterprise(user, enterpriseId)) {
    return <Navigate to="/403" replace />;
  }

  // ✅ autorisé → on laisse les sous-routes rendre leur contenu
  return <Outlet />;
}