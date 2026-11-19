"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3, Box, ChevronLeft, ChevronRight, ClipboardList,
  Crown, Gem, LayoutDashboard, LogOut, Menu, Package,
  ReceiptText, ScrollText, Users, X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSidebar } from "./SidebarContext";

const menu = [
  { href: "/dashboard",      label: "Dashboard",      icon: LayoutDashboard },
  { href: "/produk",         label: "Produk",         icon: Package },
  { href: "/pelanggan",      label: "Pelanggan",      icon: Users },
  { href: "/pesanan",        label: "Pesanan",        icon: ClipboardList },
  { href: "/pesanan-custom", label: "Pesanan Custom", icon: Gem },
  { href: "/stok-bahan",     label: "Stok Bahan",     icon: Box },
  { href: "/keuangan",       label: "Keuangan",       icon: ReceiptText },
  { href: "/laporan",        label: "Laporan",        icon: ScrollText },
  { href: "/insight-bisnis", label: "Insight Bisnis", icon: BarChart3 },
];

/* ─────────────────────────────────────────────────────────────
   DESKTOP SIDEBAR

   Struktur penting:
   • <aside>  → fixed, NO overflow-hidden, width-transition
       ├─ <div>   → inner, overflow-hidden (klip label)
       └─ <button>→ toggle, absolute -right-3 (di luar inner clip)
─────────────────────────────────────────────────────────── */
function DesktopSidebar() {
  const { open, toggle } = useSidebar();
  const pathname = usePathname();

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  };

  return (
    /* aside: TIDAK ada overflow-hidden supaya toggle button bisa keluar */
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-30 hidden lg:block",
        "border-r border-taupe-100",
        "transition-[width] duration-300 ease-in-out",
        /* w-64 = 16rem = 256px | w-16 = 4rem = 64px (match lg:ml-16 di main) */
        open ? "w-64" : "w-16"
      )}
    >
      {/* Toggle pill — absolute pada aside, -right-3 agar setengah keluar */}
      <button
        onClick={toggle}
        aria-label={open ? "Tutup sidebar" : "Buka sidebar"}
        className={cn(
          "absolute top-7 -right-3 z-20",
          "h-6 w-6 flex items-center justify-center rounded-full",
          "bg-white border border-taupe-100 shadow-card",
          "text-taupe-400 hover:text-taupe-700 hover:bg-taupe-50",
          "transition-colors duration-150"
        )}
      >
        {open
          ? <ChevronLeft className="h-3 w-3" />
          : <ChevronRight className="h-3 w-3" />}
      </button>

      {/* Inner wrapper — overflow-hidden mengklip label & konten */}
      <div className="flex h-full w-full flex-col overflow-hidden bg-sand">

        {/* Logo */}
        <div className="flex shrink-0 items-center gap-3 px-4 py-5">
          <Link href="/dashboard" className="flex min-w-0 items-center gap-3">
            <span className="shrink-0 grid h-10 w-10 place-items-center rounded-2xl bg-mint-500 text-white shadow-card">
              <Crown className="h-5 w-5" />
            </span>
            <span
              className={cn(
                "overflow-hidden whitespace-nowrap transition-all duration-150 ease-in-out",
                open ? "opacity-100 max-w-[180px]" : "opacity-0 max-w-0 pointer-events-none"
              )}
            >
              <strong className="block text-lg leading-none text-taupe-900">Rajut.in</strong>
              <small className="text-xs text-taupe-500">Bisnis Kerajinan</small>
            </span>
          </Link>
        </div>

        <div className="mx-4 shrink-0 border-t border-taupe-100" />

        {/* Nav — layout IDENTIK open & closed, tidak ada class kondisional */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-3 space-y-0.5">
          {menu.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                title={!open ? label : undefined}
                className={cn(
                  /* Padding & gap TIDAK BERUBAH → posisi icon selalu sama */
                  "relative flex items-center gap-3 px-3 py-2.5 w-full rounded-xl",
                  "text-sm font-semibold transition-colors duration-150",
                  /* open: full-width bg */
                  open && isActive  && "bg-white text-mint-700 shadow-card",
                  open && !isActive && "text-taupe-700 hover:bg-white/60",
                  /* closed: warna dari icon wrapper */
                  !open && isActive  && "text-white",
                  !open && !isActive && "text-taupe-600 hover:bg-white/40"
                )}
              >
                {/* Active card — absolute, TIDAK pengaruhi tinggi/posisi */}
                {!open && isActive && (
                  <span
                    aria-hidden
                    className="absolute -inset-1 rounded-xl bg-mint-500 shadow-card"
                  />
                )}

                {/* Icon — ukuran SELALU h-5 w-5, tidak berubah */}
                <Icon className="relative z-10 h-5 w-5 shrink-0" />

                {/* Label — fade via opacity+max-w, layout tidak bergeser */}
                <span
                  className={cn(
                    "relative z-10 whitespace-nowrap overflow-hidden",
                    "transition-all duration-150 ease-in-out",
                    open ? "opacity-100 max-w-[160px]" : "opacity-0 max-w-0"
                  )}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="shrink-0 px-3 py-3">
          <div
            className={cn(
              "overflow-hidden transition-all duration-150 ease-in-out",
              open ? "max-h-20 opacity-100 mb-2" : "max-h-0 opacity-0"
            )}
          >
            <div className="rounded-2xl bg-white/65 px-3 py-2.5">
              <p className="text-xs text-taupe-500 leading-relaxed">
                Kelola bisnis rajutmu dengan lebih terarah.
              </p>
            </div>
          </div>

          <button
            onClick={logout}
            title={!open ? "Keluar" : undefined}
            className={cn(
              "relative flex w-full items-center gap-3 px-3 py-2.5 rounded-xl",
              "text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors duration-150"
            )}
          >
            <LogOut className="h-5 w-5 shrink-0" />
            <span
              className={cn(
                "whitespace-nowrap overflow-hidden transition-all duration-150 ease-in-out",
                open ? "opacity-100 max-w-[160px]" : "opacity-0 max-w-0"
              )}
            >
              Keluar
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}

/* ─────────────────────────────────────────────────────────────
   MOBILE DRAWER
─────────────────────────────────────────────────────────── */
function MobileSidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  };

  return (
    <>
      <button
        className="fixed left-4 top-4 z-20 rounded-xl bg-white p-2.5 text-taupe-700 shadow-card lg:hidden hover:bg-taupe-50 transition-colors"
        onClick={() => setOpen(true)}
        aria-label="Buka navigasi"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-taupe-900/40 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setOpen(false)}
        />

        <aside
          className={cn(
            "absolute inset-y-0 left-0 w-72 flex flex-col bg-sand shadow-soft overflow-hidden",
            "transition-transform duration-300 ease-in-out",
            open ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <button
            onClick={() => setOpen(false)}
            aria-label="Tutup navigasi"
            className="absolute right-3 top-[22px] z-10 h-8 w-8 flex items-center justify-center rounded-xl bg-white border border-taupe-100 shadow-card text-taupe-400 hover:text-taupe-700 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex shrink-0 items-center gap-3 px-4 py-5 pr-14">
            <Link href="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-3">
              <span className="shrink-0 grid h-10 w-10 place-items-center rounded-2xl bg-mint-500 text-white shadow-card">
                <Crown className="h-5 w-5" />
              </span>
              <div>
                <strong className="block text-lg leading-none text-taupe-900">Rajut.in</strong>
                <small className="text-xs text-taupe-500">Bisnis Kerajinan</small>
              </div>
            </Link>
          </div>

          <div className="mx-4 shrink-0 border-t border-taupe-100" />

          <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
            {menu.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl",
                    "text-sm font-semibold transition-colors duration-150",
                    isActive ? "bg-white text-mint-700 shadow-card" : "text-taupe-700 hover:bg-white/60"
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="shrink-0 px-3 py-3">
            <div className="rounded-2xl bg-white/65 px-3 py-2.5 mb-2">
              <p className="text-xs text-taupe-500">Kelola bisnis rajutmu dengan lebih terarah.</p>
            </div>
            <button
              onClick={logout}
              className="flex w-full items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <LogOut className="h-5 w-5" />
              Keluar
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}

export function Sidebar() {
  return (
    <>
      <DesktopSidebar />
      <MobileSidebar />
    </>
  );
}
