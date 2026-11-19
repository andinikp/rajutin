import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { SidebarProvider } from "@/components/layout/SidebarContext";
import { requireSession } from "@/lib/auth";
import AdminMain from "./AdminMain";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireSession();
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-ivory">
        <Sidebar />
        <AdminMain name={user.name}>{children}</AdminMain>
      </div>
    </SidebarProvider>
  );
}
