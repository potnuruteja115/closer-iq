"use client";

import React, { useState } from "react";
import { AlertCircle, Cpu, Play, Sparkles, Terminal, Wrench } from "lucide-react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

interface TraceItem {
  step: number;
  tool: string;
  args: Record<string, unknown>;
  result: unknown;
  latencyMs: number;
}

interface ScoreData {
  winProbability: number;
  pricingRisk: number;
  technicalRisk: number;
  executiveAlignment: number;
  topBlocker: string;
  nextBestAction: string;
}

const MODELS = [
  { id: "openai/gpt-oss-120b", label: "GPT-OSS 120B (Reasoning + Tools)" },
  { id: "openai/gpt-oss-20b", label: "GPT-OSS 20B (Ultra-Fast Routing)" },
  { id: "llama-3.3-70b-versatile", label: "Llama 3.3 70B Versatile" },
];

export default function AgentStudioPanel({
  account,
  message,
}: {
  account: string;
  message: string;
}) {
  const [model, setModel] = useState(MODELS[0].id);
  const [prompt, setPrompt] = useState(
    `Compare a 20% discount vs waiving the $18,000 onboarding fee on our $145,000 Meridian FinTech 24-month deal, check DataVault Pro's battlecard, and recall Priya & Rajesh's past objections.`
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [answer, setAnswer] = useState<string | null>(null);
  const [trace, setTrace] = useState<TraceItem[]>([]);
  const [latency, setLatency] = useState<number | null>(null);
  const [scores, setScores] = useState<ScoreData | null>(null);

  async function runAgent() {
    setLoading(true);
    setError(null);
    try {
      const [agentRes, scoreRes] = await Promise.all([
        fetch("/api/agent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt, model }),
        }).then((r) => r.json()),
        fetch("/api/score", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ account, message }),
        }).then((r) => r.json()),
      ]);

      if (agentRes.ok) {
        setAnswer(agentRes.answer);
        setTrace(agentRes.trace || []);
        setLatency(agentRes.totalLatencyMs);
      } else {
        setError(agentRes.error || "Agent execution failed.");
      }

      if (scoreRes.ok) {
        setScores(scoreRes.scores);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      <SpotlightCard className="p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Wrench className="w-4 h-4 text-teal-400" />
              Autonomous Multi-Tool Deal Agent
            </h3>
            <p className="text-xs text-slate-400">
              Live Groq Function Calling + Hindsight Recall + Deterministic ARR Math + JSON Scoring
            </p>
          </div>
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[#05070B] border border-white/10 text-xs font-mono text-indigo-300 focus:border-indigo-500 focus:outline-none"
          >
            {MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <textarea
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full rounded-xl bg-[#05070B] border border-white/10 p-3.5 text-xs text-slate-100 focus:border-indigo-500 focus:outline-none"
        />

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-xs text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        <button
          onClick={runAgent}
          disabled={loading}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-teal-400 text-slate-950 font-bold text-xs flex items-center gap-2 disabled:opacity-50"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          {loading ? "Executing Tool Loop..." : "Run Autonomous Agent + JSON Scorer"}
        </button>
      </SpotlightCard>

      {scores && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Win Probability", val: scores.winProbability, color: "from-teal-400 to-emerald-400" },
              { label: "Exec Alignment", val: scores.executiveAlignment, color: "from-indigo-400 to-cyan-400" },
              { label: "Pricing Risk", val: scores.pricingRisk, color: "from-amber-400 to-rose-400" },
              { label: "Technical Risk", val: scores.technicalRisk, color: "from-orange-400 to-rose-500" },
            ].map((g) => (
              <SpotlightCard key={g.label} className="p-4 space-y-2">
                <div className="flex justify-between text-[11px] font-mono text-slate-400">
                  <span>{g.label}</span>
                  <span className="text-white font-bold">{g.val}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${g.color}`}
                    style={{ width: `${g.val}%` }}
                  />
                </div>
              </SpotlightCard>
            ))}
          </div>
          {(scores.topBlocker || scores.nextBestAction) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl glass-card border-rose-500/25">
                <span className="text-[10px] font-mono uppercase text-rose-400 block mb-1">
                  Top Blocker
                </span>
                <span className="text-slate-200">{scores.topBlocker}</span>
              </div>
              <div className="p-3.5 rounded-xl glass-card border-teal-500/25">
                <span className="text-[10px] font-mono uppercase text-teal-400 block mb-1">
                  Next Best Action
                </span>
                <span className="text-slate-200">{scores.nextBestAction}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {trace.length > 0 && (
        <div className="glass-card rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono text-teal-400">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" /> LIVE TOOL EXECUTION TRACE ({trace.length} CALLS)
            </span>
            <span className="text-slate-400">{latency}ms total</span>
          </div>
          <div className="space-y-2">
            {trace.map((t, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-[#05070B] border border-white/10 text-[11px] font-mono space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-indigo-300 font-bold">
                    Step {t.step} → {t.tool}()
                  </span>
                  <span className="text-teal-400">{t.latencyMs}ms</span>
                </div>
                <div className="text-slate-400 truncate">
                  args: {JSON.stringify(t.args)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {answer && (
        <SpotlightCard className="p-5 space-y-2 border-indigo-500/40">
          <div className="flex items-center justify-between text-xs font-semibold text-white">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-teal-300" /> Agent Synthesis
            </span>
            <span className="text-[10px] font-mono text-indigo-300 flex items-center gap-1">
              <Cpu className="w-3 h-3" /> {model}
            </span>
          </div>
          <div className="text-xs leading-relaxed text-slate-200 whitespace-pre-wrap pt-1">
            {answer}
          </div>
        </SpotlightCard>
      )}
    </div>
  );
}
