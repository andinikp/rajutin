import { NextResponse } from "next/server";
import { Prisma, ProductStatus, StockStatus } from "@prisma/client";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const productStatus = (stock: number): ProductStatus => stock <= 0 ? "HABIS" : stock <= 5 ? "STOK_MENIPIS" : "TERSEDIA";
const stockStatus = (final: number, minimum: number): StockStatus => final <= 0 ? "HABIS" : final <= minimum ? "HAMPIR_HABIS" : "AMAN";
const orderConsumesStock = (paymentStatus: string, orderStatus: string) => paymentStatus === "SUDAH_DIBAYAR" || ["DIPROSES", "DIKIRIM", "SELESAI"].includes(orderStatus);

async function authenticated() { if (!(await getSession())) throw new Error("UNAUTHORIZED"); }
const text = (value: unknown, label: string) => { const result = String(value ?? "").trim(); if (!result) throw new Error(`${label} wajib diisi.`); return result; };
const number = (value: unknown, label: string) => { const result = Number(value); if (!Number.isFinite(result) || result < 0) throw new Error(`${label} harus berupa angka nol atau lebih.`); return result; };
const date = (value: unknown, label: string) => { const result = new Date(String(value)); if (Number.isNaN(result.getTime())) throw new Error(`${label} tidak valid.`); return result; };

async function list(resource: string) {
  switch (resource) {
    case "products": return prisma.product.findMany({ orderBy: { createdAt: "desc" } });
    case "customers": return prisma.customer.findMany({ orderBy: { createdAt: "desc" } });
    case "orders": return prisma.order.findMany({ include: { customer: true, product: true }, orderBy: { orderDate: "desc" } });
    case "custom-orders": return prisma.customOrder.findMany({ include: { customer: true }, orderBy: { orderDate: "desc" } });
    case "materials": return prisma.material.findMany({ orderBy: { materialName: "asc" } });
    case "financials": return prisma.financialReport.findMany({ orderBy: { date: "desc" } });
    default: throw new Error("Sumber data tidak ditemukan.");
  }
}

async function create(resource: string, body: Record<string, unknown>) {
  switch (resource) {
    case "products": { const stock = number(body.stock, "Stok"); return prisma.product.create({ data: { name: text(body.name, "Nama produk"), category: text(body.category, "Kategori"), price: number(body.price, "Harga jual"), stock, status: productStatus(stock) } }); }
    case "customers": { const phone = text(body.phone, "Nomor WhatsApp"); if (!/^0?\d{8,15}$/.test(phone.replace(/[\s-]/g, ""))) throw new Error("Nomor WhatsApp belum valid."); return prisma.customer.create({ data: { name: text(body.name, "Nama pelanggan"), phone, address: text(body.address, "Alamat"), customerType: text(body.customerType, "Jenis pelanggan") as never } }); }
    case "orders": return createOrder(body);
    case "custom-orders": return prisma.customOrder.create({ data: { orderDate: date(body.orderDate, "Tanggal pesanan"), customerId: text(body.customerId, "Pelanggan"), productType: text(body.productType, "Jenis produk"), color: text(body.color, "Warna"), size: text(body.size, "Ukuran"), designNote: text(body.designNote, "Catatan desain"), deadline: date(body.deadline, "Deadline"), estimatedPrice: number(body.estimatedPrice, "Estimasi harga"), progressStatus: text(body.progressStatus, "Status pengerjaan") as never } });
    case "materials": { const stockInitial = number(body.stockInitial, "Stok awal"); const stockUsed = number(body.stockUsed, "Stok terpakai"); if (stockUsed > stockInitial) throw new Error("Stok terpakai tidak boleh melebihi stok awal."); const minimumStock = number(body.minimumStock, "Batas minimum"); const stockFinal = stockInitial - stockUsed; return prisma.material.create({ data: { materialName: text(body.materialName, "Nama bahan"), color: text(body.color, "Warna"), stockInitial, stockUsed, stockFinal, unit: text(body.unit, "Satuan"), minimumStock, stockStatus: stockStatus(stockFinal, minimumStock) } }); }
    case "financials": return upsertFinancial("create", undefined, body);
    default: throw new Error("Sumber data tidak ditemukan.");
  }
}

async function createOrder(body: Record<string, unknown>) {
  const productId = text(body.productId, "Produk"); const quantity = number(body.quantity, "Jumlah"); if (!Number.isInteger(quantity) || quantity < 1) throw new Error("Jumlah minimal 1.");
  const paymentStatus = text(body.paymentStatus, "Status pembayaran"); const orderStatus = text(body.orderStatus, "Status pesanan");
  return prisma.$transaction(async (tx) => { const product = await tx.product.findUnique({ where: { id: productId } }); if (!product) throw new Error("Produk tidak ditemukan."); const consumes = orderConsumesStock(paymentStatus, orderStatus); if (consumes && product.stock < quantity) throw new Error("Stok produk tidak mencukupi."); const order = await tx.order.create({ data: { orderDate: date(body.orderDate, "Tanggal pesanan"), customerId: text(body.customerId, "Pelanggan"), productId, quantity, unitPrice: Number(product.price), totalPrice: Number(product.price) * quantity, paymentMethod: text(body.paymentMethod, "Metode pembayaran") as never, paymentStatus: paymentStatus as never, orderStatus: orderStatus as never } }); if (consumes) { const remaining = product.stock - quantity; await tx.product.update({ where: { id: product.id }, data: { stock: remaining, status: productStatus(remaining) } }); } return order; });
}

