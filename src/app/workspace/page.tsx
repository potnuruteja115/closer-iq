"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import {
  Activity,
  AlertTriangle,
  Bell,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  Command,
  Copy,
  Cpu,
  Database,
  DollarSign,
  Download,
  History,
  LogOut,
  Mic,
  Play,
  PlusCircle,
  Search,
  Settings,
  ShieldAlert,
  Sparkles,
  Swords,
  Trash2,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import {
  COMPETITOR_BATTLECARDS,
  DEAL_SCENARIOS,
  DealScenario,
  REPLAY_TIMELINE,
} from "@/lib/seed-data";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import CountUp from "@/components/reactbits/CountUp";
import AgentStudioPanel from "@/components/AgentStudioPanel";

interface SessionUser {
  id: string;
  fullName: string;
  email: string;
  company: string;
  role: string;
  isDemo?: boolean;
}

interface RecalledMemory {
  id: string;
  text: string;
}

interface BriefResult {
  recall: {
    memories: RecalledMemory[];
    latencyMs: number;
    bankId: string;
  };
  stateless: {
    model: string;
    content: string;
    latencyMs: number;
  };
  withMemory: {
    model: string;
    content: string;
    latencyMs: number;
  };
}

interface AuditEvent {
  id: string;
  type: "RECALL" | "RETAIN" | "REFLECT" | "SIMULATE";
  title: string;
  detail: string;
  latencyMs: number;
  timestamp: string;
}

const PERSONAS = [
  "Rajesh Verma (CFO, Meridian FinTech — pushing for 20% discount vs DataVault Pro)",
  "Priya Nair (VP Engineering, Meridian FinTech — demands Mumbai AWS residency, hates ROI fluff)",
  "Dr. Ananya Sen (CTO, NovaHealth Cloud — strict HIPAA BAA & zero-retention VPC)",
];

