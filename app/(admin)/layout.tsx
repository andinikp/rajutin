import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { requireSession } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) { const user = await requireSession(); return <div className="min-h-screen bg-ivory"><Sidebar/><main className="min-h-screen p-4 pt-5 lg:ml-64 lg:p-8"><Topbar name={user.name}/>{children}</main></div>; }
