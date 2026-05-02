import type { Cabinet } from "../../data/types";

type Props = {
  cabinet: Cabinet;
  onOpen: () => void;
};

export function CabinetRow({ cabinet, onOpen }: Props) {
  const { flux, traite, erreur } = cabinet.kpis;

  return (
    <tr
      className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer"
      onClick={onOpen}
    >
      <td className="px-4 py-3" />
      <td className="px-4 py-3 text-slate-800">
        <div className="pl-6 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="font-medium">{cabinet.name}</span>
        </div>
      </td>

      <td className="px-4 py-3 text-right font-semibold">
        <span className={flux > 0 ? "text-blue-600" : "text-slate-400"}>{flux}</span>
      </td>

      <td className="px-4 py-3 text-right font-semibold">
        <span className={traite > 0 ? "text-emerald-600" : "text-slate-400"}>{traite}</span>
      </td>

      <td className="px-4 py-3 text-right font-semibold">
        {erreur === 0 ? (
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
            ✅ OK
          </span>
        ) : (
          <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-700">
            🔴 {erreur}
          </span>
        )}
      </td>
    </tr>
  );
}