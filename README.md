# Rajut.in

Sistem Informasi Penjualan dan Dashboard Business Intelligence untuk bisnis handmade crochet. Antarmuka menggunakan Bahasa Indonesia dan dibuat untuk demo akademik: hangat, rapi, responsif, dan mudah dipresentasikan.

## Fitur utama

- Login admin dengan sesi cookie aman.
- Dashboard BI: kartu ringkasan, produk terlaris, tren pendapatan, status pesanan custom, warna favorit, stok kritis, dan pesanan terbaru.
- CRUD Produk, Pelanggan, Pesanan, Pesanan Custom, Stok Bahan, dan Keuangan.
- Perhitungan otomatis total pesanan, stok akhir bahan, status stok, dan laba bersih.
- Laporan dengan tab dan filter tanggal, status, produk, serta pencarian.
- Insight bisnis berbasis aturan data (produk, warna, stok, dan pelanggan repeat order).
- Prisma + Neon PostgreSQL, siap dideploy ke Vercel.

## 1. Menjalankan project

Pastikan Node.js 20 atau lebih baru sudah terpasang.

```bash
npm install
copy .env.example .env
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

Buka `http://localhost:3000`. Akun demo:

- Email: `admin@rajutin.com`
- Kata sandi: `admin123`

> Windows PowerShell juga dapat memakai `Copy-Item .env.example .env` untuk membuat file `.env`.

## 2. Membuat database Neon

1. Buka [neon.tech](https://neon.tech) lalu buat akun atau masuk.
2. Pilih **New Project**, beri nama misalnya `rajutin-db`, lalu pilih region terdekat.
3. Setelah proyek jadi, buka bagian **Connect** dan salin connection string PostgreSQL yang tersedia.
4. Pastikan connection string memakai SSL (umumnya Neon sudah menyertakan `sslmode=require`).
5. Tempel connection string tersebut pada `DATABASE_URL` di file `.env`.

Contoh:

```env
DATABASE_URL="postgresql://nama_user:password@ep-contoh.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"
NEXTAUTH_SECRET="isi-dengan-teks-rahasia-panjang-unik"
NEXTAUTH_URL="http://localhost:3000"
```

`NEXTAUTH_SECRET` tetap dipakai sebagai kunci penandatanganan sesi meskipun project ini tidak menggunakan NextAuth. Buat nilai acak dan jangan gunakan contoh di atas untuk production.

## 3. Migrasi dan data demo

Setelah `DATABASE_URL` terisi, jalankan:

```bash
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
```

Seed menambahkan 1 admin, 10 produk, 12 pelanggan, 42 pesanan, 12 pesanan custom, 12 bahan, dan 12 catatan keuangan. Jika seed dijalankan lagi, data demo lama akan dibersihkan lalu dibuat ulang.

## 4. Deploy ke Vercel

1. Buat repository GitHub lalu push project ini.
2. Masuk ke [Vercel](https://vercel.com), pilih **Add New → Project**, kemudian impor repository tersebut.
3. Pada **Environment Variables**, tambahkan `DATABASE_URL`, `NEXTAUTH_SECRET`, dan `NEXTAUTH_URL`.
4. Isi `NEXTAUTH_URL` dengan URL deployment, misalnya `https://rajutin.vercel.app`.
5. Jalankan deployment. Vercel akan menjalankan `npm run build`.
6. Jalankan migrasi dari komputer lokal dengan `DATABASE_URL` production, atau melalui pipeline deployment yang Anda siapkan, lalu jalankan seed hanya jika database production memang ingin berisi data demo.
7. Uji login, tambah produk, dan dashboard pada URL hasil deployment.

## 5. Alur menjelaskan saat presentasi

1. Mulai dari **Login** dan jelaskan bahwa aplikasi hanya dipakai admin/pemilik, sementara pelanggan tetap memesan lewat WhatsApp, Instagram, atau marketplace.
2. Tunjukkan **Dashboard** sebagai ringkasan: pendapatan, laba, pesanan, pelanggan, stok bahan, lalu grafik pola bisnis.
3. Buka **Produk** dan **Pesanan** untuk menunjukkan input transaksi. Saat produk dan jumlah dipilih, harga satuan serta total dihitung otomatis; sistem mencegah stok negatif saat pesanan diproses/dibayar.
4. Buka **Pesanan Custom** untuk menunjukkan catatan desain, warna, deadline, dan progres pengerjaan.
5. Buka **Stok Bahan** untuk menunjukkan rumus `stok akhir = stok awal - stok terpakai` dan status aman/hampir habis/habis.
6. Buka **Keuangan** untuk memperlihatkan rumus `laba bersih = pendapatan - biaya bahan - biaya packaging - biaya operasional`.
7. Akhiri dengan **Laporan** dan **Insight Bisnis**. Terangkan bahwa insight adalah sistem berbasis aturan: data penjualan menentukan produk populer, warna dominan, stok yang perlu restok, dan rekomendasi promo.

## Struktur penting

```text
app/                 Halaman dan API Next.js App Router
components/          Komponen layout, UI, grafik, dan laporan
lib/                 Prisma, autentikasi, dan utilitas
prisma/schema.prisma Skema PostgreSQL Neon
prisma/seed.ts       Data demo presentasi
```
