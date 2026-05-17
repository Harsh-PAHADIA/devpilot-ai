"use client";

import { Users, FileText, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    try {
      const history = JSON.parse(localStorage.getItem('devpilot_projects') || '[]');
      setProjects(history);
    } catch (e) {}
  }, []);

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute -left-32 -bottom-32 h-64 w-64 animate-blob rounded-full bg-emerald-500/10 blur-[100px]" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-500">
                Workspace
              </p>
              <h1 className="text-3xl font-bold text-white">Projects</h1>
            </div>
          </div>
          <p className="text-slate-400 max-w-2xl">
            Collaborate with your team on AI initiatives. View your previously generated product plans and architectures.
          </p>
        </div>
      </div>

      {projects.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project: any) => (
            <div key={project.id} className="glass-card rounded-2xl p-6 group transition-colors hover:bg-slate-900/60">
              <div className="flex justify-between items-start mb-4">
                <div className="h-10 w-10 rounded-xl bg-slate-900/80 border border-white/5 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-emerald-400" />
                </div>
                <span className="text-xs text-slate-500">
                  {formatDistanceToNow(new Date(project.date), { addSuffix: true })}
                </span>
              </div>
              <h3 className="font-semibold text-white line-clamp-1">{project.idea}</h3>
              <p className="text-sm text-slate-400 mt-2 line-clamp-2">{project.summary}</p>
              
              <button className="mt-6 flex items-center gap-2 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300">
                View Architecture <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-3xl p-16 flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 rounded-full bg-slate-900/50 border border-white/5 flex items-center justify-center mb-4">
            <Users className="h-8 w-8 text-slate-600" />
          </div>
          <h3 className="text-xl font-medium text-white mb-2">No projects found</h3>
          <p className="text-slate-400 mb-6 max-w-md">
            You haven't created any automated workflows or generated product plans yet.
          </p>
          <a href="/dashboard" className="rounded-full bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            Generate New Plan
          </a>
        </div>
      )}
    </div>
  );
}
