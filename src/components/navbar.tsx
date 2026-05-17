import { Bell, ChevronDown, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-5 shadow-[0_18px_60px_-40px_rgba(15,23,42,0.8)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 items-center gap-4">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900/95 text-sky-400 shadow-lg shadow-sky-500/10">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-400">Welcome back, Lead Builder</p>
          <h2 className="text-xl font-semibold text-white">Launch your next AI product</h2>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative block min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            placeholder="Search datasets, models..."
            className="w-full rounded-2xl border border-white/10 bg-slate-900/90 px-11 py-3 text-sm text-slate-200 outline-none ring-1 ring-transparent transition focus:ring-sky-400/30"
          />
        </label>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/90 text-slate-200 transition hover:bg-slate-800"
          >
            <Bell className="h-5 w-5" />
          </button>
          <Button className="rounded-full bg-slate-800/90 px-4 text-slate-100 hover:bg-slate-700">
            Team <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
