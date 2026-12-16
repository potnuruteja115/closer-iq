import { NextResponse } from "next/server";
import { recallDealContext } from "@/lib/hindsight";
import { runDealBriefLLM } from "@/lib/groq";

export async function POST(req: Request) {
  try {
    const { message, account, arr, stakeholder, competitor } = await req.json();
    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "message is required" }, { status: 400 });
    }
    const fullPayload = [
      account ? `Account: ${account}` : "",
      arr ? `Deal Value: ${arr}` : "",
      stakeholder ? `Stakeholders: ${stakeholder}` : "",
      competitor ? `Competitor: ${competitor}` : "",
      `Prospect Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const recallResult = await recallDealContext(fullPayload);
    const memoryTexts = recallResult.memories.map((m) => m.text).filter(Boolean);

    const [statelessRes, memoryRes] = await Promise.all([
      runDealBriefLLM(fullPayload, []),
      runDealBriefLLM(fullPayload, memoryTexts),
    ]);

    return NextResponse.json({
      ok: true,
      recall: recallResult,
      stateless: statelessRes,
      withMemory: memoryRes,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Deal brief failed" },
      { status: 500 }
    );
  }
}
