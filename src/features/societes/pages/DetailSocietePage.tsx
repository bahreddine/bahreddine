import { useMemo, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

import { enterprises, fluxByCabinetId } from "../../../data/mock";
import { countFluxByStatus } from "../utils/sumFluxCounts";

export function DetailsSocietePage() {
  const { enterpriseId, companyId } = useParams<{
    enterpriseId: string;
    companyId: string;
  }>();

  const nav = useNavigate();

  // 1) retrouver entreprise + cabinet (hook toujours appelé)
  const { enterprise, cabinet } = useMemo(() => {
    const enterprise = enterprises.find((e) => e.id === enterpriseId);
    const cabinet = enterprise?.cabinets.find((c) => c.id === companyId);
    return { enterprise, cabinet };
  }, [enterpriseId, companyId]);

  // 2) règle : si flux=0 => on n'affiche pas la section flux
  const shouldShowFlux = (cabinet?.kpis.flux ?? 0) > 0;

  // 3) fluxes (hook toujours appelé)
  const fluxes = useMemo(() => {
    if (!cabinet || !shouldShowFlux) return [];
    return fluxByCabinetId[cabinet.id] ?? [];
  }, [cabinet, shouldShowFlux]);

  // 4) totaux calculés (hook toujours appelé)
  const fluxResume = useMemo(() => countFluxByStatus(fluxes), [fluxes]);

  // 5) sélection (hook toujours appelé)
  const [selectedFluxId, setSelectedFluxId] = useState<string | null>(null);

  const activeFlux = useMemo(() => {
    if (!shouldShowFlux) return undefined;
    if (selectedFluxId) return fluxes.find((f) => f.id === selectedFluxId);
    return fluxes[0];
  }, [shouldShowFlux, selectedFluxId, fluxes]);

  // ✅ Maintenant seulement : retours conditionnels (après tous les hooks)
  if (!enterprise || !cabinet) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="text-sm text-slate-600">Société introuvable.</div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* ✅ Retour */}
      <Link
        to="/entreprises"
        className="text-sm font-semibold text-[#289295] hover:underline"
      >
        ← Retour à la liste des entreprises
      </Link>

      {/* Bloc Bienvenue */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="text-sm text-slate-500">{enterprise.name}</div>

        <h1 className="mt-2 text-2xl font-semibold text-slate-900">
          Détails Société
        </h1>

        <p className="mt-1 text-sm text-slate-600">
          Société{" "}
          <span className="ml-1 inline-flex items-center rounded-full bg-[#289295]/10 px-3 py-1 text-xs font-semibold text-[#289295]">
            {cabinet.name}
          </span>
        </p>
      </div>

      {/* ✅ Résumé calculé depuis fluxByCabinetId */}
      {shouldShowFlux && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-sm font-semibold text-slate-900">Résumé</div>

          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
              Flux {fluxResume.totalFlux}
            </span>

            <span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">
              ✔ Traités {fluxResume.traiteFlux}
            </span>

            <span className="rounded-full bg-red-50 px-3 py-1 font-semibold text-red-700">
              🔴 Erreurs {fluxResume.erreurFlux}
            </span>

            {/* Optionnel (si tu veux les afficher) */}
            <span className="rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-700">
              ⏳ En attente {fluxResume.attenteFlux}
            </span>

            <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
              🗑 Supprimés {fluxResume.supprimeFlux}
            </span>
          </div>

          <div className="mt-2 text-xs text-slate-500">
            Comptage basé sur les flux : un flux est “en erreur” si erreur &gt;
            0.
          </div>
        </div>
      )}

      {/* ✅ Liste des flux (uniquement si flux>0) */}
      {shouldShowFlux && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-slate-900">Flux</div>
              <div className="mt-1 text-xs text-slate-500">
                Cliquez sur un flux pour afficher ses détails
              </div>
            </div>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
              {fluxes.length} flux
            </span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {fluxes.map((f) => {
              const isActive = activeFlux?.id === f.id;

              // ✅ flux “déjà traité” = 0 erreur
              const isDone = (f.counts.erreur ?? 0) === 0;

              // ✅ flux en erreur = erreur > 0
              // const isError = (f.counts.erreur ?? 0) > 0;

              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setSelectedFluxId(f.id);

                    // ✅ quand tu voudras naviguer vers la page details flux :
                    nav(
                      `/entreprises/${enterprise.id}/societes/${cabinet.id}/flux/${f.id}`,
                    );
                  }}
                  className={[
                    "rounded-2xl border p-4 text-left transition",
                    "bg-white hover:bg-slate-50",

                    // ✅ style état sélectionné (comme tu as déjà)
                    isActive ? "ring-4 ring-[#289295]/10" : "",

                    // ✅ style “traité” (0 erreur)
                    isDone
                      ? "border-emerald-200 bg-gradient-to-br from-emerald-200 to-white hover:bg-emerald-50/60"
                      : "",

                    // ✅ style “en erreur”
                    /* isError
                      ? "border-red-200 bg-gradient-to-br from-red-50 to-white hover:bg-red-50/60"
                      : "", */

                    // ✅ fallback si ni traité ni erreur (ex: pas de données)
                    /* !isDone && !isError ? "border-slate-200" : "", */
                  ].join(" ")}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-sm font-semibold text-slate-900">
                      {f.label}
                    </div>
                    {isDone && (
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-white">
                        ✓
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700">
                      ✔ {f.counts.traite}
                    </span>
                    <span className="rounded-full bg-red-50 px-2.5 py-1 font-semibold text-red-700">
                      🔴 {f.counts.erreur}
                    </span>
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 font-semibold text-amber-700">
                      ⏳ {f.counts.attente}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">
                      🗑 {f.counts.supprime}
                    </span>
                  </div>

                  <div className="mt-2 text-xs text-slate-500">
                    ID: <span className="font-mono">{f.id}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ✅ Si flux = 0 : on n'affiche pas les flux */}
      {!shouldShowFlux && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
          Aucun flux disponible pour cette société.
        </div>
      )}
    </div>
  );
}
