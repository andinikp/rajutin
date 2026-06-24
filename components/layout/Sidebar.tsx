"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Box, ClipboardList, Crown, Gem, LayoutDashboard, LogOut, Menu, Package, ReceiptText, ScrollText, Users, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const menu = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard }, { href: "/produk", label: "Produk", icon: Package },
  { href: "/pelanggan", label: "Pelanggan", icon: Users }, { href: "/pesanan", label: "Pesanan", icon: ClipboardList },
  { href: "/pesanan-custom", label: "Pesanan Custom", icon: Gem }, { href: "/stok-bahan", label: "Stok Bahan", icon: Box },
  { href: "/keuangan", label: "Keuangan", icon: ReceiptText }, { href: "/laporan", label: "Laporan", icon: ScrollText },
  { href: "/insight-bisnis", label: "Insight Bisnis", icon: BarChart3 }
];

function Nav({ close }: { close?: () => void }) {
  const pathname = usePathname();
  const logout = async () => { await fetch("/api/auth/logout", { method: "POST" }); window.location.href = "/login"; };
  return <nav className="flex h-full flex-col bg-sand px-4 py-5"><Link href="/dashboard" onClick={close} className="mb-8 flex items-center gap-3 px-2"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-mint-500 text-white shadow-card"><Crown className="h-5 w-5"/></span><span><strong className="block text-lg leading-none text-taupe-900">Rajut.in</strong><small className="text-xs text-taupe-500">Bisnis Kerajinan</small></span></Link><div className="space-y-1">{menu.map(({ href, label, icon: Icon }) => <Link key={href} href={href} onClick={close} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition", pathname === href ? "bg-white text-mint-700 shadow-card" : "text-taupe-700 hover:bg-white/60")}><Icon className="h-4.5 w-4.5"/>{label}</Link>)}</div><div className="mt-auto rounded-2xl bg-white/65 p-3"><p className="text-xs text-taupe-500">Kelola bisnis rajutmu dengan lebih terarah.</p><button onClick={logout} className="mt-3 flex w-full items-center gap-2 rounded-xl px-2 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"><LogOut className="h-4 w-4"/>Keluar</button></div></nav>;
}

export function Sidebar() { const [open, setOpen] = useState(false); return <><aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-taupe-100 lg:block"><Nav /></aside><button className="fixed left-4 top-4 z-20 rounded-xl bg-white p-2.5 text-taupe-700 shadow-card lg:hidden" onClick={() => setOpen(true)} aria-label="Buka navigasi"><Menu className="h-5 w-5"/></button>{open && <div className="fixed inset-0 z-50 lg:hidden"><button className="absolute inset-0 bg-taupe-900/30" aria-label="Tutup navigasi" onClick={() => setOpen(false)}/><aside className="relative h-full w-72 shadow-soft"><button className="absolute right-3 top-3 z-10 rounded-lg p-2 text-taupe-500" onClick={() => setOpen(false)} aria-label="Tutup navigasi"><X className="h-5 w-5"/></button><Nav close={() => setOpen(false)}/></aside></div>}</>; }
