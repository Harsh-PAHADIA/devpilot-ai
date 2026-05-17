"use client";

import { BarChart3, Cpu, Layers, Zap } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import RequirementAnalyzer from "./requirement-analyzer";

const throughputData = [
  { time: "00:00", value: 120 },
  { time: "04:00", value: 85 },
  { time: "08:00", value: 150 },
  { time: "12:00", value: 380 },
  { time: "16:00", value: 290 },
  { time: "20:00", value: 190 },
  { time: "24:00", value: 140 },
];

const metrics = [
  {
    title: "Deployment health",
    value: "99.7%",
    description: "Latency averages remain under 120ms across production models.",
    icon: Zap,
  },
  {
    title: "Active pipelines",
    value: "18",
    description: "Automated workflows are scaling across teams and environments.",
    icon: Layers,
  },
  {
    title: "Model throughput",
    value: "142k",
    description: "High throughput for feature extraction and recommendation tasks.",
    icon: Cpu,
  },
  {
    title: "Forecast accuracy",
    value: "93.8%",
    description: "Confidence in production predictions remains strong this quarter.",
    icon: BarChart3,
  },
];

export function DashboardHomepage() {
  return (
    <div className="space-y-8 pb-12">
      <section className="glass-card relative overflow-hidden rounded-3xl p-8 shadow-[0_30px_120px_-40px_rgba(15,23,42,0.75)] animate-fade-in-up">
        <div className="absolute -left-32 -top-32 h-64 w-64 animate-blob rounded-full bg-indigo-500/10 blur-[100px]" />
        <div className="absolute right-0 top-0 h-64 w-64 animate-blob rounded-full bg-sky-500/10 blur-[100px] animation-delay-2000" />
        
        <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-500">
              Dashboard overview
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Build, launch, and scale <br className="hidden sm:block" />
              <span className="gradient-text">AI products with confidence.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              DevPilot AI gives engineering teams a single place to manage models, pipelines,
              datasets, and product analytics from a unified enterprise workspace.
            </p>
          </div>
          <RequirementAnalyzer />
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric, i) => {
          const Icon = metric.icon;
          return (
            <div key={metric.title} className="glass-card rounded-2xl p-6 animate-fade-in-up" style={{ animationDelay: `${(i + 1) * 100}ms` }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-slate-100">{metric.title}</h3>
              </div>
              <p className="text-3xl font-bold text-white mb-2">{metric.value}</p>
              <p className="text-sm text-slate-400">{metric.description}</p>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.35fr_0.85fr]">
        <div className="glass-card rounded-2xl p-6 sm:p-8 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
          <div className="flex justify-between items-center mb-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-500">
                AI pipeline status
              </p>
              <h2 className="text-xl font-semibold text-white mt-1">Operational insights</h2>
            </div>
            <span className="inline-flex rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-400 border border-emerald-500/20">
              Stable
            </span>
          </div>
          
          <div className="h-48 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={throughputData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#e2e8f0' }}
                  itemStyle={{ color: '#38bdf8' }}
                />
                <Area type="monotone" dataKey="value" stroke="#38bdf8" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-6 space-y-4">
            <div className="rounded-2xl bg-slate-900/50 border border-white/5 p-4 flex items-center justify-between">
              <span className="text-sm text-slate-400">Model retraining cadence</span>
              <div className="w-1/2 h-2.5 overflow-hidden rounded-full bg-slate-950">
                <div className="h-full w-9/12 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.5)]" />
              </div>
            </div>
            <div className="rounded-2xl bg-slate-900/50 border border-white/5 p-4 flex items-center justify-between">
              <span className="text-sm text-slate-400">Inference budget utilization</span>
              <div className="w-1/2 h-2.5 overflow-hidden rounded-full bg-slate-950">
                <div className="h-full w-7/12 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 sm:p-8 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-500">
              Quarterly roadmap
            </p>
            <h2 className="text-xl font-semibold text-white mt-1">Focus areas</h2>
          </div>
          <div className="space-y-4 text-sm text-slate-300">
            <div className="rounded-2xl border border-white/5 bg-slate-900/50 p-5 transition-colors hover:bg-slate-900/80">
              <p className="font-semibold text-white">Automated deployment guardrails</p>
              <p className="mt-2 text-slate-400">Reduce manual intervention and keep production safe.</p>
            </div>
            <div className="rounded-2xl border border-white/5 bg-slate-900/50 p-5 transition-colors hover:bg-slate-900/80">
              <p className="font-semibold text-white">Cross-team workflow visibility</p>
              <p className="mt-2 text-slate-400">Align data, product, and engineering with shared metrics.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
