import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { enterprises, fluxByCabinetId, fluxDetailsByCabinetId } from "../../../data/mock";

export function CabinetWelcomePage() {
  const { enterpriseId, companyId } = useParams<{ enterpriseId: string; companyId: string }>();

  const { enterprise, cabinet } = useMemo(() => {
    const enterprise = enterprises.find((e) => e.id === enterpriseId);
    const cabinet = enterprise?.cabinets.find((c) => c.id === companyId);
    return { enterprise, cabinet };
  }, [enterpriseId, companyId]);

  const [activeFluxId, setActiveFluxId] = useState<string | null>(null);

  if (!enterprise || !cabinet) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="text-sm text-slate-600">Société introuvable.</div>
      </div>
    );
  }

  // ✅ Liste des flux pour ce cabinet
  const fluxes = fluxByCabinetId[cabinet.id] ?? [];

  // ✅ Détails du flux sélectionné
  const activeDetails = activeFluxId
    ? fluxDetailsByCabinetId[cabinet.id]?.[activeFluxId]
    : undefined;

  return (
    <div className="max-w-6xl space-y-5">
      {/* 1) Bloc Bienvenue (tu l’as déjà) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="text-sm text-slate-500">{enterprise.name}</div>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">👋 Bienvenue !</h1>
        <p className="mt-1 text-sm text-slate-600">
          Collaborez efficacement et suivez vos performances — Société{" "}
          <span className="ml-1 inline-flex items-center rounded-full bg-[#289295]/10 px-3 py-1 text-xs font-semibold text-[#289295]">
            {cabinet.name}
          </span>
        </p>
      </div>

      {/* 2) Résumé KPI (facile : on utilise cabinet.kpis) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="text-sm font-semibold text-slate-900">Résumé</div>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
            Flux {cabinet.kpis.flux}
          </span>
          <span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">
            ✔ Traités {cabinet.kpis.traite}
          </span>
          <span className="rounded-full bg-red-50 px-3 py-1 font-semibold text-red-700">
            🔴 Erreurs {cabinet.kpis.erreur}
          </span>
        </div>
      </div>

      {/* 3) Liste des flux (6 flux pour ebs-etude) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fluxes.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setActiveFluxId(f.id)}
            className={[
              "rounded-2xl border p-4 text-left transition bg-white hover:bg-slate-50",
              activeFluxId === f.id ? "border-[#289295]/40 ring-4 ring-[#289295]/10" : "border-slate-200",
            ].join(" ")}
          >
            <div className="text-sm font-semibold text-slate-900">{f.label}</div>

            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700">
                ✔ {f.counts.traite}
              </span>
              <span className="rounded-full bg-red-50 px-2.5 py-1 font-semibold text-red-700">
                🔴 {f.counts.erreur}
              </span>

              {/* Si tu ne veux pas afficher attente/supprime, tu peux supprimer ces 2 badges */}
              <span className="rounded-full bg-amber-50 px-2.5 py-1 font-semibold text-amber-700">
                ⏳ {f.counts.attente}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">
                🗑 {f.counts.supprime}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* 4) Détails du flux sélectionné (table générique) */}
      {activeDetails ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-900">
              Détails — {activeFluxId}
            </div>
            <div className="text-xs text-slate-500">
              Source: {activeDetails.meta?.source ?? "—"} • Dernière synchro:{" "}
              {activeDetails.meta?.lastSyncAt ?? "—"}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-[900px] w-full text-sm">
              <thead className="text-slate-600">
                <tr className="border-b border-slate-200">
                  {activeDetails.columns.map((c) => (
                    <th
                      key={c.key}
                      className={"py-3 text-left font-semibold " + (c.className ?? "")}
                    >
                      {c.header}
                    </th>
                  ))}
                  <th className="py-3 text-right font-semibold">Statut</th>
                </tr>
              </thead>

              <tbody>
                {activeDetails.rows.map((r) => (
                  <tr key={r.id} className="border-b border-slate-100 hover:bg-slate-50">
                    {activeDetails.columns.map((c) => (
                      <td key={c.key} className={"py-3 text-slate-800 " + (c.className ?? "")}>
                        {String(r.data[c.key] ?? "—")}
                      </td>
                    ))}
                    <td className="py-3 text-right text-slate-700">{r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </div>
  );
}