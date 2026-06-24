import { cn, labelize } from "@/lib/utils";

const tone = (status: string) => {
  const value = status.toUpperCase();
  if (value.includes("HABIS") || value.includes("DIBATALKAN")) return "bg-rose-50 text-rose-700 ring-rose-200";
  if (value.includes("MENIPIS") || value.includes("MENUNGGU") || value.includes("DIPROSES")) return "bg-amber-50 text-amber-700 ring-amber-200";
  if (value.includes("SELESAI") || value.includes("TERSEDIA") || value.includes("AMAN") || value.includes("DIBAYAR") || value.includes("DIKIRIM")) return "bg-mint-50 text-mint-700 ring-mint-100";
  return "bg-lavender-100 text-lavender-500 ring-lavender-300";
};

export function BadgeStatus({ status }: { status: string }) {
  return <span className={cn("inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset", tone(status))}>{labelize(status)}</span>;
}
