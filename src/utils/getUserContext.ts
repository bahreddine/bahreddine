import type { AuthUser } from "../auth/auth.types";
import type { Enterprise } from "../data/mock";

export function getUserContext(
  user: AuthUser | null,
  enterprises: Enterprise[],
) {
  if (!user) return { enterpriseName: null, companyName: null };

  const enterprise = enterprises.find(
    (e) => e.id === user.enterpriseId
  );

  const company =
    user.role === "societe"
      ? enterprise?.cabinets.find(
          (c) => c.id === user.companyId
        )
      : null;

  return {
    enterpriseName: enterprise?.name ?? null,
    companyName: company?.name ?? null,
  };
}