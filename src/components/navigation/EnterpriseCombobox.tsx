import { useMemo, useState } from "react";
import {
  Combobox,
  ComboboxInput,
  ComboboxButton,
  ComboboxOptions,
  ComboboxOption,
} from "@headlessui/react";
import { Check, ChevronsUpDown, X } from "lucide-react";
import clsx from "clsx";
import type { Enterprise } from "../../data/types";

/**
 * ✅ Version stable (sans anchor)
 * - Positionnement: relative + absolute (menu sous l'input)
 * - Styles: data-[focus] / data-[selected] (Headless UI)
 */
export function EnterpriseCombobox({
  enterprises,
  value,
  onChange,
  placeholder = "Rechercher et sélectionner une entreprise…",
}: {
  enterprises: Enterprise[];
  value: Enterprise | null;
  onChange: (e: Enterprise | null) => void;
  placeholder?: string;
}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return enterprises;
    return enterprises.filter((e) => e.name.toLowerCase().includes(q));
  }, [query, enterprises]);

  return (
    <div className="w-[420px] max-w-full">
      <Combobox
        value={value}
        onChange={(v) => onChange(v)}
        onClose={() => setQuery("")}
      >
        {/* IMPORTANT: relative pour que Options (absolute) se place correctement */}
        <div className="relative">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm ring-blue-200 focus-within:ring-4">
            <ComboboxInput
              aria-label="Entreprise"
              className="w-full bg-transparent outline-none"
              displayValue={(e: Enterprise) => e?.name ?? ""}
              placeholder={placeholder}
              onChange={(event) => setQuery(event.target.value)}
            />

            {/* Clear */}
            {value && (
              <button
                type="button"
                className="rounded-lg p-1 hover:bg-slate-100"
                onClick={() => onChange(null)}
                aria-label="Réinitialiser"
              >
                <X className="h-4 w-4 text-slate-500" />
              </button>
            )}

            <ComboboxButton
              className="rounded-lg p-1 hover:bg-slate-100"
              aria-label="Ouvrir"
            >
              <ChevronsUpDown className="h-4 w-4 text-slate-500" />
            </ComboboxButton>
          </div>

          {/* ✅ IMPORTANT: PAS de anchor ici, sinon conflit */}
          <ComboboxOptions
            className={clsx(
              "absolute left-0 right-0 top-full z-50 mt-2",
              "max-h-80 overflow-auto rounded-xl border border-slate-200 bg-white p-1 shadow-lg",
              "focus:outline-none",
              "empty:invisible"
            )}
          >
            {filtered.length === 0 ? (
              <div className="px-3 py-2 text-sm text-slate-500">
                Aucune entreprise trouvée
              </div>
            ) : (
              filtered.map((e) => (
                <ComboboxOption
                  key={e.id}
                  value={e}
                  className={clsx(
                    "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2",
                    // Headless UI states (doc: data-focus / data-selected) [1](https://headlessui.com/react/combobox)[3](https://stackoverflow.com/questions/79252269/how-do-i-extend-headless-uis-combobox-component-using-typescipt)
                    "data-[focus]:bg-slate-100 data-[focus]:text-slate-900",
                    "data-[selected]:bg-slate-100"
                  )}
                >
                  <div className="min-w-0">
                    <div className="truncate font-medium">{e.name}</div>
                    <div className="text-xs text-slate-500">
                      {e.cabinets.length} societés
                    </div>
                  </div>

                  <Check
                    className={clsx(
                      "h-4 w-4 text-emerald-600",
                      value?.id === e.id ? "opacity-100" : "opacity-0"
                    )}
                  />
                </ComboboxOption>
              ))
            )}
          </ComboboxOptions>
        </div>
      </Combobox>
    </div>
  );
}