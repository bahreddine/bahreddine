import type { AuthUser } from "./auth.types";

export function canAccessEnterprise(user: AuthUser, enterpriseId: string) {
  if (user.role === "admin") return true;
  return user.enterpriseId === enterpriseId;
}

export function canAccessCompany(
  user: AuthUser,
  enterpriseId: string,
  companyId: string
) {
  if (user.role === "admin") return true;

  if (user.role === "client") {
    // client voit toutes les sociétés de son entreprise
    return user.enterpriseId === enterpriseId;
  }

  if (user.role === "societe") {
    return user.enterpriseId === enterpriseId && user.companyId === companyId;
  }

  return false;
}