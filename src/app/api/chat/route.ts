import { NextResponse } from "next/server";
import { recallDealContext } from "@/lib/hindsight";
import { runCopilotChatLLM } from "@/lib/groq";

export async function POST(req: Request) {
  try {
    const { question } = await req.json();
    if (!question || typeof question !== "string") {
      return NextResponse.json({ error: "question is required" }, { status: 400 });
    }
    const recall = await recallDealContext(question);
    const memoryTexts = recall.memories.map((m) => m.text).filter(Boolean);
    const result = await runCopilotChatLLM(question, memoryTexts);
    return NextResponse.json({
      ok: true,
      reply: result.reply,
      model: result.model,
      memoriesUsed: memoryTexts.length,
      latencyMs: result.latencyMs + recall.latencyMs,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Copilot chat failed" },
      { status: 500 }
    );
  }
}
