import { NextResponse } from "next/server";
import { recallDealContext } from "@/lib/hindsight";
import { runRoleplayLLM } from "@/lib/groq";

export async function POST(req: Request) {
  try {
    const { persona, repPitch } = await req.json();
    if (!persona || !repPitch) {
      return NextResponse.json({ error: "persona and repPitch are required" }, { status: 400 });
    }
    const recall = await recallDealContext(`${persona} ${repPitch}`);
    const memoryTexts = recall.memories.map((m) => m.text).filter(Boolean);
    const result = await runRoleplayLLM(persona, repPitch, memoryTexts);
    return NextResponse.json({
      ok: true,
      content: result.content,
      model: result.model,
      memoriesUsed: memoryTexts.length,
      latencyMs: result.latencyMs + recall.latencyMs,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Simulation failed" },
      { status: 500 }
    );
  }
}
