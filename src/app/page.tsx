"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Brain,
  Briefcase,
  CheckCircle2,
  Layers,
  Lock,
  Mic,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Swords,
  TrendingUp,
} from "lucide-react";
import VantaHeroBg from "@/components/VantaHeroBg";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import ShinyText from "@/components/reactbits/ShinyText";
import DecryptedText from "@/components/reactbits/DecryptedText";
import CountUp from "@/components/reactbits/CountUp";
import Magnet from "@/components/reactbits/Magnet";

export default function LandingPage() {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-stagger",
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: "power3.out" }
      );
      gsap.fromTo(
        ".step-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: { trigger: "#how-it-works", start: "top 82%" },
        }
      );
      gsap.fromTo(
        ".cap-card",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: "#modules", start: "top 82%" },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  async function launchDemoWorkspace() {
    await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ demo: true }),
    });
    router.push("/workspace");
  }

  return (
    <div ref={rootRef} className="min-h-screen bg-[#05070B] text-slate-100">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#05070B]/75 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-teal-400 flex items-center justify-center shadow-[0_0_24px_rgba(99,102,241,0.45)]">
              <Briefcase className="w-4 h-4 text-slate-950" />
            </div>
            <div>
              <div className="font-bold tracking-wider text-sm text-white">CLOSER.IQ</div>
              <div className="text-[10px] text-slate-400">Autonomous Deal Intelligence</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300">
            <a href="#overview" className="hover:text-white transition">
              Project Overview
            </a>
            <a href="#how-it-works" className="hover:text-white transition">
              How It Works
            </a>
            <a href="#modules" className="hover:text-white transition">
              Modules
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/5 transition"
            >
              Sign In
            </Link>
            <Magnet strength={0.2}>
              <Link
                href="/signup"
                className="px-4 py-2 rounded-lg text-xs font-bold bg-gradient-to-r from-indigo-500 to-teal-400 hover:from-indigo-400 hover:to-teal-300 text-slate-950 flex items-center gap-1.5 shadow-[0_0_25px_rgba(99,102,241,0.35)] transition"
              >
                Sign Up <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </Magnet>
          </div>
        </div>
      </header>

      {/* Hero Section with Vanta 3D WebGL + React Bits */}
      <section className="relative overflow-hidden border-b border-white/10">
        <VantaHeroBg />
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-xs">
              <Sparkles className="w-3.5 h-3.5 text-teal-300" />
              <ShinyText text="Powered by Vectorize Hindsight Memory & Groq 120B" />
            </div>

            <h1 className="hero-stagger text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
              Turn scattered sales calls into{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-teal-300 bg-clip-text text-transparent">
                <DecryptedText text="deal-closing memory." />
              </span>
            </h1>

            <p className="hero-stagger text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              CLOSER.IQ remembers every prospect objection, competitor quote, stakeholder preference, and winning rebuttal across calls—with live role-play coaching and competitor battlecards built in.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
              <Magnet strength={0.22}>
                <Link
                  href="/signup"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-teal-400 hover:from-indigo-400 hover:to-teal-300 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-[0_0_30px_rgba(99,102,241,0.4)] transition"
                >
                  Create Free Account <ArrowRight className="w-4 h-4" />
                </Link>
              </Magnet>
              <Magnet strength={0.18}>
                <button
                  onClick={launchDemoWorkspace}
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm flex items-center gap-2 backdrop-blur-md transition"
                >
                  <PlayCircle className="w-4 h-4 text-teal-300" />
                  Launch Instant Demo Workspace
                </button>
              </Magnet>
            </div>

            <div className="hero-stagger flex flex-wrap items-center gap-5 pt-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                Salted scrypt password hashing
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                Live Hindsight retain / recall / reflect
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                Buyer Role-Play Simulator &amp; Battlecards
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Project Overview with React Bits CountUp + SpotlightCard */}
      <section id="overview" className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-mono uppercase tracking-widest text-teal-400">
              About the Project
            </div>
            <h2 className="text-3xl font-bold text-white">
              Why stateless sales bots lose enterprise deals
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Account Executives spend hours digging through CRM notes, Slack threads, and call summaries before every high-stakes meeting. Generic AI tools forget what the VP of Engineering hated on Call #1 or the exact onboarding waiver the CFO agreed to on Call #3—resulting in awkward discounts and lost ARR.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <SpotlightCard className="p-5 space-y-1.5" spotlightColor="rgba(20, 184, 166, 0.22)">
              <div className="text-3xl font-extrabold text-teal-300">
                <CountUp to={91} suffix="%" />
              </div>
              <div className="text-xs font-semibold text-white">Call #5 Win Readiness</div>
              <div className="text-[11px] text-slate-400">Up from 32% cold start</div>
            </SpotlightCard>
            <SpotlightCard className="p-5 space-y-1.5" spotlightColor="rgba(99, 102, 241, 0.25)">
              <div className="text-3xl font-extrabold text-indigo-300">
                <CountUp to={443} prefix="$" suffix="K" />
              </div>
              <div className="text-xs font-semibold text-white">Pipeline Protected</div>
              <div className="text-[11px] text-slate-400">Zero ARR discounting</div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-6 py-16 border-t border-white/10">
        <div className="mb-10 space-y-2">
          <div className="text-xs font-mono uppercase tracking-widest text-indigo-400">
            How It Works
          </div>
          <h2 className="text-3xl font-bold text-white">
            From raw prospect email to closed-won brief in three steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: "STEP 01",
              title: "Capture Deal Interactions",
              desc: "Log call outcomes, competitor quotes, pricing guardrails, and stakeholder preferences directly into Hindsight Cloud via retain().",
            },
            {
              step: "STEP 02",
              title: "Recall & Role-Play Before Call #5",
              desc: "Contrast a Stateless LLM against Hindsight-powered intelligence, then practice your rebuttal against a live AI CFO/CTO persona.",
            },
            {
              step: "STEP 03",
              title: "Compound Win/Loss Playbooks",
              desc: "Run reflect() across your entire pipeline to surface winning negotiation tactics and battlecards that protect ARR.",
            },
          ].map((item) => (
            <SpotlightCard key={item.step} className="step-card p-6 space-y-3">
              <span className="text-[11px] font-mono text-teal-400">{item.step}</span>
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Core Capabilities */}
      <section id="modules" className="max-w-7xl mx-auto px-6 py-20 border-t border-white/10">
        <div className="mb-10 space-y-2">
          <div className="text-xs font-mono uppercase tracking-widest text-teal-400">
            Core Capabilities
          </div>
          <h2 className="text-3xl font-bold text-white">
            Everything inside your CLOSER.IQ PRO workspace
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              icon: Brain,
              title: "Memory ON vs. OFF Contrast",
              desc: "Live side-by-side comparison proving how Hindsight turns generic templates into surgical deal briefs, with 1-click Markdown export.",
            },
            {
              icon: Mic,
              title: "Buyer Role-Play Simulator",
              desc: "Practice pitching tough stakeholders (CFO, VP Eng, CTO) grounded in real Hindsight memories with a live 0–100 Rebuttal Score.",
            },
            {
              icon: Swords,
              title: "Competitor Battlecards",
              desc: "Instant counter-plays against DataVault Pro, FleetSync, and In-House builds backed by historical win rates.",
            },
            {
              icon: TrendingUp,
              title: "Call 1 → Call 5 Replay Curve",
              desc: "Interactive deal progression timeline demonstrating how persistent memory compounds win probability.",
            },
            {
              icon: Layers,
              title: "Pipeline Risk Ranking",
              desc: "Ranks active enterprise accounts by ARR exposure and deal health score so you focus where it matters.",
            },
            {
              icon: Lock,
              title: "Full Auth & Permanent Deletion",
              desc: "Sign up, sign in, launch instant demo mode, or permanently delete your account from Settings anytime.",
            },
          ].map((cap) => {
            const Icon = cap.icon;
            return (
              <SpotlightCard key={cap.title} className="cap-card p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-teal-300" />
                </div>
                <h3 className="text-base font-bold text-white">{cap.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{cap.desc}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2 text-slate-300 font-semibold">
            <ShieldCheck className="w-4 h-4 text-teal-400" />
            CLOSER.IQ PRO • Built for Hack With Hyderabad 4.0
          </div>
          <div className="flex items-center gap-5">
            <Link href="/login" className="hover:text-white transition">
              Sign In
            </Link>
            <Link href="/signup" className="hover:text-white transition">
              Create Account
            </Link>
            <button onClick={launchDemoWorkspace} className="hover:text-white transition">
              Live Demo
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
