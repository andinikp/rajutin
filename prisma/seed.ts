import { PrismaClient, CustomerType, CustomProgressStatus, OrderStatus, PaymentMethod, PaymentStatus, ProductStatus, StockStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
const date = (monthsBack: number, day: number) => new Date(2026, 5 - monthsBack, day);
const productStatus = (stock: number): ProductStatus => stock <= 0 ? "HABIS" : stock <= 5 ? "STOK_MENIPIS" : "TERSEDIA";
const materialStatus = (finalStock: number, minimum: number): StockStatus => finalStock <= 0 ? "HABIS" : finalStock <= minimum ? "HAMPIR_HABIS" : "AMAN";

async function main() {
  await prisma.order.deleteMany();
  await prisma.customOrder.deleteMany();
  await prisma.product.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.material.deleteMany();
  await prisma.financialReport.deleteMany();
  await prisma.user.deleteMany();

  await prisma.user.create({ data: { name: "Admin Rajut.in", email: "admin@rajutin.com", password: await bcrypt.hash("admin123", 10), role: "ADMIN" } });

  const productsSource = [
    ["Tas Rajut", "Fashion", 185000, 12], ["Boneka Amigurumi", "Hadiah", 125000, 9],
    ["Gantungan Kunci Rajut", "Aksesoris", 25000, 24], ["Buket Rajut", "Hadiah", 155000, 7],
    ["Dompet Rajut", "Fashion", 85000, 4], ["Aksesoris Rambut Rajut", "Aksesoris", 35000, 18],
    ["Topi Rajut", "Fashion", 95000, 5], ["Sarung Botol Rajut", "Dekorasi", 45000, 14],
    ["Keranjang Mini Rajut", "Dekorasi", 70000, 6], ["Custom Karakter Rajut", "Custom", 175000, 3]
  ] as const;
  const products = await Promise.all(productsSource.map(([name, category, price, stock]) => prisma.product.create({ data: { name, category, price, stock, status: productStatus(stock) } })));

  const customersSource = ["Rina", "Sinta", "Della", "Nanda", "Ayu", "Putri", "Citra", "Lala", "Maya", "Intan", "Fira", "Anisa"];
  const customers = await Promise.all(customersSource.map((name, index) => prisma.customer.create({ data: {
    name: `${name} ${["Pratiwi", "Lestari", "Wulandari", "Safitri"][index % 4]}`,
    phone: `0812${String(4819200 + index * 317).slice(-7)}`,
    address: ["Bandung", "Jakarta", "Yogyakarta", "Surabaya", "Semarang", "Bogor"][index % 6],
    customerType: index % 3 === 0 ? CustomerType.REPEAT_ORDER : CustomerType.PELANGGAN_BARU
  } })));

  const paymentMethods: PaymentMethod[] = ["TRANSFER_BANK", "QRIS", "COD", "E_WALLET"];
  const paymentStatuses: PaymentStatus[] = ["SUDAH_DIBAYAR", "SUDAH_DIBAYAR", "SUDAH_DIBAYAR", "MENUNGGU_PEMBAYARAN", "DIBATALKAN"];
  const orderStatuses: OrderStatus[] = ["SELESAI", "DIKIRIM", "DIPROSES", "MENUNGGU_KONFIRMASI", "DIBATALKAN"];
  for (let i = 0; i < 42; i++) {
    const product = products[(i * 3 + i) % products.length];
    const quantity = (i % 3) + 1;
    const unitPrice = Number(product.price);
    await prisma.order.create({ data: {
      orderDate: date(Math.floor(i / 7), (i % 25) + 1), customerId: customers[(i * 5) % customers.length].id, productId: product.id,
      quantity, unitPrice, totalPrice: unitPrice * quantity, paymentMethod: paymentMethods[i % paymentMethods.length],
      paymentStatus: paymentStatuses[i % paymentStatuses.length], orderStatus: orderStatuses[i % orderStatuses.length]
    } });
  }

  const customTypes = ["Tas Rajut", "Boneka Amigurumi", "Buket Rajut", "Dompet Rajut", "Gantungan Kunci Karakter"];
  const colors = ["Pink", "Cream", "Coklat", "Lavender", "Mint", "Putih", "Biru Pastel", "Hijau Sage"];
  const progresses: CustomProgressStatus[] = ["MENUNGGU_PEMBAYARAN", "MENUNGGU_BAHAN", "DIPROSES", "SELESAI_DIBUAT", "DIKIRIM", "SELESAI", "DIBATALKAN"];
  for (let i = 0; i < 12; i++) await prisma.customOrder.create({ data: {
    orderDate: date(Math.floor(i / 3), i + 2), customerId: customers[(i * 2) % customers.length].id, productType: customTypes[i % customTypes.length],
    color: colors[(i * 3) % colors.length], size: ["Kecil", "Sedang", "Besar"][i % 3], designNote: "Menyesuaikan referensi dan permintaan pelanggan.",
    deadline: new Date(2026, 6, 5 + i * 2), progressStatus: progresses[i % progresses.length], estimatedPrice: 85000 + i * 12500
  } });

  const materialSource = [
    ["Benang Katun", "Cream", 30, 12, "gulungan", 8], ["Benang Katun", "Pink", 20, 15, "gulungan", 8],
    ["Benang Polyester", "Mint", 18, 5, "gulungan", 6], ["Benang Polyester", "Lavender", 12, 12, "gulungan", 5],
    ["Ring Gantungan", "Silver", 100, 72, "buah", 25], ["Mata Boneka", "Hitam", 60, 20, "pasang", 15],
    ["Dakron", "Putih", 10, 3, "bungkus", 3], ["Packaging Box", "Coklat", 30, 30, "buah", 10],
    ["Label Produk", "Kraft", 100, 45, "lembar", 20], ["Pita Hias", "Pink", 15, 10, "meter", 5],
    ["Kancing Kayu", "Natural", 50, 14, "buah", 15], ["Plastik Opp", "Transparan", 100, 32, "lembar", 20]
  ] as const;
  await Promise.all(materialSource.map(([materialName, color, stockInitial, stockUsed, unit, minimumStock]) => {
    const stockFinal = stockInitial - stockUsed;
    return prisma.material.create({ data: { materialName, color, stockInitial, stockUsed, stockFinal, unit, minimumStock, stockStatus: materialStatus(stockFinal, minimumStock) } });
  }));

  for (let i = 0; i < 12; i++) {
    const income = 2100000 + i * 185000;
    const materialCost = 620000 + i * 32000;
    const packagingCost = 115000 + i * 8000;
    const operationalCost = 190000 + i * 12000;
    await prisma.financialReport.create({ data: { date: date(11 - i, 5), income, materialCost, packagingCost, operationalCost, netProfit: income - materialCost - packagingCost - operationalCost } });
  }
}

main().then(() => console.log("Data demo Rajut.in berhasil dibuat.")).catch((error) => { console.error(error); process.exit(1); }).finally(() => prisma.$disconnect());