export default function WorkspacePage() {
  const router = useRouter();
  const pageRef = useRef<HTMLDivElement>(null);

  const [user, setUser] = useState<SessionUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  const [topView, setTopView] = useState<"workspace" | "risk" | "settings">("workspace");
  const [activeTab, setActiveTab] = useState<
    "brief" | "agent" | "roleplay" | "battlecards" | "log" | "reflect" | "replay" | "audit"
  >("brief");

  const [dealSearch, setDealSearch] = useState("");
  const [selectedDeal, setSelectedDeal] = useState<DealScenario>(DEAL_SCENARIOS[0]);
  const [messageInput, setMessageInput] = useState(DEAL_SCENARIOS[0].message);

  const [loading, setLoading] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [seedMsg, setSeedMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [brief, setBrief] = useState<BriefResult | null>(null);

  const [memoryCount, setMemoryCount] = useState(5);
  const [briefsGenerated, setBriefsGenerated] = useState(0);
  const [lastRecallMs, setLastRecallMs] = useState<number | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const [replayStep, setReplayStep] = useState(2);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [auditFeed, setAuditFeed] = useState<AuditEvent[]>([]);

  // Role-play simulator state
  const [persona, setPersona] = useState(PERSONAS[0]);
  const [repPitch, setRepPitch] = useState(
    "Rajesh, we can hold our seat pricing and waive the $18,000 onboarding fee on a 24-month commitment with Net-45 billing, plus give Priya's team our Mumbai AWS VPC architecture proof."
  );
  const [simLoading, setSimLoading] = useState(false);
  const [simResult, setSimResult] = useState<{
    content: string;
    memoriesUsed: number;
    latencyMs: number;
  } | null>(null);

  // Retain form
  const [accName, setAccName] = useState("");
  const [stakeholder, setStakeholder] = useState("");
  const [objection, setObjection] = useState("");
  const [winningTactic, setWinningTactic] = useState("");
  const [pitfall, setPitfall] = useState("");
  const [savingCall, setSavingCall] = useState(false);
  const [callSavedMsg, setCallSavedMsg] = useState<string | null>(null);

  // Reflect
  const [reflectQuery, setReflectQuery] = useState(
    "Which objection-handling tactics close enterprise deals without discounting ARR, and what pitfalls should reps avoid?"
  );
  const [reflectLoading, setReflectLoading] = useState(false);
  const [reflectRes, setReflectRes] = useState<{ insight: string; latencyMs: number } | null>(null);

  // Permanent Delete modal
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        if (!data.user) {
          router.replace("/login");
          return;
        }
        setUser(data.user);
      } finally {
        setAuthChecked(true);
      }
    }
    checkSession();
  }, [router]);

  useEffect(() => {
    if (!authChecked || !pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".kpi-card",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: "power2.out" }
      );
    }, pageRef);
    return () => ctx.revert();
  }, [authChecked, topView]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((p) => !p);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setAlertsOpen(false);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  function addAudit(type: AuditEvent["type"], title: string, detail: string, latencyMs: number) {
    setAuditFeed((prev) => [
      {
        id: crypto.randomUUID(),
        type,
        title,
        detail,
        latencyMs,
        timestamp: new Date().toLocaleTimeString(),
      },
      ...prev,
    ]);
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  async function handlePermanentDelete() {
    if (deleteConfirmText !== "DELETE") return;
    setDeleting(true);
    try {
      const res = await fetch("/api/auth/delete", { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete account");
      router.push("/login");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed");
      setDeleting(false);
    }
  }

  async function handleSeed() {
    setSeeding(true);
    setSeedMsg(null);
    setError(null);
    try {
      const res = await fetch("/api/seed", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Seed failed");
      setSeedMsg(`Seeded ${data.seededCount} memories (${data.latencyMs}ms)`);
      setMemoryCount((c) => Math.max(c, data.seededCount));
      addAudit(
        "RETAIN",
        "Seeded Enterprise Deal Bank",
        `Stored ${data.seededCount} multi-call deal memories in Hindsight Cloud.`,
        data.latencyMs
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Seed error");
    } finally {
      setSeeding(false);
    }
  }

  async function handleRunBrief() {
    if (!messageInput.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: messageInput,
          account: selectedDeal.account,
          arr: selectedDeal.arr,
          stakeholder: selectedDeal.stakeholder,
          competitor: selectedDeal.competitor,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Brief failed");
      setBrief(data);
      setBriefsGenerated((c) => c + 1);
      setLastRecallMs(data.recall.latencyMs);
      addAudit(
        "RECALL",
        `Generated Brief: ${selectedDeal.account}`,
        `Recalled ${data.recall.memories.length} memories via ${data.withMemory.model}.`,
        data.recall.latencyMs
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Brief error");
    } finally {
      setLoading(false);
    }
  }

  function handleExportMarkdown() {
    if (!brief) return;
    const md = `# CLOSER.IQ Deal Brief — ${selectedDeal.account} (${selectedDeal.arr})\n\n## Hindsight-Powered Brief\n${brief.withMemory.content}\n\n## Recalled Memories\n${brief.recall.memories
      .map((m, i) => `${i + 1}. ${m.text}`)
      .join("\n")}\n`;
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selectedDeal.account.toLowerCase().replace(/\s+/g, "-")}-brief.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleSimulate() {
    if (!repPitch.trim()) return;
    setSimLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ persona, repPitch }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Simulation failed");
      setSimResult({
        content: data.content,
        memoriesUsed: data.memoriesUsed,
        latencyMs: data.latencyMs,
      });
      addAudit(
        "SIMULATE",
        `Role-Play vs ${persona.split("(")[0].trim()}`,
        `Grounded in ${data.memoriesUsed} Hindsight memories.`,
        data.latencyMs
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Simulation error");
    } finally {
      setSimLoading(false);
    }
  }

  async function handleLogCall(e: React.FormEvent) {
    e.preventDefault();
    setSavingCall(true);
    setCallSavedMsg(null);
    setError(null);
    try {
      const res = await fetch("/api/retain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          account: accName,
          stakeholder,
          objection,
          winningTactic,
          pitfall,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Retain failed");
      setCallSavedMsg(`Saved to Hindsight (${data.latencyMs}ms). Switch to Memory Contrast to test recall!`);
      setMemoryCount((c) => c + 1);
      addAudit("RETAIN", `Logged Call: ${accName}`, objection, data.latencyMs);
      setAccName("");
      setStakeholder("");
      setObjection("");
      setWinningTactic("");
      setPitfall("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save error");
    } finally {
      setSavingCall(false);
    }
  }

  async function handleReflect() {
    setReflectLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/reflect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: reflectQuery }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Reflect failed");
      setReflectRes({ insight: data.insight, latencyMs: data.latencyMs });
      addAudit("REFLECT", "Win/Loss Playbook Synthesis", reflectQuery, data.latencyMs);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Reflect error");
    } finally {
      setReflectLoading(false);
    }
  }

  const filteredDeals = DEAL_SCENARIOS.filter(
    (d) =>
      d.account.toLowerCase().includes(dealSearch.toLowerCase()) ||
      d.stakeholder.toLowerCase().includes(dealSearch.toLowerCase())
  );

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#05070B] flex items-center justify-center text-xs font-mono text-slate-400">
        Verifying secure workspace session...
      </div>
    );
  }

  return (
    <div ref={pageRef} className="min-h-screen bg-[#05070B] text-slate-100 flex flex-col">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080B13]/90 backdrop-blur-xl">
        <div className="max-w-[1400px] mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-teal-400 flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-white">CLOSER.IQ PRO</span>
                <span className="text-[11px] text-slate-400 hidden sm:inline">
                  {user?.company || "Revenue Labs"}
                </span>
              </div>
              <div className="text-[10px] text-slate-500">
                {user?.fullName} • {user?.role}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#0F1420] border border-white/10">
            {[
              { id: "workspace", label: "Workspace" },
              { id: "risk", label: "Risk Overview" },
              { id: "settings", label: "Settings" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setTopView(item.id as typeof topView)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                  topView === item.id
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCmdOpen(true)}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10"
            >
              <Command className="w-3.5 h-3.5 text-teal-400" />
              <kbd className="text-[10px] font-mono text-slate-400">Ctrl K</kbd>
            </button>

            <button
              onClick={handleSeed}
              disabled={seeding}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-indigo-500 to-teal-400 text-slate-950 flex items-center gap-1.5 transition disabled:opacity-50"
            >
              <Database className="w-3.5 h-3.5" />
              {seeding ? "Seeding..." : "Seed Memory"}
            </button>

            <div className="relative">
              <button
                onClick={() => setAlertsOpen((p) => !p)}
                className="relative p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300"
                aria-label="Deal Alerts"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center">
                  3
                </span>
              </button>
              {alertsOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#0C101B] border border-white/15 shadow-2xl p-3 space-y-2 z-50">
                  <div className="text-[10px] font-mono uppercase text-slate-400 px-1">
                    Active Deal Alerts
                  </div>
                  {DEAL_SCENARIOS.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => {
                        setSelectedDeal(d);
                        setMessageInput(d.message);
                        setTopView("workspace");
                        setActiveTab("brief");
                        setAlertsOpen(false);
                      }}
                      className="w-full text-left p-2.5 rounded-xl bg-white/5 hover:bg-indigo-500/15 border border-white/5 transition"
                    >
                      <div className="text-xs font-semibold text-white">
                        {d.account} ({d.arr})
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{d.nextAction}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={handleLogout}
              className="p-2 rounded-lg bg-white/5 hover:bg-rose-500/20 border border-white/10 text-slate-300 hover:text-rose-300 transition"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] w-full mx-auto px-5 py-6 flex-1 space-y-6">
        {seedMsg && (
          <div className="p-3 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> {seedMsg}
          </div>
        )}
        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-300 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> {error}
          </div>
        )}

        {topView === "workspace" && (
          <>
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <SpotlightCard className="kpi-card p-4">
                <div className="text-[11px] font-mono text-slate-400 uppercase">
                  Protected Pipeline
                </div>
                <div className="mt-1.5 flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-white">
                    <CountUp to={443000} prefix="$" />
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-300">
                    3 ACCOUNTS
                  </span>
                </div>
              </SpotlightCard>
              <SpotlightCard className="kpi-card p-4">
                <div className="text-[11px] font-mono text-slate-400 uppercase">
                  Hindsight Memories
                </div>
                <div className="mt-1.5 flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-indigo-300">{memoryCount}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300">
                    MEMORY ON
                  </span>
                </div>
              </SpotlightCard>
              <SpotlightCard className="kpi-card p-4">
                <div className="text-[11px] font-mono text-slate-400 uppercase">
                  Recall Latency
                </div>
                <div className="mt-1.5 flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-white">
                    {lastRecallMs ? `${lastRecallMs}ms` : "Ready"}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300">
                    GROQ 120B
                  </span>
                </div>
              </SpotlightCard>
              <SpotlightCard className="kpi-card p-4">
                <div className="text-[11px] font-mono text-slate-400 uppercase">
                  Briefs Generated
                </div>
                <div className="mt-1.5 flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-white">{briefsGenerated}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
                    SESSION
                  </span>
                </div>
              </SpotlightCard>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <aside className="lg:col-span-3 glass-card rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Deal Directory
                  </h2>
                  <span className="text-[10px] font-mono text-slate-500">
                    {filteredDeals.length} Total
                  </span>
                </div>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={dealSearch}
                    onChange={(e) => setDealSearch(e.target.value)}
                    placeholder="Search account..."
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#05070B] border border-white/10 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-2.5">
                  {filteredDeals.map((deal) => {
                    const isSelected = selectedDeal.id === deal.id;
                    return (
                      <button
                        key={deal.id}
                        onClick={() => {
                          setSelectedDeal(deal);
                          setMessageInput(deal.message);
                        }}
                        className={`w-full text-left p-3.5 rounded-xl border transition ${
                          isSelected
                            ? "bg-indigo-500/15 border-indigo-400/60"
                            : "bg-[#070A12] border-white/5 hover:border-white/15"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-white">{deal.account}</span>
                          <span className="text-[10px] font-mono text-teal-300">{deal.arr}</span>
                        </div>
                        <div className="text-[11px] text-slate-400 truncate mt-0.5">
                          {deal.stakeholder}
                        </div>
                        <div className="flex items-center justify-between mt-2.5">
                          <span
                            className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                              deal.risk === "Critical Risk"
                                ? "bg-rose-500/15 text-rose-300 border border-rose-500/30"
                                : deal.risk === "High Risk"
                                ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                                : "bg-teal-500/15 text-teal-300 border border-teal-500/30"
                            }`}
                          >
                            {deal.risk}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">
                            Score {deal.healthScore}/100
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </aside>

              <div className="lg:col-span-9 space-y-5">
                <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl glass-card">
                  {[
                    { id: "brief", label: "Memory Contrast", icon: Sparkles },
                    { id: "agent", label: "Agent Studio (Tools)", icon: Cpu },
                    { id: "roleplay", label: "Role-Play Sim", icon: Mic },
                    { id: "battlecards", label: "Battlecards", icon: Swords },
                    { id: "log", label: "Log Call", icon: PlusCircle },
                    { id: "reflect", label: "Playbook", icon: BookOpen },
                    { id: "replay", label: "Learning Curve", icon: TrendingUp },
                    { id: "audit", label: `Activity (${auditFeed.length})`, icon: History },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as typeof activeTab)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                          active
                            ? "bg-gradient-to-r from-indigo-600 to-teal-500 text-white shadow-md"
                            : "text-slate-400 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* TAB: MEMORY CONTRAST */}
                {activeTab === "brief" && (
                  <div className="space-y-5">
                    <div className="glass-card rounded-2xl p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 className="text-sm font-bold text-white">
                            {selectedDeal.account} — {selectedDeal.callNumber}
                          </h3>
                          <p className="text-xs text-slate-400">
                            Compare a Hindsight-grounded deal brief against a generic stateless cold baseline.
                          </p>
                        </div>
                        <button
                          onClick={handleRunBrief}
                          disabled={loading}
                          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-teal-400 hover:from-indigo-400 hover:to-teal-300 text-slate-950 font-bold text-xs flex items-center gap-2 transition disabled:opacity-50"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          {loading ? "Analyzing..." : "Generate Side-by-Side Comparison"}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs font-mono">
                        <div className="px-3 py-2 rounded-xl bg-[#05070B] border border-white/10 flex items-center gap-2 text-slate-300">
                          <Users className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                          <span className="truncate">{selectedDeal.stakeholder}</span>
                        </div>
                        <div className="px-3 py-2 rounded-xl bg-[#05070B] border border-white/10 flex items-center gap-2 text-slate-300">
                          <Swords className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                          <span className="truncate">VS: {selectedDeal.competitor}</span>
                        </div>
                        <div className="px-3 py-2 rounded-xl bg-[#05070B] border border-white/10 flex items-center gap-2 text-slate-300">
                          <DollarSign className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                          <span className="truncate">
                            {selectedDeal.arr} • {selectedDeal.stage}
                          </span>
                        </div>
                      </div>

                      <textarea
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        rows={3}
                        className="w-full rounded-xl bg-[#05070B] border border-white/10 p-3.5 text-xs text-slate-100 focus:border-indigo-500 focus:outline-none resize-none"
                      />
                    </div>

                    {brief && (
                      <>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
                          <div className="p-3 rounded-xl glass-card flex items-center justify-between">
                            <span className="text-teal-300 flex items-center gap-1.5">
                              <Activity className="w-3.5 h-3.5" /> hindsight.recall()
                            </span>
                            <span>
                              {brief.recall.memories.length} hits • {brief.recall.latencyMs}ms
                            </span>
                          </div>
                          <div className="p-3 rounded-xl glass-card flex items-center justify-between text-slate-400">
                            <span className="flex items-center gap-1.5">
                              <Cpu className="w-3.5 h-3.5" /> Cold Baseline
                            </span>
                            <span>{brief.stateless.latencyMs}ms</span>
                          </div>
                          <div className="p-3 rounded-xl glass-card flex items-center justify-between text-indigo-300">
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5" /> {brief.withMemory.model}
                            </span>
                            <span>{brief.withMemory.latencyMs}ms</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                          <div className="xl:col-span-5 glass-card rounded-2xl flex flex-col">
                            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                              <span className="text-xs font-semibold text-slate-400">
                                WITHOUT MEMORY (COLD BASELINE)
                              </span>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">
                                NO HISTORY
                              </span>
                            </div>
                            <div className="p-4 text-xs leading-relaxed text-slate-400 whitespace-pre-wrap">
                              {brief.stateless.content}
                            </div>
                          </div>

                          <div className="xl:col-span-7 glass-card border-indigo-500/40 rounded-2xl flex flex-col">
                            <div className="px-4 py-3 border-b border-indigo-500/25 bg-indigo-500/10 flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                                <Sparkles className="w-4 h-4 text-teal-300" />
                                WITH CLOSER.IQ HINDSIGHT MEMORY
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={handleExportMarkdown}
                                  className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-indigo-200 flex items-center gap-1.5"
                                >
                                  <Download className="w-3 h-3" /> Export .md
                                </button>
                                <button
                                  onClick={() => {
                                    navigator.clipboard.writeText(brief.withMemory.content);
                                    setCopiedBrief(true);
                                    setTimeout(() => setCopiedBrief(false), 1800);
                                  }}
                                  className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-teal-300 flex items-center gap-1.5"
                                >
                                  <Copy className="w-3 h-3" />
                                  {copiedBrief ? "Copied!" : "Copy"}
                                </button>
                              </div>
                            </div>
                            <div className="p-4 text-xs leading-relaxed text-slate-100 whitespace-pre-wrap">
                              {brief.withMemory.content}
                            </div>
                            {brief.recall.memories.length > 0 && (
                              <div className="border-t border-white/10 p-4 bg-[#070A12] rounded-b-2xl space-y-2">
                                <div className="text-[10px] font-mono uppercase text-teal-400">
                                  Recalled Hindsight Sources ({brief.recall.memories.length})
                                </div>
                                {brief.recall.memories.map((m, i) => (
                                  <div
                                    key={m.id}
                                    className="text-[11px] text-slate-300 bg-white/5 border border-white/5 rounded-lg p-2.5"
                                  >
                                    <span className="text-indigo-400 font-mono mr-2">#{i + 1}</span>
                                    {m.text}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* TAB: AUTONOMOUS AGENT STUDIO (NEW) */}
                {activeTab === "agent" && (
                  <AgentStudioPanel account={selectedDeal.account} message={messageInput} />
                )}

                {/* TAB: ROLE-PLAY SIMULATOR (NEW) */}
                {activeTab === "roleplay" && (
                  <div className="glass-card rounded-2xl p-6 space-y-4">
                    <div>
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <Mic className="w-4 h-4 text-teal-400" />
                        Live Buyer Role-Play Simulator (Hindsight-Grounded)
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Practice your objection handling against a tough enterprise buyer persona backed by real Hindsight memories.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-medium text-slate-300">Select Buyer Persona</label>
                      <select
                        value={persona}
                        onChange={(e) => setPersona(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070B] border border-white/10 text-xs text-white focus:border-indigo-500 focus:outline-none"
                      >
                        {PERSONAS.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-medium text-slate-300">Your Pitch / Rebuttal</label>
                      <textarea
                        rows={3}
                        value={repPitch}
                        onChange={(e) => setRepPitch(e.target.value)}
                        className="w-full p-3.5 rounded-xl bg-[#05070B] border border-white/10 text-xs text-white focus:border-indigo-500 focus:outline-none"
                      />
                    </div>

                    <button
                      onClick={handleSimulate}
                      disabled={simLoading}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-teal-400 text-slate-950 font-bold text-xs disabled:opacity-50"
                    >
                      {simLoading ? "Simulating Buyer..." : "Test Pitch & Get Rebuttal Score"}
                    </button>

                    {simResult && (
                      <div className="p-5 rounded-xl bg-[#05070B] border border-indigo-500/35 text-xs leading-relaxed text-slate-100 whitespace-pre-wrap">
                        <div className="text-[10px] font-mono text-teal-400 mb-2">
                          ROLE-PLAY EVALUATION • {simResult.memoriesUsed} HINDSIGHT MEMORIES •{" "}
                          {simResult.latencyMs}ms
                        </div>
                        {simResult.content}
                      </div>
                    )}
                  </div>
                )}

                {/* TAB: COMPETITOR BATTLECARDS (NEW) */}
                {activeTab === "battlecards" && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {COMPETITOR_BATTLECARDS.map((card) => (
                      <SpotlightCard key={card.competitor} className="p-5 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-white">{card.competitor}</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-300">
                            {card.winRate} WIN RATE
                          </span>
                        </div>
                        <div className="text-[11px] font-mono text-indigo-300">
                          Seen in: {card.seenIn}
                        </div>
                        <div className="text-xs text-slate-400">
                          <strong className="text-slate-200">Their Hook:</strong> {card.theirHook}
                        </div>
                        <div className="text-xs text-rose-300/90">
                          <strong>Weakness:</strong> {card.theirWeakness}
                        </div>
                        <div className="p-3 rounded-xl bg-[#05070B] border border-white/10 text-xs text-teal-200">
                          <strong>Winning Counter:</strong> {card.winningCounter}
                        </div>
                      </SpotlightCard>
                    ))}
                  </div>
                )}

                {/* TAB: RETAIN */}
                {activeTab === "log" && (
                  <div className="glass-card rounded-2xl p-6 max-w-2xl">
                    <h3 className="text-base font-bold text-white mb-1">
                      Log Call Outcome into Hindsight
                    </h3>
                    <p className="text-xs text-slate-400 mb-5">
                      Persists via <code className="text-teal-400">retain()</code> so future briefs recall this exact objection and winning rebuttal.
                    </p>
                    <form onSubmit={handleLogCall} className="space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          required
                          value={accName}
                          onChange={(e) => setAccName(e.target.value)}
                          placeholder="Account Name (e.g., Meridian FinTech)"
                          className="px-3.5 py-2.5 rounded-xl bg-[#05070B] border border-white/10 text-white focus:border-indigo-500 focus:outline-none"
                        />
                        <input
                          value={stakeholder}
                          onChange={(e) => setStakeholder(e.target.value)}
                          placeholder="Stakeholder (e.g., CFO / VP Eng)"
                          className="px-3.5 py-2.5 rounded-xl bg-[#05070B] border border-white/10 text-white focus:border-indigo-500 focus:outline-none"
                        />
                      </div>
                      <input
                        required
                        value={objection}
                        onChange={(e) => setObjection(e.target.value)}
                        placeholder="Objection / Competitor mentioned"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070B] border border-white/10 text-white focus:border-indigo-500 focus:outline-none"
                      />
                      <textarea
                        required
                        rows={3}
                        value={winningTactic}
                        onChange={(e) => setWinningTactic(e.target.value)}
                        placeholder="Winning tactic / what worked"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070B] border border-white/10 text-white focus:border-indigo-500 focus:outline-none"
                      />
                      <input
                        value={pitfall}
                        onChange={(e) => setPitfall(e.target.value)}
                        placeholder="Pitfall — What NOT to say (Optional)"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070B] border border-white/10 text-white focus:border-indigo-500 focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={savingCall}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-teal-400 text-slate-950 font-bold disabled:opacity-50"
                      >
                        {savingCall ? "Saving..." : "Save to Hindsight Memory"}
                      </button>
                      {callSavedMsg && (
                        <div className="p-3 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-300">
                          {callSavedMsg}
                        </div>
                      )}
                    </form>
                  </div>
                )}

                {/* TAB: REFLECT */}
                {activeTab === "reflect" && (
                  <div className="glass-card rounded-2xl p-6 space-y-4">
                    <div>
                      <h3 className="text-base font-bold text-white">
                        Win/Loss Playbook Synthesis (Hindsight Reflect)
                      </h3>
                      <p className="text-xs text-slate-400">
                        Synthesizes cross-deal patterns across your entire Hindsight memory bank.
                      </p>
                    </div>
                    <textarea
                      rows={3}
                      value={reflectQuery}
                      onChange={(e) => setReflectQuery(e.target.value)}
                      className="w-full p-3.5 rounded-xl bg-[#05070B] border border-white/10 text-xs text-white focus:border-indigo-500 focus:outline-none"
                    />
                    <button
                      onClick={handleReflect}
                      disabled={reflectLoading}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-teal-400 text-slate-950 font-bold text-xs disabled:opacity-50"
                    >
                      {reflectLoading ? "Synthesizing..." : "Run Hindsight Reflect"}
                    </button>
                    {reflectRes && (
                      <div className="p-5 rounded-xl bg-[#05070B] border border-indigo-500/30 text-xs leading-relaxed text-slate-200 whitespace-pre-wrap">
                        <div className="text-[10px] font-mono text-teal-400 mb-2">
                          SYNTHESIZED PLAYBOOK ({reflectRes.latencyMs}ms)
                        </div>
                        {reflectRes.insight}
                      </div>
                    )}
                  </div>
                )}

                {/* TAB: REPLAY */}
                {activeTab === "replay" && (
                  <div className="glass-card rounded-2xl p-6 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-base font-bold text-white">
                          Call 1 → Call 5 Learning Curve — Meridian FinTech
                        </h3>
                        <p className="text-xs text-slate-400">
                          Watch win probability climb as persistent memory compounds.
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {REPLAY_TIMELINE.map((r, idx) => (
                          <button
                            key={r.step}
                            onClick={() => setReplayStep(idx)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border ${
                              replayStep === idx
                                ? "bg-indigo-600 text-white border-indigo-400"
                                : "bg-[#05070B] text-slate-400 border-white/10"
                            }`}
                          >
                            {r.step}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {REPLAY_TIMELINE.map((item, idx) => (
                        <SpotlightCard
                          key={item.step}
                          onClick={() => setReplayStep(idx)}
                          className={`cursor-pointer p-4 space-y-3 ${
                            idx === replayStep
                              ? "border-indigo-400/60"
                              : idx < replayStep
                              ? "border-teal-500/30"
                              : "opacity-55"
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="text-teal-300 font-bold">{item.step}</span>
                            <span className="text-indigo-300">{item.winProbability}% WIN</span>
                          </div>
                          <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-indigo-500 to-teal-400 rounded-full"
                              style={{ width: `${item.winProbability}%` }}
                            />
                          </div>
                          <p className="text-xs text-slate-200 leading-relaxed">{item.summary}</p>
                          <div className="p-2.5 rounded-lg bg-[#05070B] border border-white/10 text-[11px] font-mono text-teal-300">
                            {item.memoryLearned}
                          </div>
                        </SpotlightCard>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB: AUDIT */}
                {activeTab === "audit" && (
                  <div className="glass-card rounded-2xl p-6 space-y-3">
                    <h3 className="text-base font-bold text-white">Live Hindsight Audit Feed</h3>
                    {auditFeed.length === 0 ? (
                      <p className="text-xs text-slate-500">
                        Seed memories, run a brief, or test the Role-Play Simulator to see live events here.
                      </p>
                    ) : (
                      auditFeed.map((ev) => (
                        <div
                          key={ev.id}
                          className="p-3.5 rounded-xl bg-[#05070B] border border-white/10 flex items-center justify-between gap-3"
                        >
                          <div>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 mr-2">
                              {ev.type}
                            </span>
                            <span className="text-xs font-semibold text-white">{ev.title}</span>
                            <p className="text-xs text-slate-400 mt-1">{ev.detail}</p>
                          </div>
                          <div className="text-[11px] font-mono text-right shrink-0">
                            <div className="text-teal-400">{ev.latencyMs}ms</div>
                            <div className="text-slate-500">{ev.timestamp}</div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* RISK OVERVIEW */}
        {topView === "risk" && (
          <section className="space-y-5">
            <div className="glass-card rounded-2xl p-6 space-y-2">
              <div className="text-[11px] font-mono uppercase text-rose-400">
                Pipeline Revenue Risk
              </div>
              <h2 className="text-2xl font-bold text-white">
                Deal Risk Ranking &amp; Competitor Exposure
              </h2>
              <p className="text-xs text-slate-400">
                Accounts ranked by ARR exposure and deal health score.
              </p>
            </div>
            <div className="space-y-3">
              {[...DEAL_SCENARIOS]
                .sort((a, b) => a.healthScore - b.healthScore)
                .map((deal, idx) => (
                  <SpotlightCard
                    key={deal.id}
                    className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-mono text-slate-500">#{idx + 1}</span>
                        <span className="text-base font-bold text-white">{deal.account}</span>
                        <span className="text-xs text-slate-400">• {deal.stakeholder}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-500/30">
                          {deal.risk}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300">
                        <strong>Next Action:</strong> {deal.nextAction}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <div className="text-right font-mono">
                        <div className="text-sm font-bold text-teal-300">{deal.arr}</div>
                        <div className="text-[11px] text-slate-400">
                          Health {deal.healthScore}/100
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedDeal(deal);
                          setMessageInput(deal.message);
                          setTopView("workspace");
                          setActiveTab("brief");
                        }}
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition"
                      >
                        Open in Workspace →
                      </button>
                    </div>
                  </SpotlightCard>
                ))}
            </div>
          </section>
        )}

        {/* SETTINGS & PERMANENTLY DELETE ACCOUNT */}
        {topView === "settings" && (
          <section className="max-w-2xl mx-auto space-y-6">
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-white">
                <Settings className="w-4 h-4 text-teal-400" /> Account &amp; Workspace Profile
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-[#05070B] border border-white/10">
                  <div className="text-slate-500 mb-1">Full Name</div>
                  <div className="text-white font-semibold">{user?.fullName}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#05070B] border border-white/10">
                  <div className="text-slate-500 mb-1">Work Email</div>
                  <div className="text-white font-semibold">{user?.email}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#05070B] border border-white/10">
                  <div className="text-slate-500 mb-1">Company</div>
                  <div className="text-white font-semibold">{user?.company}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#05070B] border border-white/10">
                  <div className="text-slate-500 mb-1">Hindsight Memory Bank</div>
                  <div className="text-teal-300 font-mono">closer-iq-deals</div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white flex items-center gap-2"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out of Session
              </button>
            </div>

            <div className="rounded-2xl border border-rose-500/40 bg-rose-500/5 p-6 space-y-4">
              <div className="flex items-center gap-2 text-rose-300 font-bold text-sm">
                <ShieldAlert className="w-4 h-4" /> Danger Zone — Permanently Delete Account
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Permanently delete your CLOSER.IQ account, remove your credentials from the auth store, and immediately revoke your active session cookie. This action cannot be undone.
              </p>
              <button
                onClick={() => setDeleteModalOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-2 transition"
              >
                <Trash2 className="w-3.5 h-3.5" /> Permanently Delete Account
              </button>
            </div>
          </section>
        )}
      </main>

      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="w-full max-w-md rounded-2xl border border-rose-500/40 bg-[#0B0F17] p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-rose-300 flex items-center gap-2">
                <Trash2 className="w-4 h-4" /> Confirm Permanent Deletion
              </h3>
              <button onClick={() => setDeleteModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Type <strong className="text-white font-mono">DELETE</strong> below to permanently erase your account (<span className="text-rose-300">{user?.email}</span>).
            </p>
            <input
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="Type DELETE to confirm"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070B] border border-white/10 text-xs text-white focus:border-rose-500 focus:outline-none"
            />
            <div className="flex justify-end gap-2.5">
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-white/5 text-xs text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={handlePermanentDelete}
                disabled={deleteConfirmText !== "DELETE" || deleting}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs disabled:opacity-40 transition"
              >
                {deleting ? "Deleting..." : "Permanently Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {cmdOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-24 px-4">
          <div className="w-full max-w-lg rounded-2xl border border-indigo-500/40 bg-[#0B0F17] shadow-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
              <Search className="w-4 h-4 text-teal-400" />
              <input
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Jump to account, role-play, battlecards..."
                className="flex-1 bg-transparent text-xs text-white focus:outline-none"
              />
              <button onClick={() => setCmdOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-2 space-y-1">
              {[
                { label: "Seed Deal Memories into Hindsight", fn: () => handleSeed() },
                { label: "Open Autonomous Agent Studio (Tools)", fn: () => { setTopView("workspace"); setActiveTab("agent"); } },
                { label: "Open Buyer Role-Play Simulator", fn: () => { setTopView("workspace"); setActiveTab("roleplay"); } },
                { label: "Open Competitor Battlecards", fn: () => { setTopView("workspace"); setActiveTab("battlecards"); } },
                { label: "Open Deal Risk Overview", fn: () => setTopView("risk") },
                { label: "Open Account Settings & Delete Account", fn: () => setTopView("settings") },
                ...DEAL_SCENARIOS.map((d) => ({
                  label: `Load ${d.account} (${d.arr})`,
                  fn: () => {
                    setSelectedDeal(d);
                    setMessageInput(d.message);
                    setTopView("workspace");
                    setActiveTab("brief");
                  },
                })),
              ]
                .filter((i) => i.label.toLowerCase().includes(cmdQuery.toLowerCase()))
                .map((cmd, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      cmd.fn();
                      setCmdOpen(false);
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-xs text-slate-200 hover:bg-indigo-500/20 hover:text-white transition"
                  >
                    {cmd.label}
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
