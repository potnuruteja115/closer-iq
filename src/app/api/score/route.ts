import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { recallDealContext } from "@/lib/hindsight";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
  try {
    const { account, message } = await req.json();
    const recall = await recallDealContext(`${account} ${message}`);
    const memories = recall.memories.map((m) => m.text).join("\n");

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      temperature: 0.1,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `Return ONLY valid JSON with these exact keys:
{
  "winProbability": number (0-100),
  "pricingRisk": number (0-100),
  "technicalRisk": number (0-100),
  "executiveAlignment": number (0-100),
  "topBlocker": string (max 12 words),
  "nextBestAction": string (max 18 words)
}`,
        },
        {
          role: "user",
          content: `ACCOUNT: ${account}\nHINDSIGHT MEMORIES:\n${memories}\nLATEST MESSAGE:\n${message}`,
        },
      ],
    });

    const parsed = JSON.parse(completion.choices[0]?.message?.content || "{}");
    return NextResponse.json({ ok: true, scores: parsed, memoriesUsed: recall.memories.length });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Scoring failed" },
      { status: 500 }
    );
  }
}
