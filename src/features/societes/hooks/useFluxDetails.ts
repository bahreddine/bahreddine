import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { enterprises, fluxDetailsByCabinetId } from "../../../data/mock";

export function useFluxDetails() {
  const { enterpriseId, companyId, fluxId } = useParams<{
    enterpriseId: string;
    companyId: string;
    fluxId: string;
  }>();

  const { enterprise, cabinet } = useMemo(() => {
    const enterprise = enterprises.find((e) => e.id === enterpriseId);
    const cabinet = enterprise?.cabinets.find((c) => c.id === companyId);
    return { enterprise, cabinet };
  }, [enterpriseId, companyId]);

  const details = useMemo(() => {
    if (!companyId || !fluxId) return undefined;
    return fluxDetailsByCabinetId[companyId]?.[fluxId];
  }, [companyId, fluxId]);

  return { enterpriseId, companyId, fluxId, enterprise, cabinet, details };
}