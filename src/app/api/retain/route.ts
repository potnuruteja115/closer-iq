import { NextResponse } from "next/server";
import { retainDealInteraction } from "@/lib/hindsight";

export async function POST(req: Request) {
  try {
    const { account, stakeholder, objection, winningTactic, pitfall } = await req.json();
    if (!account || !objection || !winningTactic) {
      return NextResponse.json(
        { error: "account, objection, and winningTactic are required" },
        { status: 400 }
      );
    }
    const dateStr = new Date().toISOString().split("T")[0];
    const dealId = `DEAL-${Math.floor(500 + Math.random() * 450)}`;
    const content = `${dealId} (${dateStr}) | Account: ${account}${
      stakeholder ? ` | Stakeholder: ${stakeholder}` : ""
    } | Objection: ${objection}. Winning tactic: ${winningTactic}.${
      pitfall ? ` PITFALL: ${pitfall}` : ""
    }`;

    const result = await retainDealInteraction(content);
    return NextResponse.json({ ok: true, content, ...result });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Retain failed" },
      { status: 500 }
    );
  }
}
