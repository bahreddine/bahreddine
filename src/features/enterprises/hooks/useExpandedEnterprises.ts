import { useMemo, useState } from "react";
import type { Enterprise } from "../../../data/types";

export function useExpandedEnterprises(
  enterprises: Enterprise[],
  selectedEnterpriseId: string | null
) {
  const allIds = useMemo(() => enterprises.map((e) => e.id), [enterprises]);

  const initialExpanded = useMemo(() => {
    if (selectedEnterpriseId) {
      return { [selectedEnterpriseId]: true };
    }
    return Object.fromEntries(allIds.map((id) => [id, true]));
  }, [allIds, selectedEnterpriseId]);

  const [expandedMap, setExpandedMap] =
    useState<Record<string, boolean>>(initialExpanded);

  const toggle = (id: string) => {
    setExpandedMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    setExpandedMap(Object.fromEntries(allIds.map((id) => [id, true])));
  };

  const collapseAll = () => {
    setExpandedMap(Object.fromEntries(allIds.map((id) => [id, false])));
  };

  const allExpanded = allIds.every((id) => expandedMap[id]);

  return { expandedMap, toggle, expandAll, collapseAll, allExpanded };
}