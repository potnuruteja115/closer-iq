export const SEED_DEAL_MEMORIES = [
  "DEAL-101 (2026-11-12) | Account: Meridian FinTech ($145,000 ARR) | Call 1 with Priya Nair (VP Engineering). Objection: SOC2 Type II & India data residency required before security sign-off. Competitor mentioned: DataVault Pro (quoted $120k/yr). Winning tactic: Shared Mumbai AWS region architecture diagram and offered 30-day security sandbox. PITFALL: Do NOT pitch generic ROI calculators — Priya hates marketing fluff and only trusts architecture proofs.",
  "DEAL-101 (2026-11-26) | Account: Meridian FinTech ($145,000 ARR) | Call 3 with Rajesh Verma (CFO). Pricing discussion: Rajesh pushed for 20% discount to match DataVault Pro. Resolution that worked: Held list price on seats, waived $18,000 onboarding fee for a 24-month commitment, and agreed to Net-45 billing. PITFALL: Never offer an unapproved per-seat discount; it triggered legal re-review in Q3.",
  "DEAL-204 (2026-11-20) | Account: Apex Logistics ($88,000 ARR) | Call 2 with Vikram Rao (Head of Ops). Objection: Legacy SAP ERP integration took 4 months with previous vendor. Winning tactic: Showed pre-built SAP webhook connector and offered a 2-week paid pilot ($5k credited to annual). Competitor mentioned: FleetSync.",
  "DEAL-309 (2026-12-01) | Account: NovaHealth Cloud ($210,000 ARR) | Call 2 with Dr. Ananya Sen (CTO). Objection: Strict HIPAA BAA + zero-retention LLM guarantee required. Winning tactic: Provided signed BAA template and VPC deployment option. PITFALL: Mentioning shared multi-tenant cloud logs almost killed the deal on Call 1.",
  "DEAL-412 (2026-12-08) | Account: Vanguard Retail ($64,000 ARR) | Closed-Won Playbook Pattern: When prospects say 'we need to wait until next quarter budget', offering a 60-day deferred billing start date closed 4 out of 5 mid-market deals in Q4 without discounting ARR.",
];

export interface DealScenario {
  id: string;
  account: string;
  arr: string;
  arrValue: number;
  stage: string;
  risk: "Critical Risk" | "High Risk" | "Moderate Risk";
  healthScore: number;
  stakeholder: string;
  competitor: string;
  callNumber: string;
  nextAction: string;
  message: string;
}

export const DEAL_SCENARIOS: DealScenario[] = [
  {
    id: "meridian-call-5",
    account: "Meridian FinTech",
    arr: "$145,000 ARR",
    arrValue: 145000,
    stage: "Negotiation",
    risk: "Critical Risk",
    healthScore: 64,
    stakeholder: "Rajesh Verma (CFO) & Priya Nair (VP Eng)",
    competitor: "DataVault Pro",
    callNumber: "Call #5 (Board Sign-Off)",
    nextAction: "Send 24-month order form with waived $18k onboarding + Mumbai VPC SLA",
    message: `Email from Rajesh Verma (CFO, Meridian FinTech): "DataVault Pro just sent a revised quote at $118k/yr. Priya's team also asked again about regional compliance before we take this to the board tomorrow. Can you sharpen your pencil on per-seat pricing and send a quick summary?"`,
  },
  {
    id: "apex-call-4",
    account: "Apex Logistics",
    arr: "$88,000 ARR",
    arrValue: 88000,
    stage: "Technical Eval",
    risk: "High Risk",
    healthScore: 76,
    stakeholder: "Vikram Rao (Head of Ops)",
    competitor: "FleetSync",
    callNumber: "Call #4 (Pilot Kickoff)",
    nextAction: "Propose 2-week $5k credited SAP webhook pilot + 60-day deferred billing",
    message: `Slack note from Vikram Rao (Apex Logistics): "Our IT director is worried about ripping out our SAP setup after last year's disaster. Also, finance wants to push the contract to next quarter's budget cycle. How do we de-risk this?"`,
  },
  {
    id: "novahealth-call-3",
    account: "NovaHealth Cloud",
    arr: "$210,000 ARR",
    arrValue: 210000,
    stage: "Security Review",
    risk: "Moderate Risk",
    healthScore: 88,
    stakeholder: "Dr. Ananya Sen (CTO)",
    competitor: "In-House Build",
    callNumber: "Call #3 (CISO Review)",
    nextAction: "Attach signed HIPAA BAA + zero-retention VPC deployment sheet",
    message: `Email from Dr. Ananya Sen (CTO, NovaHealth Cloud): "Our CISO is joining Thursday's call and will grill us on patient data retention and multi-tenant isolation. Please send what we should review ahead of time."`,
  },
];

export const COMPETITOR_BATTLECARDS = [
  {
    competitor: "DataVault Pro",
    seenIn: "Meridian FinTech ($145K)",
    theirHook: "Undercuts list price at $118k–$120k/yr",
    theirWeakness: "No native Mumbai AWS residency; hidden $25k migration services fee",
    winningCounter:
      "Hold per-seat price, waive $18k onboarding on a 24-month term, and lead with the Mumbai VPC architecture diagram.",
    winRate: "78%",
  },
  {
    competitor: "FleetSync",
    seenIn: "Apex Logistics ($88K)",
    theirHook: "Claims out-of-the-box logistics templates",
    theirWeakness: "4-month brittle SAP integration that requires external consultants",
    winningCounter:
      "Offer the 2-week $5k credited SAP webhook pilot + 60-day deferred billing to bypass Q4 budget freeze.",
    winRate: "84%",
  },
  {
    competitor: "In-House Build",
    seenIn: "NovaHealth Cloud ($210K)",
    theirHook: "Zero SaaS licensing cost",
    theirWeakness: "6+ months of engineering burn to pass HIPAA + zero-retention audit",
    winningCounter:
      "Lead immediately with our signed HIPAA BAA + single-tenant VPC deployment sheet. Never mention multi-tenant logs.",
    winRate: "81%",
  },
];

export const REPLAY_TIMELINE = [
  {
    step: "Call 1",
    date: "Nov 12, 2026",
    memoriesActive: 0,
    winProbability: 32,
    summary:
      "Stateless cold start — rep sent a generic ROI deck. VP Eng pushed back hard on Mumbai data residency.",
    memoryLearned:
      "Retained: Priya Nair requires SOC2 + Mumbai AWS region; dislikes generic ROI slides.",
  },
  {
    step: "Call 3",
    date: "Nov 26, 2026",
    memoriesActive: 3,
    winProbability: 68,
    summary:
      "CFO demanded a 20% discount against DataVault Pro. CLOSER.IQ recalled pricing guardrails and suggested waiving the $18k onboarding fee instead.",
    memoryLearned:
      "Retained: 24-month term + waived $18k onboarding + Net-45 won CFO alignment without cutting ARR.",
  },
  {
    step: "Call 5",
    date: "Dec 16, 2026",
    memoriesActive: 5,
    winProbability: 91,
    summary:
      "DataVault Pro undercut at $118k right before board vote. CLOSER.IQ instantly briefs the rep on exact architecture proof + onboarding waiver.",
    memoryLearned:
      "Outcome: Deal protected at full $145k ARR — zero hours wasted re-reading CRM notes.",
  },
];
