import type { AuthUser } from "../auth/auth.types";
import type { Enterprise } from "../data/types";

export function filterEnterprisesByUser(
  user: AuthUser,
  enterprises: Enterprise[],
): Enterprise[] {
  // ✅ ADMIN → tous les clients + toutes les sociétés
  if (user.role === "admin") {
    return enterprises;
  }

  // ✅ CLIENT → 1 client + toutes ses sociétés
  if (user.role === "client") {
    return enterprises.filter(
      (e) => e.id === user.enterpriseId
    );
  }

  // ✅ SOCIÉTÉ → 1 client + 1 seule société
  if (user.role === "societe") {
    return enterprises
      .filter((e) => e.id === user.enterpriseId)
      .map((e) => {
        const cabinets = e.cabinets.filter(
          (c) => c.id === user.companyId
        );

        // ✅ sécurité : éviter un client avec 0 société
        if (cabinets.length === 0) {
          return null;
        }

        return {
          ...e,
          cabinets,
        };
      })
      .filter(Boolean) as Enterprise[];
  }

  return [];
}