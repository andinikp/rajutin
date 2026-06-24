"use client";
import { FormEvent, useMemo, useState } from "react";
import { Plus, Save } from "lucide-react";
import { ColumnConfig, FieldConfig, ResourceName, SelectOption } from "@/types";
import { DataTable } from "@/components/ui/DataTable";
import { SearchInput } from "@/components/ui/SearchInput";
import { FilterSelect } from "@/components/ui/FilterSelect";
import { FormModal } from "@/components/ui/FormModal";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { getByPath, isoDate } from "@/lib/utils";
import { useRouter } from "next/navigation";

type Row = Record<string, unknown>;
type Filter = { key: string; options: SelectOption[]; label?: string };

type Props = {
  resource: ResourceName;
  title: string;
  data: Row[];
  columns: ColumnConfig[];
  fields: FieldConfig[];
  products?: Row[];
  filters?: Filter[];
  searchPlaceholder?: string;
};

const currentDate = () => new Date().toISOString().slice(0, 10);
const initialValue = (field: FieldConfig) => field.type === "date" ? currentDate() : field.type === "number" ? "0" : "";

export function DataManager({ resource, title, data, columns, fields, filters = [], products: productReferences = [], searchPlaceholder }: Props) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Row | null>(null);
  const [deleting, setDeleting] = useState<Row | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const products = productReferences;
  const filtered = useMemo(() => data.filter((row) => {
    const searchText = JSON.stringify(row).toLowerCase();
    const matchesSearch = searchText.includes(search.toLowerCase());
    const matchesFilters = filters.every(({ key }) => !filterValues[key] || String(getByPath(row, key)) === filterValues[key]);
    return matchesSearch && matchesFilters;
  }), [data, filters, filterValues, search]);

  const openCreate = () => { setEditing(null); const values = Object.fromEntries(fields.map((field) => [field.key, initialValue(field)])); if (resource === "orders" && data.length) { const firstProduct = products[0]; if (firstProduct && "price" in firstProduct) values.unitPrice = String(firstProduct.price); } setForm(values); setMessage(""); setOpen(true); };
  const openEdit = (row: Row) => { setEditing(row); const values = Object.fromEntries(fields.map((field) => { const raw = getByPath(row, field.key); const value = field.type === "date" ? isoDate(raw as string) : String(raw ?? ""); return [field.key, value]; })); setForm(values); setMessage(""); setOpen(true); };
  const updateForm = (key: string, value: string) => { const next = { ...form, [key]: value }; if (resource === "orders") { if (key === "productId") { const product = products.find((item) => String(item.id) === value); if (product && "price" in product) next.unitPrice = String(product.price); } const qty = Number(next.quantity || 0); const unit = Number(next.unitPrice || 0); next.totalPrice = String(qty * unit); } if (resource === "materials") { const initial = Number(next.stockInitial || 0); const used = Number(next.stockUsed || 0); next.stockFinal = String(Math.max(0, initial - used)); } if (resource === "financials") { const income = Number(next.income || 0); const costs = Number(next.materialCost || 0) + Number(next.packagingCost || 0) + Number(next.operationalCost || 0); next.netProfit = String(income - costs); } setForm(next); };
  const submit = async (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSubmitting(true); setMessage(""); const method = editing ? "PUT" : "POST"; const response = await fetch(`/api/data/${resource}`, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing ? { ...form, id: editing.id } : form) }); const result = await response.json(); setSubmitting(false); if (!response.ok) return setMessage(result.error || "Terjadi kesalahan"); setOpen(false); setNotice(editing ? "Data berhasil diperbarui." : "Data berhasil ditambahkan."); router.refresh(); };
  const remove = async () => { if (!deleting) return; setSubmitting(true); const response = await fetch(`/api/data/${resource}?id=${deleting.id}`, { method: "DELETE" }); const result = await response.json(); setSubmitting(false); if (!response.ok) { setMessage(result.error || "Data tidak dapat dihapus"); setDeleting(null); return; } setDeleting(null); setNotice("Data berhasil dihapus."); router.refresh(); };

  return <>
    <div className="rounded-3xl border border-taupe-100 bg-white p-4 shadow-card sm:p-5">
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center"><SearchInput value={search} onChange={setSearch} placeholder={searchPlaceholder}/><div className="flex flex-wrap gap-2">{filters.map((filter) => <FilterSelect key={filter.key} label={filter.label} value={filterValues[filter.key] || ""} onChange={(value) => setFilterValues((old) => ({ ...old, [filter.key]: value }))} options={filter.options}/>)}</div><button onClick={openCreate} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-mint-500 px-4 py-2.5 text-sm font-bold text-white shadow-card hover:bg-mint-600"><Plus className="h-4 w-4"/>Tambah Data</button></div>
      {message && <p className="mb-4 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{message}</p>}
      {notice && <p className="mb-4 rounded-xl bg-mint-50 px-3 py-2 text-sm text-mint-700">{notice}</p>}
      <DataTable columns={columns} rows={filtered} onEdit={openEdit} onDelete={setDeleting}/>
    </div>
    <FormModal open={open} title={editing ? `Edit ${title}` : `Tambah ${title}`} onClose={() => setOpen(false)}>
      <form onSubmit={submit} className="space-y-4"><div className="grid gap-4 sm:grid-cols-2">{fields.map((field) => <Field key={field.key} field={field} value={form[field.key] ?? ""} onChange={(value) => updateForm(field.key, value)} />)}</div>{message && <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{message}</p>}<div className="flex justify-end gap-2 border-t border-taupe-100 pt-5"><button type="button" onClick={() => setOpen(false)} className="rounded-xl px-4 py-2.5 text-sm font-bold text-taupe-600 hover:bg-taupe-50">Batal</button><button disabled={submitting} className="inline-flex items-center gap-2 rounded-xl bg-mint-500 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-60"><Save className="h-4 w-4"/>{submitting ? "Menyimpan..." : "Simpan"}</button></div></form>
    </FormModal>
    <ConfirmDialog open={Boolean(deleting)} onCancel={() => setDeleting(null)} onConfirm={remove} loading={submitting}/>
  </>;
}

function Field({ field, value, onChange }: { field: FieldConfig; value: string; onChange: (value: string) => void }) {
  const common = { value, onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => onChange(event.target.value), required: field.required, placeholder: field.placeholder, className: "w-full rounded-xl border border-taupe-200 bg-ivory px-3 py-2.5 text-sm text-taupe-900 outline-none transition focus:border-mint-500 focus:ring-4 focus:ring-mint-100 disabled:bg-taupe-50 disabled:text-taupe-500" };
  return <label className={field.type === "textarea" ? "block sm:col-span-2" : "block"}><span className="mb-1.5 block text-sm font-semibold text-taupe-700">{field.label}{field.required && <b className="ml-0.5 text-rose-500">*</b>}</span>{field.type === "select" ? <select {...common}>{(field.options || []).map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select> : field.type === "textarea" ? <textarea {...common} rows={3}/> : <input {...common} readOnly={field.readOnly} type={field.type || "text"} step={field.step || (field.type === "number" ? "1" : undefined)} min={field.type === "number" ? "0" : undefined}/>} {field.readOnly && <small className="mt-1 block text-xs text-taupe-400">Dihitung otomatis oleh sistem.</small>}</label>;
}
