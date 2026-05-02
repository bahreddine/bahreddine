// src/features/societes/components/flux/FluxTable.tsx
import type React from "react";
import type { FluxColumn, FluxRow, FluxStatus } from "../../../../data/mock";

function badgeClass(status: FluxStatus) {
  switch (status) {
    case "traite":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "erreur":
      return "bg-red-50 text-red-700 border-red-200";
    case "attente":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "supprime":
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

function formatCell(col: FluxColumn, value: unknown) {
  if (value == null) return "—";
  if (col.type === "money" && typeof value === "number") {
    return value.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
  }
  if (col.type === "date" && typeof value === "string") {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? value : d.toLocaleString("fr-FR");
  }
  return String(value);
}

type Props = {
  columns: FluxColumn[];
  rows: FluxRow[];
  getStatus: (r: FluxRow) => FluxStatus;

  selectAllRef: React.RefObject<HTMLInputElement | null>;
  allPageSelected: boolean;
  onToggleSelectAllPage: () => void;

  selectedIds: Set<string>;
  onToggleRow: (id: string) => void;

  onExecuteRow: (id: string) => void;
  onDeleteRow: (id: string) => void;
  onOpenDetail: (row: FluxRow) => void;
};

export function FluxTable({
  columns,
  rows,
  getStatus,
  selectAllRef,
  allPageSelected,
  onToggleSelectAllPage,
  selectedIds,
  onToggleRow,
  onExecuteRow,
  onDeleteRow,
  onOpenDetail,
}: Props) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="min-w-[980px] w-full text-sm">
        <thead className="text-slate-600">
          <tr className="border-b border-slate-200">
            <th className="px-4 py-3">
              <input
                ref={selectAllRef}
                type="checkbox"
                checked={allPageSelected}
                onChange={onToggleSelectAllPage}
                aria-label="Sélectionner toute la page"
              />
            </th>

            {columns.map((c, i) => (
              <th
                key={`${c.key}-${i}`}
                className={"px-4 py-3 text-left font-semibold " + (c.className ?? "")}
              >
                {c.header}
              </th>
            ))}

            <th className="px-4 py-3 text-right font-semibold">Statut</th>
            <th className="px-4 py-3 text-right font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 3} className="py-8 text-center text-slate-500">
                Aucun élément.
              </td>
            </tr>
          ) : (
            rows.map((r) => {
              const eff = getStatus(r);
              const checked = selectedIds.has(r.id);

              return (
                <tr key={r.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleRow(r.id)}
                      aria-label={`Sélectionner ${r.id}`}
                    />
                  </td>

                  {columns.map((c, i) => (
                    <td
                      key={`${c.key}-${i}`}
                      className={"px-4 py-3 text-slate-800 " + (c.className ?? "")}
                    >
                      {formatCell(c, r.data[c.key])}
                    </td>
                  ))}

                  <td className="px-4 py-3 text-right">
                    <span
                      className={
                        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold " +
                        badgeClass(eff)
                      }
                    >
                      {eff}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-2">
                      <button
                        type="button"
                        onClick={() => onExecuteRow(r.id)}
                        className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white"
                      >
                        Exécuter
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteRow(r.id)}
                        className="rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-semibold text-white"
                      >
                        Supprimer
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenDetail(r)}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                      >
                        Détail
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}