async function upsertFinancial(mode: "create" | "update", id: string | undefined, body: Record<string, unknown>) {
  const income = number(body.income, "Total pendapatan"); const materialCost = number(body.materialCost, "Biaya bahan"); const packagingCost = number(body.packagingCost, "Biaya packaging"); const operationalCost = number(body.operationalCost, "Biaya operasional"); const data = { date: date(body.date, "Tanggal"), income, materialCost, packagingCost, operationalCost, netProfit: income - materialCost - packagingCost - operationalCost };
  return mode === "create" ? prisma.financialReport.create({ data }) : prisma.financialReport.update({ where: { id }, data });
}

async function update(resource: string, body: Record<string, unknown>) {
  const id = text(body.id, "ID data");
  switch (resource) {
    case "products": { const stock = number(body.stock, "Stok"); return prisma.product.update({ where: { id }, data: { name: text(body.name, "Nama produk"), category: text(body.category, "Kategori"), price: number(body.price, "Harga jual"), stock, status: productStatus(stock) } }); }
    case "customers": { const phone = text(body.phone, "Nomor WhatsApp"); if (!/^0?\d{8,15}$/.test(phone.replace(/[\s-]/g, ""))) throw new Error("Nomor WhatsApp belum valid."); return prisma.customer.update({ where: { id }, data: { name: text(body.name, "Nama pelanggan"), phone, address: text(body.address, "Alamat"), customerType: text(body.customerType, "Jenis pelanggan") as never } }); }
    case "orders": return prisma.order.update({ where: { id }, data: { orderDate: date(body.orderDate, "Tanggal pesanan"), customerId: text(body.customerId, "Pelanggan"), productId: text(body.productId, "Produk"), quantity: number(body.quantity, "Jumlah"), unitPrice: number(body.unitPrice, "Harga satuan"), totalPrice: number(body.totalPrice, "Total harga"), paymentMethod: text(body.paymentMethod, "Metode pembayaran") as never, paymentStatus: text(body.paymentStatus, "Status pembayaran") as never, orderStatus: text(body.orderStatus, "Status pesanan") as never } });
    case "custom-orders": return prisma.customOrder.update({ where: { id }, data: { orderDate: date(body.orderDate, "Tanggal pesanan"), customerId: text(body.customerId, "Pelanggan"), productType: text(body.productType, "Jenis produk"), color: text(body.color, "Warna"), size: text(body.size, "Ukuran"), designNote: text(body.designNote, "Catatan desain"), deadline: date(body.deadline, "Deadline"), estimatedPrice: number(body.estimatedPrice, "Estimasi harga"), progressStatus: text(body.progressStatus, "Status pengerjaan") as never } });
    case "materials": { const stockInitial = number(body.stockInitial, "Stok awal"); const stockUsed = number(body.stockUsed, "Stok terpakai"); if (stockUsed > stockInitial) throw new Error("Stok terpakai tidak boleh melebihi stok awal."); const minimumStock = number(body.minimumStock, "Batas minimum"); const stockFinal = stockInitial - stockUsed; return prisma.material.update({ where: { id }, data: { materialName: text(body.materialName, "Nama bahan"), color: text(body.color, "Warna"), stockInitial, stockUsed, stockFinal, unit: text(body.unit, "Satuan"), minimumStock, stockStatus: stockStatus(stockFinal, minimumStock) } }); }
    case "financials": return upsertFinancial("update", id, body);
    default: throw new Error("Sumber data tidak ditemukan.");
  }
}

async function remove(resource: string, id: string) { const model: Record<string, { delete: (args: { where: { id: string } }) => Promise<unknown> }> = { products: prisma.product, customers: prisma.customer, orders: prisma.order, "custom-orders": prisma.customOrder, materials: prisma.material, financials: prisma.financialReport }; if (!model[resource]) throw new Error("Sumber data tidak ditemukan."); return model[resource].delete({ where: { id } }); }
const errorResponse = (error: unknown) => { if (error instanceof Error && error.message === "UNAUTHORIZED") return NextResponse.json({ error: "Sesi Anda telah berakhir." }, { status: 401 }); if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2003") return NextResponse.json({ error: "Data tidak dapat dihapus karena masih digunakan oleh pesanan." }, { status: 400 }); return NextResponse.json({ error: error instanceof Error ? error.message : "Terjadi kesalahan." }, { status: 400 }); };

export async function GET(_: Request, { params }: { params: Promise<{ resource: string }> }) { try { await authenticated(); return NextResponse.json(await list((await params).resource)); } catch (error) { return errorResponse(error); } }
export async function POST(request: Request, { params }: { params: Promise<{ resource: string }> }) { try { await authenticated(); return NextResponse.json(await create((await params).resource, await request.json()), { status: 201 }); } catch (error) { return errorResponse(error); } }
export async function PUT(request: Request, { params }: { params: Promise<{ resource: string }> }) { try { await authenticated(); return NextResponse.json(await update((await params).resource, await request.json())); } catch (error) { return errorResponse(error); } }
export async function DELETE(request: Request, { params }: { params: Promise<{ resource: string }> }) { try { await authenticated(); const id = new URL(request.url).searchParams.get("id"); if (!id) throw new Error("ID data tidak ditemukan."); return NextResponse.json(await remove((await params).resource, id)); } catch (error) { return errorResponse(error); } }
