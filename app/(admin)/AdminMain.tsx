"use client";
import { Topbar } from "@/components/layout/Topbar";
import { useSidebar } from "@/components/layout/SidebarContext";
import { cn } from "@/lib/utils";

export default function AdminMain({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) {
  const { open } = useSidebar();

  return (
    <main
      className={cn(
        "min-h-screen p-4 pt-5 lg:p-8",
        "transition-[margin-left] duration-300 ease-in-out",
        /*
         * open  → sidebar w-64  (16rem = 256px) → main lg:ml-64
         * closed → sidebar w-16 ( 4rem =  64px) → main lg:ml-16
         * Keduanya class standar Tailwind, dijamin di-generate.
         */
        open ? "lg:ml-64" : "lg:ml-16"
      )}
    >
      <Topbar name={name} />
      {children}
    </main>
  );
}
