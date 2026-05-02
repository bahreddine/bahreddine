export function DeleteConfirmModal({
  open,
  count,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  count: number;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm p-4">
      <div className="mx-auto max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200">
        <div className="flex items-start gap-3 p-5 border-b border-slate-200">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-600">
            🗑️
          </div>

          <div className="flex-1">
            <h2 className="text-lg font-semibold text-slate-900">Confirmer la suppression</h2>
            <p className="mt-1 text-sm text-slate-600">
              Voulez-vous supprimer <strong>{count} ligne{count > 1 ? "s" : ""}</strong> ?
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Les lignes seront visibles dans l’onglet <span className="font-semibold">Supprimés</span>.
            </p>
          </div>

          <button onClick={onCancel} className="rounded-lg px-2 py-1 text-slate-400 hover:bg-slate-100">
            ✕
          </button>
        </div>

        <div className="flex justify-end gap-2 px-5 py-4 border-t border-slate-200">
          <button
            onClick={onCancel}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Annuler
          </button>

          <button
            onClick={onConfirm}
            className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}