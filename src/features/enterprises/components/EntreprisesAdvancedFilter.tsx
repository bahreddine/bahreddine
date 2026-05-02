import type { EntrepriseFilters } from "../types";
import { Filter } from "lucide-react";

type Props = {
  filters: EntrepriseFilters;
  set: <K extends keyof EntrepriseFilters>(
    key: K,
    value: EntrepriseFilters[K],
  ) => void;
  reset: () => void;
};



export function EntreprisesAdvancedFilter({ filters, set, reset }: Props) {
  return (
    <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4">
      {/* Header */}
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
        <Filter className="h-4 w-4" />
        Recherche avancée
      </div>

      {/* Recherche + seuils */}
      <div className="flex flex-wrap gap-3">
        {/* Recherche */}
        <input
          value={filters.search}
          onChange={(e) => set("search", e.target.value)}
          placeholder="Rechercher (client ou cabinet)…"
          className="w-[280px] rounded-lg border border-slate-200 px-3 py-2 text-sm"
        />

        {/* ✅ Traité min */}
        <input
          type="number"
          min={0}
          value={filters.minTraite ?? ""}
          onChange={(e) =>
            set(
              "minTraite",
              e.target.value === "" ? undefined : Number(e.target.value),
            )
          }
          placeholder="Traité ≥"
          className="w-[140px] rounded-lg border border-slate-200 px-3 py-2 text-sm"
        />

        {/* ✅ Erreur min */}
        <input
          type="number"
          min={0}
          value={filters.minErreur ?? ""}
          onChange={(e) =>
            set(
              "minErreur",
              e.target.value === "" ? undefined : Number(e.target.value),
            )
          }
          placeholder="Erreur ≥"
          className="w-[140px] rounded-lg border border-slate-200 px-3 py-2 text-sm"
        />

        {/* Reset */}
        <button
          onClick={reset}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50"
        >
          Réinitialiser
        </button>
      </div>

      {/* ✅ Filtres par existence */}
      <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-700">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={filters.onlyWithFlux}
            onChange={(e) => set("onlyWithFlux", e.target.checked)}
          />
          Flux &gt; 0
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={filters.onlyWithTraite}
            onChange={(e) => set("onlyWithTraite", e.target.checked)}
          />
          Traité &gt; 0
        </label>

        <label className="flex items-center gap-2 text-red-700">
          <input
            type="checkbox"
            checked={filters.onlyWithErreur}
            onChange={(e) => set("onlyWithErreur", e.target.checked)}
          />
          En erreur &gt; 0
        </label>
      </div>
    </div>
  );
}