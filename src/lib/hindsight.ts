import { HindsightClient } from "@vectorize-io/hindsight-client";

const bankId = process.env.HINDSIGHT_BANK_ID || "closer-iq-deals";

function getClient() {
  if (!process.env.HINDSIGHT_API_KEY) {
    throw new Error("HINDSIGHT_API_KEY is missing in .env.local");
  }
  return new HindsightClient({
    baseUrl: process.env.HINDSIGHT_BASE_URL || "https://api.hindsight.vectorize.io",
    apiKey: process.env.HINDSIGHT_API_KEY,
  });
}

export interface RecalledMemory {
  id: string;
  text: string;
}

export async function recallDealContext(query: string) {
  const start = Date.now();
  const client = getClient();
  const res = await client.recall(bankId, query);
  const rawResults =
    (res as { results?: Array<{ id?: string; text?: string }> })?.results || [];

  const memories: RecalledMemory[] = rawResults.map((m, idx) => ({
    id: m.id || `deal-mem-${idx}-${Date.now()}`,
    text: m.text || "",
  }));

  return {
    memories,
    latencyMs: Date.now() - start,
    bankId,
  };
}

export async function retainDealInteraction(content: string) {
  const start = Date.now();
  const client = getClient();
  await client.retain(bankId, content);
  return {
    saved: true,
    latencyMs: Date.now() - start,
    bankId,
  };
}

export async function reflectOnWinLoss(question: string) {
  const start = Date.now();
  const client = getClient();
  const res = await client.reflect(bankId, question);
  const text =
    (res as { text?: string })?.text ||
    "No cross-deal patterns found yet. Seed or log more deal calls first.";
  return {
    insight: text,
    latencyMs: Date.now() - start,
    bankId,
  };
}
