"use client";

import { Code2 } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const usageData = [
  { date: "Mon", calls: 1200, errors: 12 },
  { date: "Tue", calls: 1900, errors: 5 },
  { date: "Wed", calls: 1500, errors: 8 },
  { date: "Thu", calls: 2200, errors: 3 },
  { date: "Fri", calls: 2800, errors: 15 },
  { date: "Sat", calls: 3100, errors: 4 },
  { date: "Sun", calls: 2600, errors: 2 },
];

export default function ModelsPage() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute -right-32 -top-32 h-64 w-64 animate-blob rounded-full bg-sky-500/10 blur-[100px]" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-400">
              <Code2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-500">
                Registry
              </p>
              <h1 className="text-3xl font-bold text-white">Models</h1>
            </div>
          </div>
          <p className="text-slate-400 max-w-2xl">
            Manage your AI models, API keys, and deployment endpoints. Track performance metrics across versions.
          </p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { name: "Gemini 2.5 Flash", vendor: "Google", status: "Active" },
          { name: "Claude 3.5 Sonnet", vendor: "Anthropic", status: "Active" },
          { name: "GPT-4o", vendor: "OpenAI", status: "Inactive" },
        ].map((model) => (
          <div key={model.name} className="glass-card rounded-2xl p-6 transition-transform hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
              <div className="h-10 w-10 rounded-xl bg-slate-900/80 border border-white/5 flex items-center justify-center">
                <Code2 className="h-5 w-5 text-sky-400" />
              </div>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${model.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-800 text-slate-400 border border-slate-700'}`}>
                {model.status}
              </span>
            </div>
            <h3 className="font-semibold text-white">{model.name}</h3>
            <p className="text-sm text-slate-400 mt-1">{model.vendor}</p>
            
            <div className="mt-6 pt-4 border-t border-white/5">
               <div className="flex justify-between text-xs text-slate-500 mb-2">
                 <span>7-day Usage</span>
                 <span className="text-sky-400">{(Math.random() * 10 + 1).toFixed(1)}k calls</span>
               </div>
               <div className="h-16 w-full opacity-70">
                 <ResponsiveContainer width="100%" height="100%">
                   <LineChart data={usageData.map(d => ({...d, calls: d.calls * (Math.random() * 0.5 + 0.5)}))}>
                     <Line type="monotone" dataKey="calls" stroke="#38bdf8" strokeWidth={2} dot={false} />
                   </LineChart>
                 </ResponsiveContainer>
               </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="glass-card rounded-3xl p-8 mt-8">
        <h2 className="text-xl font-semibold text-white mb-6">Aggregate API Usage</h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={usageData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
              <XAxis dataKey="date" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#e2e8f0' }}
                itemStyle={{ color: '#38bdf8' }}
              />
              <Line type="monotone" dataKey="calls" stroke="#38bdf8" strokeWidth={3} dot={{ r: 4, fill: '#0f172a', strokeWidth: 2 }} />
              <Line type="monotone" dataKey="errors" stroke="#f43f5e" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
