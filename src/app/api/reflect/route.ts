import { NextResponse } from "next/server";
import { reflectOnWinLoss } from "@/lib/hindsight";

export async function POST(req: Request) {
  try {
    const { question } = await req.json();
    const q =
      question ||
      "What are the most common pricing and security objections across our enterprise deals, and which tactics consistently close them without discounting ARR?";
    const result = await reflectOnWinLoss(q);
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Reflect failed" },
      { status: 500 }
    );
  }
}
