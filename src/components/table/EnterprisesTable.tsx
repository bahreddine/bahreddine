import { Fragment, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, ChevronUp, ArrowUpDown } from "lucide-react";

import type { Enterprise } from "../../data/types";
import type { EnterpriseTotals } from "../../features/enterprises/hooks/useEnterpriseTotals";

import { EnterpriseRow } from "./EnterpriseRow";
import { CabinetRow } from "./CabinetRow";

type Totals = Pick<EnterpriseTotals, "flux" | "traite" | "erreur">;

type Props = {
  enterprises: Enterprise[];
  expandedMap: Record<string, boolean>;
  totalsByEnterprise: Map<string, Totals>;
  onToggle: (id: string) => void;
};

type SortKey = "name" | "flux" | "traite" | "erreur";
type SortDir = "asc" | "desc";

function compareNumber(a: number, b: number, dir: SortDir) {
  return dir === "asc" ? a - b : b - a;
}

function SortIcon({ active, dir }: { active: boolean; dir: SortDir }) {
  if (!active) return <ArrowUpDown className="h-4 w-4 text-slate-400" />;
  return dir === "asc" ? (
    <ChevronUp className="h-4 w-4 text-slate-700" />
  ) : (
    <ChevronDown className="h-4 w-4 text-slate-700" />
  );
}

export function EnterprisesTable({
  enterprises,
  expandedMap,
  totalsByEnterprise,
  onToggle,
}: Props) {
  const nav = useNavigate();

  const [sortKey, setSortKey] = useState<SortKey>("erreur");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const onSort = (key: SortKey) => {
    setSortKey((prevKey) => {
      if (prevKey === key) {
        setSortDir((d) => (d === "asc" ? "desc" : "asc"));
        return prevKey;
      }
      setSortDir(key === "name" ? "asc" : "desc");
      return key;
    });
  };

  const sortedEnterprises = useMemo(() => {
    const getTotals = (id: string): Totals =>
      totalsByEnterprise.get(id) ?? { flux: 0, traite: 0, erreur: 0 };

    const list = [...enterprises];

    list.sort((a, b) => {
      const ta = getTotals(a.id);
      const tb = getTotals(b.id);

      const aErreur = ta.erreur;
      const bErreur = tb.erreur;
      const aFlux = ta.flux;
      const bFlux = tb.flux;
      const aTraite = ta.traite;
      const bTraite = tb.traite;

      let res = 0;
      if (sortKey === "name") {
        res =
          (a.name ?? "").localeCompare(b.name ?? "") *
          (sortDir === "asc" ? 1 : -1);
      } else if (sortKey === "flux") {
        res = compareNumber(aFlux, bFlux, sortDir);
      } else if (sortKey === "traite") {
        res = compareNumber(aTraite, bTraite, sortDir);
      } else {
        res = compareNumber(aErreur, bErreur, sortDir);
      }

      if (res !== 0) return res;

      // tri secondaire : flux desc
      const secondary = compareNumber(aFlux, bFlux, "desc");
      if (secondary !== 0) return secondary;

      return (a.name ?? "").localeCompare(b.name ?? "");
    });

    return list;
  }, [enterprises, totalsByEnterprise, sortKey, sortDir]);

  return (
    <div className="w-full overflow-x-auto">
      <table className="min-w-[900px] w-full text-sm">
        <thead className="bg-[#EFFAFA] text-sm tracking-wide text-slate-700">
          <tr className="bg-[#289295]/12">
            <th className="w-[52px] px-4 py-3" />

            <th className="px-5 py-4 text-left font-semibold">
              <button
                type="button"
                onClick={() => onSort("name")}
                className="inline-flex items-center gap-2 text-slate-800 hover:text-slate-900"
              >
                Client / Société
                <SortIcon active={sortKey === "name"} dir={sortDir} />
              </button>
            </th>

            <th className="px-5 py-4 text-right font-semibold">
              <button
                type="button"
                onClick={() => onSort("flux")}
                className="ml-auto inline-flex items-center gap-2 text-blue-600  hover:text-blue-600"
              >
                Flux <span className="text-base">🔄</span>
                <SortIcon active={sortKey === "flux"} dir={sortDir} />
              </button>
            </th>

            <th className="px-5 py-4 text-right font-semibold">
              <button
                type="button"
                onClick={() => onSort("traite")}
                className="ml-auto inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-800"
              >
                Traité ✔
                <SortIcon active={sortKey === "traite"} dir={sortDir} />
              </button>
            </th>

            <th className="px-5 py-4 text-right font-semibold">
              <button
                type="button"
                onClick={() => onSort("erreur")}
                className="ml-auto inline-flex items-center gap-2 text-red-700 hover:text-red-800"
              >
                En erreur 🔴
                <SortIcon active={sortKey === "erreur"} dir={sortDir} />
              </button>
            </th>
          </tr>
        </thead>

        <tbody>
          {sortedEnterprises.map((e) => {
            const isOpen = !!expandedMap[e.id];
            const total = totalsByEnterprise.get(e.id);
            if (!total) return null;

            return (
              <Fragment key={e.id}>
                <EnterpriseRow
                  enterprise={e}
                  total={total}
                  isOpen={isOpen}
                  onToggle={() => onToggle(e.id)}
                />

                {isOpen &&
                  e.cabinets.map((c) => (
                    <CabinetRow
                      key={c.id}
                      cabinet={c}
                      onOpen={() => nav(`/entreprises/${e.id}/societes/${c.id}`)}
                    />
                  ))}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}