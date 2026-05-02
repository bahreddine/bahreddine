import { useMemo } from "react";
import type { Kpis } from "../../../data/types";
import { fluxByCabinetId } from "../../../data/mock";
import type { CompanyFluxSummary } from "../../../data/mock";

export function CompanyFluxSimpleList({
  cabinetId,
  kpis,
}: {
  cabinetId: string;
  kpis: Kpis;
}) {
  // ✅ règle demandée : si flux=0 => ne pas afficher
  const shouldShowFlux = kpis.flux > 0;

  const fluxList = useMemo<CompanyFluxSummary[]>(() => {
    if (!shouldShowFlux) return [];
    return fluxByCabinetId[cabinetId] ?? [];
  }, [cabinetId, shouldShowFlux]);

  return (
    <div className="space-y-4">
      {/* ✅ Résumé global (tu peux le garder même si flux=0, ou le cacher si tu veux) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="text-sm font-semibold text-slate-900">Résumé</div>

        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
            Flux {kpis.flux}
          </span>

          <span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">
            ✔ Traités {kpis.traite}
          </span>

          <span className="rounded-full bg-red-50 px-3 py-1 font-semibold text-red-700">
            🔴 Erreurs {kpis.erreur}
          </span>
        </div>

        <div className="mt-2 text-xs text-slate-500">
          Totaux globaux de la société.
        </div>
      </div>

      {/* ✅ Liste des flux (uniquement si flux > 0) */}
      {!shouldShowFlux ? null : fluxList.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
          Aucun flux configuré pour cette société.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {fluxList.map((f) => (
            <button
              key={f.id}
              type="button"
              className="rounded-2xl border border-slate-200 bg-white p-4 text-left hover:bg-slate-50 transition"
              onClick={() => {
                // ✅ plus tard : navigation vers page détails flux
                console.log("Flux sélectionné:", f.id);
              }}
            >
              <div className="text-sm font-semibold text-slate-900">
                {f.label}
              </div>

              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700">
                  ✔ {f.counts.traite}
                </span>
                <span className="rounded-full bg-red-50 px-2.5 py-1 font-semibold text-red-700">
                  🔴 {f.counts.erreur}
                </span>
                {/* si tu ne veux pas afficher attente/supprime, supprime les 2 badges */}
                <span className="rounded-full bg-amber-50 px-2.5 py-1 font-semibold text-amber-700">
                  ⏳ {f.counts.attente}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">
                  🗑 {f.counts.supprime}
                </span>
              </div>

              <div className="mt-1 text-xs text-slate-500">
                Cliquer pour afficher les détails
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}