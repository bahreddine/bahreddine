import { Navigate, Outlet, useParams } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { canAccessCompany } from "../auth/permissions";

export function CompanyPage() {
  const { enterpriseId, companyId } = useParams<{
    enterpriseId: string;
    companyId: string;
  }>();

  const { user } = useAuth();

  // 1) pas connecté
  if (!user) return <Navigate to="/login" replace />;

  // 2) URL invalide
  if (!enterpriseId || !companyId)
    return <Navigate to="/entreprises" replace />;

  // 3) pas autorisé
  /* if (!canAccessCompany(user, enterpriseId, companyId)) {
    return <Navigate to="/403" replace />;
  } */
  if (!canAccessCompany(user, enterpriseId, companyId)) {
    return <Navigate to="/entreprises" replace />;
  }

  return <Outlet />;
}
