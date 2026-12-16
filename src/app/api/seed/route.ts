import { NextResponse } from "next/server";
import { retainDealInteraction } from "@/lib/hindsight";
import { SEED_DEAL_MEMORIES } from "@/lib/seed-data";

export async function POST() {
  try {
    const start = Date.now();
    for (const mem of SEED_DEAL_MEMORIES) {
      await retainDealInteraction(mem);
    }
    return NextResponse.json({
      ok: true,
      seededCount: SEED_DEAL_MEMORIES.length,
      latencyMs: Date.now() - start,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to seed Hindsight" },
      { status: 500 }
    );
  }
}
