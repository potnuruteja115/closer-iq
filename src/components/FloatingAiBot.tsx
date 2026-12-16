"use client";

import React, { useState } from "react";
import { Bot, Send, Sparkles, X, Loader2 } from "lucide-react";

interface ChatMsg {
  role: "assistant" | "user";
  text: string;
  meta?: string;
}

const SUGGESTIONS = [
  "What did Rajesh Verma say about pricing?",
  "How do we beat DataVault Pro?",
  "What should we NOT pitch to Priya Nair?",
];

export default function FloatingAiBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      text: "Hi! I am CLOSER.IQ Copilot, connected live to your Hindsight deal memory bank. Ask me about any account, objection, or competitor.",
    },
  ]);

  async function sendQuestion(q: string) {
    const trimmed = q.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to reach Copilot");
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply,
          meta: `${data.memoriesUsed} Hindsight memories • ${data.latencyMs}ms`,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: err instanceof Error ? err.message : "Something went wrong.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <div className="mb-3 w-[340px] sm:w-[380px] rounded-2xl border border-indigo-500/35 bg-[#0A0E17]/95 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.7)] overflow-hidden flex flex-col">
          <div className="px-4 py-3 bg-gradient-to-r from-indigo-600/25 to-teal-500/20 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-indigo-500/25 border border-indigo-400/40 flex items-center justify-center">
                <Bot className="w-4 h-4 text-teal-300" />
              </div>
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  CLOSER.IQ Copilot
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                </div>
                <div className="text-[10px] font-mono text-slate-400">
                  Hindsight Recall + Groq 120B
                </div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition"
              aria-label="Close Copilot"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3.5 space-y-3 max-h-[300px] overflow-y-auto text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3 py-2 leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-indigo-600 text-white"
                      : "bg-[#111827] border border-white/10 text-slate-200"
                  }`}
                >
                  {m.text}
                </div>
                {m.meta && (
                  <span className="text-[10px] font-mono text-teal-400/90 mt-1 px-1">
                    {m.meta}
                  </span>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-slate-400 text-[11px] font-mono">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-400" />
                Querying Hindsight memory...
              </div>
            )}
          </div>

          <div className="px-3 pb-2 flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => sendQuestion(s)}
                className="text-[10px] px-2 py-1 rounded-full bg-white/5 hover:bg-indigo-500/20 border border-white/10 text-slate-300 transition"
              >
                {s}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="p-2.5 border-t border-white/10 flex items-center gap-2 bg-[#070A11]"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about any deal or objection..."
              className="flex-1 bg-transparent text-xs text-white placeholder:text-slate-500 focus:outline-none px-2"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2 rounded-lg bg-gradient-to-r from-indigo-500 to-teal-500 text-slate-950 font-bold disabled:opacity-40 transition"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((p) => !p)}
        className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 hover:from-indigo-500 hover:to-teal-400 text-white font-semibold text-xs shadow-[0_10px_35px_rgba(99,102,241,0.45)] transition-all hover:scale-105"
      >
        <Sparkles className="w-4 h-4 text-white group-hover:rotate-12 transition-transform" />
        <span>{open ? "Hide Copilot" : "Ask Deal AI"}</span>
      </button>
    </div>
  );
}
