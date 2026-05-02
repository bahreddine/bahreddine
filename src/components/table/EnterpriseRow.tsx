import { ChevronDown, ChevronRight } from "lucide-react";
import type { Enterprise } from "../../data/types";

type Totals = {
  flux: number;
  traite: number;
  erreur: number;
};

type Props = {
  enterprise: Enterprise;
  total: Totals;
  isOpen: boolean;
  onToggle: () => void;
};

export function EnterpriseRow({ enterprise, total, isOpen, onToggle }: Props) {
  const { flux, traite, erreur } = total;

  return (
    <tr
      className="
        bg-gradient-to-r
        from-[#1C5A92]/15
        via-[#1C5A92]/6
        to-transparent
        hover:from-[#1C5A92]/18
        border-b border-[#1C5A92]/20
        relative
        cursor-pointer
      "
      onClick={onToggle}
    >
      <td className="relative px-4 py-3">
        <span className="absolute left-0 top-0 h-full w-1 bg-[#1C5A92]" />
        {isOpen ? <ChevronDown /> : <ChevronRight />}
      </td>

      <td className="px-4 py-3 font-semibold text-slate-900">
        <div className="flex items-center gap-2 flex-wrap">
          <span>{enterprise.name}</span>

          <span className="rounded-full bg-white/60 px-2 py-0.5 text-xs font-semibold text-slate-700">
            {enterprise.cabinets.length} Sociétés
          </span>

          <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
            🔄 {flux}
          </span>

          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
            ✔ {traite}
          </span>

          {erreur === 0 ? (
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
              ✅ OK
            </span>
          ) : (
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-700">
              🔴 {erreur}
            </span>
          )}
        </div>
      </td>

      <td className="px-4 py-3 text-right font-bold">
        <span className={flux > 0 ? "text-blue-600" : "text-slate-400"}>{flux}</span>
      </td>

      <td className="px-4 py-3 text-right font-bold">
        <span className={traite > 0 ? "text-emerald-600" : "text-slate-400"}>{traite}</span>
      </td>

      <td className="px-4 py-3 text-right font-bold">
        {erreur === 0 ? (
          <span className="text-emerald-600">✅ OK</span>
        ) : (
          <span className="text-red-600">{erreur}</span>
        )}
      </td>
    </tr>
  );
}