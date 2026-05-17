import { Activity } from "lucide-react";

export default function ActivityPage() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute right-0 top-0 h-64 w-64 animate-blob rounded-full bg-amber-500/10 blur-[100px]" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-500">
                Monitoring
              </p>
              <h1 className="text-3xl font-bold text-white">Activity</h1>
            </div>
          </div>
          <p className="text-slate-400 max-w-2xl">
            Real-time audit logs, deployment events, and system notifications across all your AI operations.
          </p>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-6">
        <h2 className="text-lg font-semibold text-white mb-6">Recent Events</h2>
        <div className="space-y-6 relative before:absolute before:inset-y-0 before:left-3 before:w-[1px] before:bg-white/10">
          {[
            { title: "Gemini 2.5 Flash model deployment completed", time: "10 mins ago", type: "success", user: "system" },
            { title: "Team workspace 'Alpha' created", time: "2 hours ago", type: "info", user: "alex@devpilot.ai" },
            { title: "API rate limits approaching 90%", time: "5 hours ago", type: "warning", user: "system" },
            { title: "New API key generated for production", time: "1 day ago", type: "success", user: "sarah@devpilot.ai" },
            { title: "Failed login attempt from unknown IP", time: "2 days ago", type: "error", user: "unknown" },
            { title: "Dashboard UI v2.4.1 deployed", time: "2 days ago", type: "info", user: "system" },
            { title: "Billing cycle updated", time: "3 days ago", type: "info", user: "billing" },
          ].map((event, i) => (
            <div key={i} className="relative pl-10 group">
              <span className={`absolute left-[9px] top-1.5 h-1.5 w-1.5 rounded-full ring-4 ring-slate-900 transition-transform group-hover:scale-150 ${
                event.type === 'success' ? 'bg-emerald-400' :
                event.type === 'warning' ? 'bg-amber-400' : 
                event.type === 'error' ? 'bg-rose-400' : 'bg-sky-400'
              }`} />
              <div className="glass-card rounded-xl p-4 transition-colors hover:bg-slate-900/60">
                <p className="font-medium text-slate-200">{event.title}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                  <span>{event.time}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                  <span>{event.user}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
