import type { ToastState } from "../hooks/useToast";

export function Toast({ toast, onClose }: { toast: ToastState; onClose: () => void }) {
  if (!toast) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[60] max-w-sm rounded-2xl border bg-white px-4 py-3 shadow-lg">
      <div className="inline-flex items-start gap-3">
        <span
          className={[
            "mt-0.5 inline-block h-3 w-3 rounded-full",
            toast.type === "success"
              ? "bg-emerald-500"
              : toast.type === "danger"
                ? "bg-red-500"
                : "bg-slate-500",
          ].join(" ")}
        />
        <div
          className={[
            "text-sm font-semibold",
            toast.type === "success"
              ? "text-emerald-800"
              : toast.type === "danger"
                ? "text-red-800"
                : "text-slate-800",
          ].join(" ")}
        >
          {toast.message}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="ml-auto rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600 hover:bg-slate-50"
        >
          Fermer
        </button>
      </div>
    </div>
  );
}