"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Eye,
  EyeOff,
  Lock,
  PlayCircle,
  Sparkles,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const cardRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("demo@closeriq.app");
  const [password, setPassword] = useState("demo1234");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!cardRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 24, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.65, ease: "power3.out" }
      );
    });
    return () => ctx.revert();
  }, []);

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sign in failed");
      router.push("/workspace");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleDemo() {
    setLoading(true);
    await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ demo: true }),
    });
    router.push("/workspace");
  }

  return (
    <div className="min-h-screen bg-[#05070B] bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.16),_#05070B_65%)] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-4xl">
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/"
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
          <div className="flex items-center gap-2 text-xs font-bold text-white">
            <Briefcase className="w-4 h-4 text-teal-400" /> CLOSER.IQ PRO
          </div>
        </div>

        <div
          ref={cardRef}
          className="glass-card rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
        >
          <div className="md:col-span-5 p-8 bg-gradient-to-b from-indigo-600/20 to-[#0B0F17] border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-teal-400 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-slate-950" />
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-teal-400">
                CLOSER.IQ ACCOUNT
              </div>
              <h1 className="text-2xl font-bold text-white leading-tight">
                Sign in to your Deal Intelligence workspace
              </h1>
              <p className="text-xs text-slate-400 leading-relaxed">
                Recall every prospect objection, pricing guardrail, and winning follow-up across your entire pipeline.
              </p>
              <ul className="space-y-2.5 pt-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  Side-by-side Memory ON vs. OFF briefs
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  Live Buyer Role-Play Simulator
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  Competitor Battlecards &amp; Replay Curve
                </li>
              </ul>
            </div>

            <div className="inline-flex items-center gap-2 text-[11px] text-slate-300 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5">
              <Lock className="w-3.5 h-3.5 text-teal-400" />
              Protected with salted scrypt password hashing
            </div>
          </div>

          <div className="md:col-span-7 p-8 flex flex-col justify-center">
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#05070B] border border-white/10 text-sm text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 pr-11 rounded-xl bg-[#05070B] border border-white/10 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((p) => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-xs text-rose-300">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-teal-400 hover:from-indigo-400 hover:to-teal-300 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition disabled:opacity-50"
              >
                {loading ? "Signing in..." : "Sign In"} <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleDemo}
                disabled={loading}
                className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 font-semibold text-xs flex items-center justify-center gap-2 transition"
              >
                <PlayCircle className="w-4 h-4 text-teal-400" />
                Launch Instant Demo Workspace
              </button>

              <p className="text-center text-xs text-slate-400 pt-2">
                New to CLOSER.IQ?{" "}
                <Link href="/signup" className="text-teal-400 hover:text-teal-300 font-semibold">
                  Create a new account
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
