import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { recallDealContext, retainDealInteraction } from "@/lib/hindsight";
import { COMPETITOR_BATTLECARDS } from "@/lib/seed-data";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const ALLOWED_MODELS = [
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
  "llama-3.3-70b-versatile",
];

const TOOLS: Groq.Chat.Completions.ChatCompletionTool[] = [
  {
    type: "function",
    function: {
      name: "recall_hindsight_memory",
      description:
        "Search Hindsight Cloud for past calls, stakeholder objections, pricing agreements, and pitfalls.",
      parameters: {
        type: "object",
        properties: {
          query: { type: "string", description: "Search query for deal history" },
        },
        required: ["query"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "calculate_deal_economics",
      description:
        "Deterministically compute Annual Recurring Revenue (ARR), Total Contract Value (TCV), and discount impact.",
      parameters: {
        type: "object",
        properties: {
          baseArr: { type: "number", description: "Annual list price in USD" },
          discountPct: { type: "number", description: "Proposed discount percentage (0-50)" },
          termMonths: { type: "number", description: "Contract term in months (e.g., 12 or 24)" },
          waiveOnboardingFee: {
            type: "number",
            description: "One-time onboarding fee waived in USD (default 0)",
          },
        },
        required: ["baseArr", "discountPct", "termMonths"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "lookup_competitor_battlecard",
      description: "Fetch verified competitor weaknesses and winning counter-plays.",
      parameters: {
        type: "object",
        properties: {
          competitor: { type: "string", description: "Competitor name (e.g., DataVault Pro)" },
        },
        required: ["competitor"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "retain_deal_memory",
      description: "Save a newly discovered deal fact or decision into Hindsight Cloud.",
      parameters: {
        type: "object",
        properties: {
          fact: { type: "string", description: "Concise deal fact to retain permanently" },
        },
        required: ["fact"],
      },
    },
  },
];

async function executeTool(name: string, args: Record<string, unknown>) {
  const start = Date.now();

  if (name === "recall_hindsight_memory") {
    const res = await recallDealContext(String(args.query || ""));
    return {
      result: { count: res.memories.length, memories: res.memories.map((m) => m.text) },
      latencyMs: Date.now() - start,
    };
  }

  if (name === "calculate_deal_economics") {
    const baseArr = Number(args.baseArr || 0);
    const discountPct = Number(args.discountPct || 0);
    const termMonths = Number(args.termMonths || 12);
    const waived = Number(args.waiveOnboardingFee || 0);

    const netArr = Math.round(baseArr * (1 - discountPct / 100));
    const tcv = Math.round((netArr * termMonths) / 12);
    const revenueLostVsList = Math.round((baseArr * termMonths) / 12) - tcv;

    return {
      result: {
        baseArr,
        discountPct,
        termMonths,
        netArr,
        tcv,
        waivedOnboardingFee: waived,
        revenueLostVsList,
        recommendation:
          discountPct > 0
            ? `Discounting ${discountPct}% loses $${revenueLostVsList.toLocaleString()} over ${termMonths}m. Waiving $${waived.toLocaleString()} onboarding protects ARR.`
            : `Full ARR protected at $${netArr.toLocaleString()}/yr ($${tcv.toLocaleString()} TCV).`,
      },
      latencyMs: Date.now() - start,
    };
  }

  if (name === "lookup_competitor_battlecard") {
    const target = String(args.competitor || "").toLowerCase();
    const card =
      COMPETITOR_BATTLECARDS.find((c) => c.competitor.toLowerCase().includes(target)) ||
      COMPETITOR_BATTLECARDS[0];
    return { result: card, latencyMs: Date.now() - start };
  }

  if (name === "retain_deal_memory") {
    const res = await retainDealInteraction(String(args.fact || ""));
    return { result: { saved: res.saved, bankId: res.bankId }, latencyMs: Date.now() - start };
  }

  return { result: { error: `Unknown tool: ${name}` }, latencyMs: Date.now() - start };
}

export async function POST(req: Request) {
  try {
    const { prompt, model: requestedModel } = await req.json();
    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json({ error: "prompt is required" }, { status: 400 });
    }

    const model = ALLOWED_MODELS.includes(requestedModel)
      ? requestedModel
      : "openai/gpt-oss-120b";

    const messages: Groq.Chat.Completions.ChatCompletionMessageParam[] = [
      {
        role: "system",
        content:
          "You are CLOSER.IQ Autonomous Agent. Always use your tools (recall_hindsight_memory, calculate_deal_economics, lookup_competitor_battlecard) before answering pricing, competitor, or account strategy questions. Be crisp, executive, and cite exact numbers.",
      },
      { role: "user", content: prompt },
    ];

    const trace: Array<{
      step: number;
      tool: string;
      args: Record<string, unknown>;
      result: unknown;
      latencyMs: number;
    }> = [];

    const totalStart = Date.now();
    let finalAnswer = "";

    for (let step = 1; step <= 4; step++) {
      const completion = await groq.chat.completions.create({
        model,
        temperature: 0.2,
        max_completion_tokens: 900,
        tools: TOOLS,
        tool_choice: "auto",
        messages,
      });

      const msg = completion.choices[0]?.message;
      if (!msg) break;

      messages.push(msg);

      if (!msg.tool_calls || msg.tool_calls.length === 0) {
        finalAnswer = msg.content || "No response generated.";
        break;
      }

      for (const tc of msg.tool_calls) {
        const args = JSON.parse(tc.function.arguments || "{}");
        const exec = await executeTool(tc.function.name, args);

        trace.push({
          step,
          tool: tc.function.name,
          args,
          result: exec.result,
          latencyMs: exec.latencyMs,
        });

        messages.push({
          role: "tool",
          tool_call_id: tc.id,
          content: JSON.stringify(exec.result),
        });
      }
    }

    return NextResponse.json({
      ok: true,
      model,
      answer: finalAnswer,
      trace,
      totalLatencyMs: Date.now() - totalStart,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Agent execution failed" },
      { status: 500 }
    );
  }
}
