import { ReportsView } from "@/components/reports/ReportsView";
import { PageHeader } from "@/components/ui/PageHeader";
import { prisma } from "@/lib/prisma";
import { toPlain } from "@/lib/utils";

export default async function LaporanPage() { const [orders, customOrders, materials, customers, financials, products] = await Promise.all([prisma.order.findMany({ include: { customer: true, product: true }, orderBy: { orderDate: "desc" } }), prisma.customOrder.findMany({ include: { customer: true }, orderBy: { orderDate: "desc" } }), prisma.material.findMany(), prisma.customer.findMany(), prisma.financialReport.findMany({ orderBy: { date: "desc" } }), prisma.product.findMany({ orderBy: { name: "asc" } })]); return <><PageHeader title="Laporan" description="Ringkasan data bisnis yang mudah dibaca dan dijelaskan saat presentasi."/><ReportsView orders={toPlain(orders)} customOrders={toPlain(customOrders)} materials={toPlain(materials)} customers={toPlain(customers)} financials={toPlain(financials)} products={toPlain(products)}/></>; }
