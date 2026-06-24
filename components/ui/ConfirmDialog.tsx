"use client";
export function ConfirmDialog({ open, onCancel, onConfirm, loading, title = "Hapus data?", description = "Apakah Anda yakin ingin menghapus data ini?" }: { open: boolean; onCancel: () => void; onConfirm: () => void; loading?: boolean; title?: string; description?: string }) {
  if (!open) return null;
  return <div className="fixed inset-0 z-50 grid place-items-center bg-taupe-900/30 p-4"><div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-soft"><h2 className="text-lg font-bold text-taupe-900">{title}</h2><p className="mt-2 text-sm text-taupe-500">{description}</p><div className="mt-6 flex justify-end gap-2"><button onClick={onCancel} className="rounded-xl px-4 py-2 text-sm font-semibold text-taupe-600">Batal</button><button disabled={loading} onClick={onConfirm} className="rounded-xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">{loading ? "Menghapus..." : "Hapus"}</button></div></div></div>;
}
