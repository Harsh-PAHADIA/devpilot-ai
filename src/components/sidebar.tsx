"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Code2, LayoutDashboard, Sparkles, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Workflows", href: "/dashboard/workflows", icon: Sparkles },
  { label: "Models", href: "/dashboard/models", icon: Code2 },
  { label: "Projects", href: "/dashboard/projects", icon: Users },
  { label: "Activity", href: "/dashboard/activity", icon: Activity },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-full flex-col gap-8 rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_120px_-40px_rgba(15,23,42,0.75)] backdrop-blur-xl lg:w-80">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
            DevPilot AI
          </p>
          <h1 className="text-2xl font-semibold text-white">AI Engineering</h1>
        </div>

        <nav className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                  isActive 
                    ? "bg-slate-900/70 text-white shadow-inner border border-white/5" 
                    : "text-slate-400 hover:bg-slate-900/40 hover:text-slate-200"
                )}
              >
                <Icon className={cn(
                  "h-5 w-5 transition",
                  isActive ? "text-sky-400" : "text-slate-500 group-hover:text-slate-400"
                )} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-3xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm font-semibold text-white">Pipeline health</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            98.2% uptime this week. Everything optimized and ready for scale.
          </p>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around bg-slate-950/90 pb-safe pt-2 border-t border-white/10 backdrop-blur-xl lg:hidden">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 p-3 transition-colors",
                isActive ? "text-sky-400" : "text-slate-500 hover:text-slate-300"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
