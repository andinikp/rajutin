import { DataManager } from "@/components/ui/DataManager";
import { PageHeader } from "@/components/ui/PageHeader";
import { prisma } from "@/lib/prisma";
import { optionSet, toPlain } from "@/lib/utils";

const categories = optionSet(["Fashion", "Aksesoris", "Hadiah", "Custom", "Dekorasi"]);
const statuses = optionSet(["TERSEDIA", "STOK_MENIPIS", "HABIS"]);
export default async function ProdukPage() { const data = toPlain(await prisma.product.findMany({ orderBy: { createdAt: "desc" } })); return <><PageHeader title="Produk" description="Atur katalog produk rajut dan pantau ketersediaan stok."/><DataManager resource="products" title="Produk" data={data} columns={[{ key: "name", label: "Nama Produk" }, { key: "category", label: "Kategori" }, { key: "price", label: "Harga Jual", format: "currency" }, { key: "stock", label: "Stok", format: "number" }, { key: "status", label: "Status", format: "status" }]} fields={[{ key: "name", label: "Nama Produk", required: true, placeholder: "Contoh: Tas Rajut" }, { key: "category", label: "Kategori", type: "select", required: true, options: [{ label: "Pilih kategori", value: "" }, ...categories] }, { key: "price", label: "Harga Jual", type: "number", required: true, step: "1000" }, { key: "stock", label: "Stok", type: "number", required: true }, { key: "status", label: "Status", readOnly: true, placeholder: "Ditentukan otomatis berdasarkan stok" }]} filters={[{ key: "category", options: categories, label: "Semua kategori" }, { key: "status", options: statuses }]} searchPlaceholder="Cari nama produk..."/></>; }
