import { useMemo, useState } from "react";
import {
  Combobox,
  ComboboxInput,
  ComboboxButton,
  ComboboxOptions,
  ComboboxOption,
} from "@headlessui/react";
import { Check, ChevronsUpDown } from "lucide-react";
import clsx from "clsx";
import type { Cabinet } from "../../data/types";

export function CabinetCombobox({
  cabinets,
  value,
  onChange,
  placeholder = "Rechercher un societé…",
}: {
  cabinets: Cabinet[];
  value: Cabinet | null;
  onChange: (c: Cabinet | null) => void;
  placeholder?: string;
}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cabinets;
    return cabinets.filter((c) => c.name.toLowerCase().includes(q));
  }, [query, cabinets]);

  return (
    <div className="w-[360px] max-w-full">
      <Combobox value={value} onChange={onChange} onClose={() => setQuery("")}>
        <div className="relative">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm ring-[#289295]/20 focus-within:ring-4">
            <ComboboxInput
              aria-label="Cabinet"
              className="w-full bg-transparent outline-none"
              displayValue={(c: Cabinet) => c?.name ?? ""}
              placeholder={placeholder}
              onChange={(e) => setQuery(e.target.value)}
            />
            <ComboboxButton className="rounded-lg p-1 hover:bg-slate-100" aria-label="Ouvrir">
              <ChevronsUpDown className="h-4 w-4 text-slate-500" />
            </ComboboxButton>
          </div>

          <ComboboxOptions
            className={clsx(
              "absolute left-0 right-0 top-full z-50 mt-2",
              "max-h-80 overflow-auto rounded-xl border border-slate-200 bg-white p-1 shadow-lg",
              "empty:invisible"
            )}
          >
            {filtered.length === 0 ? (
              <div className="px-3 py-2 text-sm text-slate-500">Aucun cabinet trouvé</div>
            ) : (
              filtered.map((c) => (
                <ComboboxOption
                  key={c.id}
                  value={c}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 data-bg-slate-100"
                >
                  <span className="truncate font-medium text-slate-800">{c.name}</span>
                  <Check
                    className={clsx(
                      "h-4 w-4 text-emerald-600",
                      value?.id === c.id ? "opacity-100" : "opacity-0"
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
