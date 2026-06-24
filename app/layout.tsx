import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rajut.in | Sistem Penjualan Handmade Crochet",
  description: "Sistem Informasi Penjualan dan Dashboard BI untuk Bisnis Handmade Crochet"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
