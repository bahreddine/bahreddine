import {  useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Filter, ChevronUp, ChevronDown } from "lucide-react";
import type { EntrepriseFilters } from "../types";

import { enterprises } from "../../../data/mock";
import { Card } from "../../../ui/Card";
import { useEnterprise } from "../../../state/useEnterprise";
import { EnterprisesTable } from "../../../components/table/EnterprisesTable";
import { useAuth } from "../../../auth/useAuth";
import { filterEnterprisesByUser } from "../../../utils/filterEnterprisesByUser";

import { useExpandedEnterprises } from "../hooks/useExpandedEnterprises";
import { useEnterpriseTotals } from "../hooks/useEnterpriseTotals";
import { useDisplayedEnterprises } from "../hooks/useDisplayedEnterprises";

// ✅ filtres
import { useEnterpriseFilters } from "../hooks/useEnterpriseFilters";
import { useFilteredEnterprisesGroup } from "../hooks/useFilteredEnterprisesGroup";
import { EntreprisesAdvancedFilter } from "../components/EntreprisesAdvancedFilter";

// Pagination
import { Pagination } from "../../../components/pagination/Pagination";

export function EntreprisesListPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { selectedEnterpriseId, setSelectedEnterpriseId } = useEnterprise();
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(true);

  // pagination 
const [requestedPage, setRequestedPage] = useState(1);
const pageSize = 3;


  // ✅ 1) Filtrage par rôle
  const enterprisesByRole = useMemo(
    () => (user ? filterEnterprisesByUser(user, enterprises) : []),
    [user],
  );

  // ✅ 2) Filtres avancés
  const { filters, set, reset } = useEnterpriseFilters();
  const filteredEnterprises = useFilteredEnterprisesGroup(
    enterprisesByRole,
    filters,
  );


  // pagination 
 const setFilter = useMemo(() => {
  return <K extends keyof EntrepriseFilters>(
    key: K,
    value: EntrepriseFilters[K]
  ) => {
    set(key, value);
    setRequestedPage(1);
  };
}, [set]);

const resetFilters = useMemo(() => {
  return () => {
    reset();
    setRequestedPage(1);
  };
}, [reset]);

  // ✅ 3) Détection filtres actifs (NOUVEAU)
  const hasActiveFilters = useMemo(() => {
    return Boolean(
      filters.search ||
      filters.onlyWithFlux ||
      filters.onlyWithTraite ||
      filters.onlyWithErreur ||
      typeof filters.minFlux === "number" ||
      typeof filters.minTraite === "number" ||
      typeof filters.minErreur === "number"
    );
  }, [filters]);

  const isAdvancedFilterVisible = showAdvancedFilter || hasActiveFilters;

  // ✅ 4) Expansion + totaux
  const { expandedMap, toggle, expandAll, collapseAll, allExpanded } =
    useExpandedEnterprises(filteredEnterprises, selectedEnterpriseId);

  const totalsByEnterprise = useEnterpriseTotals(filteredEnterprises);

  const displayedEnterprises = useDisplayedEnterprises(
    filteredEnterprises,
    selectedEnterpriseId,
  );


  // pagination
  const totalPages = useMemo(() => {
  return Math.max(1, Math.ceil(displayedEnterprises.length / pageSize));
}, [displayedEnterprises.length, pageSize]);

// ✅ page "dérivée" => jamais > totalPages, sans useEffect
const page = Math.min(requestedPage, totalPages);

const paginatedEnterprises = useMemo(() => {
  const start = (page - 1) * pageSize;
  return displayedEnterprises.slice(start, start + pageSize);
}, [displayedEnterprises, page, pageSize]);

  // ✅ 5) Sécurité + rôles
  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    if (
      (user.role === "client" || user.role === "societe") &&
      user.enterpriseId &&
      selectedEnterpriseId !== user.enterpriseId
    ) {
      setSelectedEnterpriseId(user.enterpriseId);
    }
  }, [user, navigate, selectedEnterpriseId, setSelectedEnterpriseId]);

  useEffect(() => {
    if (
      user?.role === "societe" &&
      user.enterpriseId &&
      !expandedMap[user.enterpriseId]
    ) {
      toggle(user.enterpriseId);
    }
  }, [user, expandedMap, toggle]);

  if (!user) return null;

  
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Vos clients
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {user.role === "admin"
              ? "Tous les clients et leurs sociétés"
              : user.role === "client"
                ? "Votre client et ses sociétés"
                : "Votre société"}
          </p>
        </div>

        {user.role !== "societe" && (
          <button
            onClick={allExpanded ? collapseAll : expandAll}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-slate-50"
          >
            {allExpanded ? "Tout replier" : "Tout ouvrir"}
          </button>
        )}
      </div>

      <Card>
        {/* Toggle recherche avancée */}
        <div className="mt-3 flex justify-end">
          <button
            onClick={() => setShowAdvancedFilter((v) => !v)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Filter className="h-4 w-4" />
            {isAdvancedFilterVisible
              ? "Masquer la recherche avancée"
              : "Afficher la recherche avancée"}
            {isAdvancedFilterVisible ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Recherche avancée */}
        {user.role !== "societe" && (
          <div
            className={`overflow-hidden transition-all duration-300 ${
              isAdvancedFilterVisible
                ? "max-h-[520px] opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="pt-3">
              <EntreprisesAdvancedFilter
  filters={filters}
  set={setFilter}
  reset={resetFilters}
/>

            </div>
          </div>
        )}

        {/* ✅ Message Aucun résultat */}
        {filteredEnterprises.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <div className="text-sm font-semibold text-slate-700">
              Aucun résultat
            </div>
            <div className="mt-1 text-sm text-slate-500">
              Aucun client ne correspond aux filtres sélectionnés.
            </div>

            <button
              onClick={reset}
              className="mt-4 rounded-md border px-4 py-2 text-sm hover:bg-white"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <>
  <EnterprisesTable
    enterprises={paginatedEnterprises}
    expandedMap={expandedMap}
    totalsByEnterprise={totalsByEnterprise}
    onToggle={toggle}
  />

  
<div className="mt-4 rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <div className="text-xs text-slate-500">
      Affichage {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, displayedEnterprises.length)} sur {displayedEnterprises.length}
    </div>

    <Pagination page={page} totalPages={totalPages} onChange={setRequestedPage} />
  </div>
</div>

</>
        )}
      </Card>
    </div>
  );
}