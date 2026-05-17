import { Sparkles } from "lucide-react";

export default function WorkflowsPage() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute -left-32 -top-32 h-64 w-64 animate-blob rounded-full bg-purple-500/10 blur-[100px]" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-500">
                Automation
              </p>
              <h1 className="text-3xl font-bold text-white">Workflows</h1>
            </div>
          </div>
          <p className="text-slate-400 max-w-2xl">
            Design, manage, and monitor automated AI pipelines. Connect datasets to models and trigger actions seamlessly.
          </p>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-16 flex flex-col items-center justify-center text-center">
        <div className="h-16 w-16 rounded-full bg-slate-900/50 border border-white/5 flex items-center justify-center mb-4">
          <Sparkles className="h-8 w-8 text-slate-600" />
        </div>
        <h3 className="text-xl font-medium text-white mb-2">No workflows found</h3>
        <p className="text-slate-400 mb-6 max-w-md">
          You haven't created any automated workflows yet. Build your first pipeline to start processing data with AI.
        </p>
        <button className="rounded-full bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
          Create Workflow
        </button>
      </div>
    </div>
  );
}
