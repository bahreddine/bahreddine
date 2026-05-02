type Props = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

// Génère une pagination compacte : 1 … 4 5 6 … 20
function getPageItems(page: number, total: number) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const items: (number | "…")[] = [];
  const showLeft = Math.max(2, page - 1);
  const showRight = Math.min(total - 1, page + 1);

  items.push(1);

  if (showLeft > 2) items.push("…");

  for (let p = showLeft; p <= showRight; p++) items.push(p);

  if (showRight < total - 1) items.push("…");

  items.push(total);

  return items;
}

export function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null;

  const go = (p: number) => onChange(clamp(p, 1, totalPages));
  const items = getPageItems(page, totalPages);

  const baseBtn =
    "inline-flex h-9 min-w-9 items-center justify-center rounded-xl border text-sm font-medium transition " +
    "focus:outline-none focus:ring-4 focus:ring-[#289295]/20 disabled:opacity-50 disabled:pointer-events-none";

  const ghost =
    "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900";

  const active =
    "border-[#289295]/30 bg-[#289295] text-white shadow-sm hover:bg-[#238083]";

  return (
    <nav className="flex items-center gap-2" aria-label="Pagination">
      {/* First */}
      <button
        className={`${baseBtn} ${ghost}`}
        onClick={() => go(1)}
        disabled={page === 1}
        aria-label="Première page"
      >
        «
      </button>

      {/* Prev */}
      <button
        className={`${baseBtn} ${ghost}`}
        onClick={() => go(page - 1)}
        disabled={page === 1}
        aria-label="Page précédente"
      >
        ‹
      </button>

      {/* Pages */}
      <div className="flex items-center gap-2">
        {items.map((it, idx) =>
          it === "…" ? (
            <span
              key={`dots-${idx}`}
              className="px-2 text-sm text-slate-400"
              aria-hidden="true"
            >
              …
            </span>
          ) : (
            <button
              key={it}
              className={`${baseBtn} ${it === page ? active : ghost}`}
              onClick={() => go(it)}
              aria-current={it === page ? "page" : undefined}
            >
              {it}
            </button>
          )
        )}
      </div>

      {/* Next */}
      <button
        className={`${baseBtn} ${ghost}`}
        onClick={() => go(page + 1)}
        disabled={page === totalPages}
        aria-label="Page suivante"
      >
        ›
      </button>

      {/* Last */}
      <button
        className={`${baseBtn} ${ghost}`}
        onClick={() => go(totalPages)}
        disabled={page === totalPages}
        aria-label="Dernière page"
      >
        »
      </button>
    </nav>
  );
}