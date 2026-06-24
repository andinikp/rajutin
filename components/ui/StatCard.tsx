import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function StatCard({ title, value, icon, hint, tone = "mint" }: { title: string; value: string; icon: ReactNode; hint?: string; tone?: "mint" | "lavender" | "sand" | "rose" }) {
  const tones = { mint: "bg-mint-100 text-mint-700", lavender: "bg-lavender-100 text-lavender-500", sand: "bg-sand text-taupe-700", rose: "bg-rose-100 text-rose-600" };
  return <article className="rounded-3xl border border-taupe-100 bg-white p-5 shadow-card"><div className="flex items-start justify-between gap-3"><div><p className="text-sm font-medium text-taupe-500">{title}</p><p className="mt-2 text-2xl font-bold text-taupe-900">{value}</p>{hint && <p className="mt-2 text-xs text-taupe-500">{hint}</p>}</div><div className={cn("rounded-2xl p-3", tones[tone])}>{icon}</div></div></article>;
}
