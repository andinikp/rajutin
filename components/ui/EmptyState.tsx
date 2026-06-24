import { PackageOpen } from "lucide-react";
export function EmptyState({ text = "Belum ada data" }: { text?: string }) { return <div className="flex min-h-44 flex-col items-center justify-center gap-2 text-center text-taupe-500"><PackageOpen className="h-8 w-8 text-taupe-300"/><p className="text-sm">{text}</p></div>; }
