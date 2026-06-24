"use client";
import { Pencil, Trash2 } from "lucide-react";
import { BadgeStatus } from "@/components/ui/BadgeStatus";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatDate, formatRupiah, getByPath } from "@/lib/utils";
import { ColumnConfig } from "@/types";

export function DataTable({ columns, rows, onEdit, onDelete }: { columns: ColumnConfig[]; rows: Record<string, unknown>[]; onEdit: (row: Record<string, unknown>) => void; onDelete: (row: Record<string, unknown>) => void }) {
  if (!rows.length) return <EmptyState />;
  return <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead><tr className="border-b border-taupe-100 text-xs uppercase tracking-wide text-taupe-500">{columns.map((column) => <th className="px-4 py-3 font-semibold" key={column.key}>{column.label}</th>)}<th className="px-4 py-3 text-right font-semibold">Aksi</th></tr></thead><tbody>{rows.map((row) => <tr key={String(row.id)} className="border-b border-taupe-50 last:border-0 hover:bg-ivory/70">{columns.map((column) => { const value = getByPath(row, column.key); return <td className="px-4 py-3.5 text-taupe-700" key={column.key}>{column.format === "currency" ? formatRupiah(value as string | number) : column.format === "date" ? formatDate(value as string) : column.format === "status" ? <BadgeStatus status={String(value)} /> : String(value ?? "-")}</td>; })}<td className="px-4 py-3.5"><div className="flex justify-end gap-1"><button onClick={() => onEdit(row)} aria-label="Edit data" className="rounded-lg p-2 text-mint-700 hover:bg-mint-50"><Pencil className="h-4 w-4"/></button><button onClick={() => onDelete(row)} aria-label="Hapus data" className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"><Trash2 className="h-4 w-4"/></button></div></td></tr>)}</tbody></table></div>;
}
