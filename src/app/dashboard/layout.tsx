import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
        <Navbar />
        <div className="grid flex-1 gap-8 lg:grid-cols-[320px_minmax(0,1fr)] xl:gap-10">
          <Sidebar />
          <main className="flex min-h-[calc(100vh-4rem)] flex-col gap-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
