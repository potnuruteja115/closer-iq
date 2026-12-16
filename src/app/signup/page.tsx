"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, Briefcase, Lock } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const cardRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("Enterprise Account Executive");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!cardRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" }
      );
    });
    return () => ctx.revert();
  }, []);

  function handleNextStep(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setStep(2);
  }

  async function handleCreateAccount(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password, company, role }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sign up failed");
      router.push("/workspace");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign up failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#05070B] bg-[radial-gradient(ellipse_at_top,_rgba(20,184,166,0.14),_#05070B_65%)] flex flex-col items-center justify-center px-4 py-12">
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
          <div className="md:col-span-5 p-8 bg-gradient-to-b from-teal-500/15 to-[#0B0F17] border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between gap-8">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-teal-400 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-slate-950" />
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-teal-400">
                STEP {step} OF 2
              </div>
              <h1 className="text-2xl font-bold text-white">
                {step === 1 ? "Create your account" : "Configure your workspace"}
              </h1>
              <p className="text-xs text-slate-400 leading-relaxed">
                {step === 1
                  ? "Start with your credentials to access your private Hindsight Deal Intelligence workspace."
                  : "Tell CLOSER.IQ about your sales team so briefs match your persona."}
              </p>
            </div>

            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-[11px] text-slate-300 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5">
                <Lock className="w-3.5 h-3.5 text-teal-400" />
                Passwords are salted &amp; hashed with scrypt
              </div>
              <p className="text-xs text-slate-400">
                Already registered?{" "}
                <Link href="/login" className="text-teal-400 hover:text-teal-300 font-semibold">
                  Sign in
                </Link>
              </p>
            </div>
          </div>

          <div className="md:col-span-7 p-8">
            {step === 1 ? (
              <form onSubmit={handleNextStep} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Full Name</label>
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Potnuru Teja"
                    className="w-full px-4 py-3 rounded-xl bg-[#05070B] border border-white/10 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Work Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="teja@company.io"
                    className="w-full px-4 py-3 rounded-xl bg-[#05070B] border border-white/10 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Password (min 6 characters)
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#05070B] border border-white/10 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    required
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#05070B] border border-white/10 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                {error && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-xs text-rose-300">
                    {error}
                  </div>
                )}
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-teal-400 hover:from-indigo-400 hover:to-teal-300 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition"
                >
                  Continue to Workspace Setup <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleCreateAccount} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Company / Studio Name
                  </label>
                  <input
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g., Teja Digital Labs"
                    className="w-full px-4 py-3 rounded-xl bg-[#05070B] border border-white/10 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Your Role</label>
                  <input
                    required
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#05070B] border border-white/10 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                {error && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-xs text-rose-300">
                    {error}
                  </div>
                )}
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-teal-400 hover:from-indigo-400 hover:to-teal-300 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition disabled:opacity-50"
                  >
                    {loading ? "Creating Workspace..." : "Create Account & Enter"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
