import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const MODELS = ["openai/gpt-oss-120b", "qwen/qwen3-32b", "llama-3.3-70b-versatile"];

async function callGroq(systemPrompt: string, userPrompt: string, maxTokens = 900) {
  let lastError: unknown = null;
  for (const model of MODELS) {
    try {
      const start = Date.now();
      const completion = await groq.chat.completions.create({
        model,
        temperature: 0.25,
        max_tokens: maxTokens,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      });
      return {
        model,
        content: completion.choices[0]?.message?.content || "No response generated.",
        latencyMs: Date.now() - start,
      };
    } catch (err) {
      lastError = err;
      continue;
    }
  }
  throw lastError || new Error("All Groq models failed.");
}

export async function runDealBriefLLM(
  interactionPayload: string,
  recalledMemories: string[]
) {
  const hasMemory = recalledMemories.length > 0;

  const systemPrompt = hasMemory
    ? `You are CLOSER.IQ PRO, an enterprise B2B Deal Intelligence Agent powered by Vectorize Hindsight persistent memory.
Use the RECALLED DEAL HISTORY below to brief the Account Executive before their next interaction.
Be sharp, tactical, and revenue-focused. Structure your response in 4 clear sections:
1. RECALLED DEAL CONTEXT (cite past calls, stakeholders, exact pricing/objections, and competitors from memory)
2. WINNING OBJECTION-HANDLING STRATEGY (specific talk track that worked on this account or similar deals)
3. DO NOT SAY / DEAL RISKS (mistakes, dead-end pitches, or pricing traps to avoid based on history)
4. READY-TO-SEND PERSONALIZED FOLLOW-UP EMAIL (concise, natural, referencing their exact concerns)`
    : `You are a stateless AI sales assistant without access to CRM memory or prior call history.
Give general sales advice and a standard follow-up email template for the prospect message below. Keep it concise.`;

  const userPrompt = hasMemory
    ? `RECALLED DEAL MEMORIES FROM HINDSIGHT:\n${recalledMemories
        .map((m, i) => `${i + 1}. ${m}`)
        .join("\n")}\n\nNEW PROSPECT MESSAGE / CALL NOTE:\n${interactionPayload}`
    : `NEW PROSPECT MESSAGE / CALL NOTE:\n${interactionPayload}`;

  return callGroq(systemPrompt, userPrompt, 950);
}

export async function runCopilotChatLLM(question: string, recalledMemories: string[]) {
  const memoryBlock =
    recalledMemories.length > 0
      ? `RECALLED HINDSIGHT DEAL MEMORIES:\n${recalledMemories
          .map((m, i) => `${i + 1}. ${m}`)
          .join("\n")}`
      : "No matching memories found in Hindsight yet.";

  const systemPrompt = `You are the CLOSER.IQ Floating Copilot, a concise revenue-intelligence assistant grounded in Vectorize Hindsight memory.
Answer the user's question in 2-4 crisp bullet points or a short paragraph. Always cite specific deals, stakeholders, or tactics from the recalled memories when available.`;

  const res = await callGroq(systemPrompt, `${memoryBlock}\n\nUSER QUESTION: ${question}`, 450);
  return { model: res.model, reply: res.content, latencyMs: res.latencyMs };
}

export async function runRoleplayLLM(
  persona: string,
  repPitch: string,
  recalledMemories: string[]
) {
  const memoryBlock =
    recalledMemories.length > 0
      ? `HINDSIGHT MEMORY FOR THIS ACCOUNT:\n${recalledMemories
          .map((m, i) => `${i + 1}. ${m}`)
          .join("\n")}`
      : "No prior account memories found.";

  const systemPrompt = `You are simulating a tough enterprise buyer persona (${persona}) in a live sales role-play, grounded in Hindsight deal memory.
Respond in 3 structured sections:
1. BUYER RESPONSE (in character as ${persona}, reacting sharply to the rep's pitch using facts from memory)
2. REBUTTAL SCORE (give a score out of 100, e.g., 84/100)
3. COACHING TIP (1-2 specific sentences on what the rep nailed or missed based on Hindsight memory)`;

  return callGroq(
    systemPrompt,
    `${memoryBlock}\n\nSALES REP PITCH:\n${repPitch}`,
    550
  );
}
