"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Lightbulb, Layers, Cpu, Rocket, ListChecks, DollarSign, Activity, Terminal, Download, MessageSquare } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface AnalyzerInput {
  idea: string;
}

interface AnalyzerResult {
  projectSummary: string;
  features: string[];
  techStack: string[];
  architecture: string;
  roadmap: string[];
  monetization: string[];
  aiRecommendations: string[];
}

interface ApiErrorResponse {
  error: string;
  details?: string;
}

function ResultCard({ title, children, icon: Icon, className }: { title: string; children: React.ReactNode; icon?: any, className?: string }) {
  return (
    <div className={cn("glass-card rounded-2xl p-5 flex flex-col h-full animate-fade-in-up", className)}>
      <div className="flex items-center gap-3 mb-4">
        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
          {Icon ? <Icon className="h-5 w-5" /> : null}
        </div>
        <h3 className="font-semibold text-slate-100">{title}</h3>
      </div>
      <div className="text-sm text-slate-300 leading-relaxed flex-1">
        {children}
      </div>
    </div>
  );
}

function SkeletonLoader() {
  return (
    <div className="mt-8 space-y-6 animate-fade-in-up">
      <div className="skeleton-shimmer h-32 w-full rounded-2xl" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="skeleton-shimmer h-48 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

export default function RequirementAnalyzer() {
  const [input, setInput] = useState<AnalyzerInput>({ idea: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalyzerResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const analyze = async () => {
    if (!input.idea.trim()) {
      setError("Please enter a software idea to analyze.");
      return;
    }

    setError(null);
    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idea: input.idea }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorData = data as ApiErrorResponse;
        setError(errorData.error || "AI request failed.");
      } else {
        const generatedResult = data as AnalyzerResult;
        setResult(generatedResult);
        
        // Save to project history
        try {
          const history = JSON.parse(localStorage.getItem('devpilot_projects') || '[]');
          history.unshift({
            id: Date.now().toString(),
            date: new Date().toISOString(),
            idea: input.idea,
            summary: generatedResult.projectSummary,
          });
          localStorage.setItem('devpilot_projects', JSON.stringify(history.slice(0, 10))); // Keep last 10
        } catch (e) {
          console.error("Failed to save project history", e);
        }
      }
    } catch (fetchError) {
      setError("Unable to connect to the analyzer endpoint.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="mt-8 w-full">
      <div className="glass-card rounded-3xl p-1 relative overflow-hidden">
        {/* Animated background blob */}
        <div className="absolute -left-20 -top-20 h-64 w-64 animate-blob rounded-full bg-sky-500/20 blur-[80px]" />
        <div className="absolute -bottom-20 -right-20 h-64 w-64 animate-blob rounded-full bg-indigo-500/20 blur-[80px] animation-delay-2000" />
        
        <div className="relative rounded-[22px] bg-slate-950/50 p-6 sm:p-8 backdrop-blur-xl">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
              <Activity className="h-3.5 w-3.5" />
              <span>AI Architect Copilot</span>
            </div>
            <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl">Design your next big idea</h3>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              Describe your software concept and our AI will generate a complete, structured engineering and business plan in seconds.
            </p>

            <div className="mt-6 relative group">
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 opacity-20 blur transition duration-1000 group-hover:opacity-40" />
              <textarea
                value={input.idea}
                onChange={(e) => setInput({ idea: e.target.value })}
                placeholder="E.g. A developer tool that auto-generates API documentation from codebase analysis..."
                className="relative h-32 w-full resize-none rounded-2xl border border-white/10 bg-slate-900/80 px-5 py-4 text-sm text-slate-100 outline-none transition focus:border-sky-500/50 focus:bg-slate-900"
              />
            </div>

            <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                onClick={analyze}
                disabled={isLoading}
                className="relative overflow-hidden rounded-full bg-slate-100 px-8 py-6 text-sm font-semibold text-slate-900 transition-all hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-900 border-t-transparent" />
                    Analyzing Concept...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Rocket className="h-4 w-4" />
                    Generate Plan
                  </span>
                )}
              </Button>

              {result && (
                <Button
                  onClick={() => {
                    setInput({ idea: "" });
                    setResult(null);
                    setError(null);
                  }}
                  className="rounded-full px-6 py-6 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
                >
                  Clear Results
                </Button>
              )}
            </div>

            {error && (
              <div className="mt-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm font-medium text-rose-200 backdrop-blur-md animate-fade-in-up">
                {error}
              </div>
            )}
          </div>
        </div>
      </div>

      {isLoading && <SkeletonLoader />}

      {result && (
        <div className="mt-8 space-y-6 animate-fade-in-up">
          {/* Hero Section of Result */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-8 opacity-10">
                <Activity className="w-32 h-32" />
             </div>
            <div className="relative z-10 flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg">
                  <Lightbulb className="h-6 w-6" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white">Project Summary</h2>
              </div>
              <Button 
                onClick={() => window.print()}
                className="hidden sm:flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <Download className="h-4 w-4" />
                Export PDF
              </Button>
            </div>
            <p className="relative z-10 text-slate-300 text-base sm:text-lg leading-relaxed max-w-4xl">
              <ReactMarkdown>{result.projectSummary}</ReactMarkdown>
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <ResultCard title="Core Features" icon={ListChecks} className="sm:col-span-2 lg:col-span-1">
              <ul className="space-y-3">
                {result.features?.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sky-500/20 text-[10px] text-sky-400">
                      ✓
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </ResultCard>

            <ResultCard title="Tech Stack" icon={Layers}>
              <div className="flex flex-wrap gap-2">
                {result.techStack?.map((tech, i) => (
                  <span key={i} className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200">
                    {tech}
                  </span>
                ))}
              </div>
            </ResultCard>

            <ResultCard title="Architecture" icon={Cpu} className="sm:col-span-2 lg:col-span-1">
              <div className="prose prose-invert max-w-none text-sm text-slate-300">
                <ReactMarkdown>{result.architecture}</ReactMarkdown>
              </div>
            </ResultCard>

            <ResultCard title="Roadmap" icon={Rocket}>
              <div className="space-y-4 relative before:absolute before:inset-y-0 before:left-2 before:w-[1px] before:bg-white/10">
                {result.roadmap?.map((step, i) => (
                  <div key={i} className="relative pl-6">
                    <span className="absolute left-[3px] top-1.5 h-1.5 w-1.5 rounded-full bg-indigo-400 ring-4 ring-slate-900" />
                    <p>{step}</p>
                  </div>
                ))}
              </div>
            </ResultCard>

            <ResultCard title="Monetization" icon={DollarSign}>
              <ul className="space-y-3">
                {result.monetization?.map((strategy, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-400">❖</span>
                    <span>{strategy}</span>
                  </li>
                ))}
              </ul>
            </ResultCard>

            <ResultCard title="AI Recommendations" icon={Terminal} className="sm:col-span-2 lg:col-span-1">
              <ul className="space-y-3">
                {result.aiRecommendations?.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-purple-400">→</span>
                    <span className="prose prose-invert text-sm text-slate-300">
                      <ReactMarkdown>{rec}</ReactMarkdown>
                    </span>
                  </li>
                ))}
              </ul>
            </ResultCard>
          </div>

          <div className="fixed bottom-6 right-6 z-50 animate-fade-in-up">
            <button className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-500 text-white shadow-[0_0_20px_rgba(56,189,248,0.5)] transition hover:scale-110 hover:bg-sky-400">
              <MessageSquare className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

