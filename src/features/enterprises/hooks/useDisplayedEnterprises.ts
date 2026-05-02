import type { Enterprise } from "../../../data/types";

export function useDisplayedEnterprises(
    enterprises: Enterprise[],
    selectedEnterpriseId: string | null
) {
    if (!selectedEnterpriseId) return enterprises;
    return enterprises.filter((e) => e.id === selectedEnterpriseId);
}