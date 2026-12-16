<p align="center">
  <img src="Assests/6ecc56c3-f03c-4809-96f7-94678d9ff3c2.jpg" alt="Hack With Hyderabad 4.0 Banner" width="100%">
</p>

---

<p align="center">
  <img src="https://img.shields.io/badge/Next.js_15-Client_%26_API-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 15">
  <img src="https://img.shields.io/badge/Groq-Fast_Inference_%26_Tools-F55036?style=for-the-badge" alt="Groq">
  <img src="https://img.shields.io/badge/Vectorize-Hindsight_Memory-0052FF?style=for-the-badge" alt="Vectorize Hindsight">
  <img src="https://img.shields.io/badge/Node.js-v18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
</p>

<h1 align="center">CLOSER.IQ: Autonomous Deal Intelligence AI Agent</h1>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=black" alt="GSAP">
  <img src="https://img.shields.io/badge/Three.js_%2B_Vanta-000000?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js and Vanta">
  <img src="https://img.shields.io/badge/Lenis-Smooth_Scroll-6366F1?style=for-the-badge" alt="Lenis">
  <img src="https://img.shields.io/badge/React_Bits-Animated_UI-14B8A6?style=for-the-badge" alt="React Bits">
</p>

---

## 📑 Table of Contents

- [Architecture Overview](#architecture-overview)
- [Memory Retain, Recall & Agentic Tool Lifecycle](#memory-retain-recall--agentic-tool-lifecycle)
- [Core Capabilities](#core-capabilities)
- [Model Routing & Multi-Tool Architecture](#model-routing--multi-tool-architecture)
- [Setup and Installation](#setup-and-installation)
- [Error Handling Architecture](#error-handling-architecture)
- [Verification & Live Demo Flow](#verification--live-demo-flow)
- [Design System: Midnight Carbon Glassmorphism](#design-system-midnight-carbon-glassmorphism)

---

# CLOSER.IQ: Autonomous Deal Intelligence

> An enterprise B2B Deal Intelligence Agent built for **Hack With Hyderabad 4.0 — AI Agents That Learn Using Hindsight** (Track: **Sales & Revenue → Deal Intelligence Agent**), powered by **Vectorize Hindsight** persistent memory banks and **Groq** high-speed inference with multi-turn function calling. Never walk into Call #5 having forgotten a past objection, competitor quote, stakeholder preference, or pricing guardrail.

---

## Architecture Overview

CLOSER.IQ sits on top of two core backbones:
1. **Vectorize Hindsight (`@vectorize-io/hindsight-client`)**: Acts as the agent's persistent revenue hippocampus (`closer-iq-deals` bank), storing past call outcomes, competitor quotes, pricing guardrails, stakeholder pitfalls, and cross-deal win/loss patterns.
2. **Groq (`groq-sdk`)**: Provides ultra-low-latency reasoning, multi-turn function calling, structured JSON deal scoring, and automatic model fallback (`openai/gpt-oss-120b` → `qwen/qwen3-32b` → `llama-3.3-70b-versatile`).

```mermaid
flowchart LR
    subgraph Client["Next.js 15 Client (React Bits + Vanta WebGL + GSAP + Lenis)"]
        direction TB
        UI_Hero["3D WebGL Landing (/)"]
        UI_Auth["Auth & Account Mgmt (/login, /signup, Settings)"]
        UI_Brief["Memory ON vs. OFF Contrast & .md Export"]
        UI_Agent["Autonomous Agent Studio & JSON Gauges"]
        UI_Sim["Buyer Role-Play Sim, Battlecards & Replay"]
        UI_Bot["Floating Deal AI Copilot"]
    end

    subgraph API["Next.js App Router Backend (/api)"]
        direction TB
        Route_Auth["/api/auth/* (scrypt + HMAC Cookie)"]
        Route_Brief["/api/brief (Parallel Baseline + Memory)"]
        Route_Agent["/api/agent (Multi-Turn Tool Loop)"]
        Route_Score["/api/score (Structured JSON Scorer)"]
        Route_Sim["/api/simulate & /api/chat"]
        Route_Mem["/api/seed, /api/retain, /api/reflect"]
    end

    subgraph Runtime["Agent & Tool Runtime"]
        direction TB
        Tool_Recall["recall_hindsight_memory()"]
        Tool_Econ["calculate_deal_economics()"]
        Tool_Battle["lookup_competitor_battlecard()"]
        Tool_Retain["retain_deal_memory()"]
    end

    subgraph Hindsight["Hindsight Memory Platform (Vectorize)"]
        direction TB
        HS_Recall["recall(): Account & Objection Retrieval"]
        HS_Reflect["reflect(): Cross-Deal Win/Loss Playbook"]
        HS_Retain["retain(): Call Outcomes & Pitfalls"]
        HS_Bank[("Memory Bank: 'closer-iq-deals'")]
    end

    subgraph Groq["Groq Cloud Inference"]
        Groq_LLM["Primary: openai/gpt-oss-120b<br/>Fast Router: openai/gpt-oss-20b<br/>Fallbacks: qwen/qwen3-32b, llama-3.3-70b"]
    end

    UI_Auth -->|"POST/GET/DELETE"| Route_Auth
    UI_Brief -->|"POST"| Route_Brief
    UI_Agent -->|"POST"| Route_Agent
    UI_Agent -->|"POST"| Route_Score
    UI_Sim -->|"POST"| Route_Sim
    UI_Bot -->|"POST"| Route_Sim
    UI_Brief -->|"POST"| Route_Mem

    Route_Brief -->|"1. recall()"| HS_Recall
    Route_Brief <-->|"2. Parallel Compare"| Groq_LLM
    Route_Score -->|"1. recall()"| HS_Recall
    Route_Score <-->|"2. JSON Mode"| Groq_LLM
    Route_Sim -->|"1. recall()"| HS_Recall
    Route_Sim <-->|"2. Persona / Chat"| Groq_LLM
    Route_Mem -->|"retain / reflect"| HS_Retain
    Route_Mem --> HS_Reflect

    Route_Agent <-->|"Function Calling"| Groq_LLM
    Route_Agent --> Tool_Recall
    Route_Agent --> Tool_Econ
    Route_Agent --> Tool_Battle
    Route_Agent --> Tool_Retain

    Tool_Recall --> HS_Recall
    Tool_Retain --> HS_Retain
    HS_Recall --> HS_Bank
    HS_Retain --> HS_Bank
    HS_Reflect --> HS_Bank
```

---

## Memory Retain, Recall & Agentic Tool Lifecycle

### 1. Retain Flow (After Every Sales Call)
```mermaid
sequenceDiagram
    autonumber
    actor Rep as Account Executive
    participant UI as Log Call Tab (/workspace)
    participant API as /api/retain
    participant HS as Hindsight Bank ('closer-iq-deals')
    participant Audit as Live Audit Feed

    Rep->>UI: Enter Account, Stakeholder, Objection, Winning Tactic & Pitfall
    UI->>API: POST account, stakeholder, objection, winningTactic, pitfall
    API->>API: Validate required fields (400 if missing)
    API->>API: Format structured DEAL-ID record with ISO date & PITFALL marker
    API->>HS: retain(bankId, structuredDealMemory)
    HS-->>API: Confirmation + cloud latency (ms)
    API-->>UI: { ok: true, content, latencyMs }
    UI->>Audit: Append live RETAIN event with latency telemetry
    UI-->>Rep: Memory persisted — immediately recallable across all briefs & copilot queries

    alt Hindsight API error
        API-->>UI: { ok: false, error } (500)
        UI-->>Rep: Inline rose alert banner, form inputs preserved for retry
    end
```

### 2. Recall & Side-by-Side Contrast Flow (Before Upcoming Calls)
```mermaid
sequenceDiagram
    autonumber
    actor Rep as Account Executive
    participant UI as Memory Contrast Tab (/workspace)
    participant API as /api/brief
    participant HS as Hindsight Bank ('closer-iq-deals')
    participant Groq as Groq Cloud (Fallback Chain)

    Rep->>UI: Select Account (e.g., Meridian FinTech $145K) & click "Generate Side-by-Side Comparison"
    UI->>API: POST message, account, arr, stakeholder, competitor
    API->>HS: recall(bankId, fullDealPayload)
    HS-->>API: Recalled Memories (Mumbai AWS proof, $18K waiver, DataVault Pro quote, pitfalls)

    par Parallel A/B Generation
        API->>Groq: Cold Baseline Prompt (Memory OFF — 0 memories)
    and
        API->>Groq: CLOSER.IQ Prompt (Memory ON — top recalled Hindsight memories)
    end

    Groq-->>API: Generic discount advice vs. 4-Part Tactical Brief + Personalized Email
    API-->>UI: { recall, stateless, withMemory }
    UI-->>Rep: Side-by-side comparison + Recalled Sources panel + 1-click Copy & Export (.md)
```

### 3. Autonomous Multi-Tool Agent Flow (`/api/agent` + `/api/score`)
```mermaid
sequenceDiagram
    autonumber
    actor Rep as Account Executive
    participant Studio as Agent Studio Panel
    participant Agent as /api/agent
    participant Score as /api/score
    participant Groq as Groq Function Calling
    participant Tools as Tool Runtime + Hindsight

    Rep->>Studio: Choose Model (120B / 20B / 70B) & click "Run Autonomous Agent + JSON Scorer"

    par Autonomous Tool Loop & Structured JSON Scoring
        Studio->>Agent: POST prompt, model
        loop Up to 4 Autonomous Steps
            Agent->>Groq: Chat completion with 4 tool schemas (tool_choice: auto)
            Groq-->>Agent: tool_calls (recall_hindsight_memory, calculate_deal_economics, lookup_competitor_battlecard)
            Agent->>Tools: Execute tools deterministically & log latency per step
            Tools-->>Agent: Verified ARR/TCV math + Hindsight facts + Battlecard JSON
            Agent->>Groq: Append tool results
        end
        Groq-->>Agent: Final Executive Synthesis
        Agent-->>Studio: { answer, trace[], totalLatencyMs }
    and
        Studio->>Score: POST account, message
        Score->>Groq: response_format: { type: "json_object" } + Hindsight context
        Groq-->>Score: { winProbability, pricingRisk, technicalRisk, executiveAlignment, topBlocker, nextBestAction }
        Score-->>Studio: Structured risk gauges JSON
    end

    Studio-->>Rep: Render live Risk Gauges, Tool Execution Trace & Executive Synthesis
```

---

## Core Capabilities

1. **Memory ON vs. OFF Side-by-Side Contrast (`Memory Contrast` tab)**:
   - Runs a stateless cold baseline alongside a Hindsight-grounded brief in parallel, proving how persistent memory prevents destructive per-seat discounting and surfaces exact stakeholder pitfalls.
   - Includes a **Recalled Hindsight Sources** inspector, one-click clipboard copy, and **Export `.md`** download.

2. **Autonomous Multi-Tool Agent Studio (`Agent Studio (Tools)` tab)**:
   - Multi-turn Groq function-calling loop where the model autonomously invokes `recall_hindsight_memory`, `calculate_deal_economics` (deterministic ARR/TCV/discount math), `lookup_competitor_battlecard`, and `retain_deal_memory`.
   - Paired with a **Live Model Router** (`openai/gpt-oss-120b`, `openai/gpt-oss-20b`, `llama-3.3-70b-versatile`), a **Live Tool Execution Trace**, and **Structured JSON Deal Health Gauges**.

3. **Buyer Role-Play Simulator (`Role-Play Sim` tab)**:
   - Lets reps practice pitching tough enterprise personas (*Rajesh Verma — CFO*, *Priya Nair — VP Eng*, *Dr. Ananya Sen — CTO*) grounded in real Hindsight memories, returning an in-character buyer reaction, a **0–100 Rebuttal Score**, and targeted coaching.

4. **Competitor Battlecards & Pipeline Risk Overview**:
   - Interactive Spotlight battlecards detailing competitor hooks, weaknesses, historical win rates, and winning counters against *DataVault Pro*, *FleetSync*, and *In-House Builds*.
   - **Risk Overview** ranks `$443,000` in active pipeline (*Meridian FinTech*, *Apex Logistics*, *NovaHealth Cloud*) by health score and ARR exposure.

5. **Call 1 → Call 5 Learning Curve Replay (`Learning Curve` tab)**:
   - Interactive progression showing win probability compounding from **32% (Call 1)** → **68% (Call 3)** → **91% (Call 5)** as Hindsight accumulates compliance requirements and pricing guardrails.

6. **Win/Loss Playbook Synthesis (`Playbook` tab) & Floating Deal AI Copilot**:
   - Uses Hindsight `reflect()` to synthesize cross-deal negotiation patterns without discounting ARR.
   - Always-accessible bottom-right **Ask Deal AI** copilot widget (`/api/chat`) connected live to Hindsight across every route.

7. **Full Authentication Lifecycle & Permanent Account Deletion**:
   - 2-step Sign Up (`/signup`), Sign In (`/login`), one-click **Launch Instant Demo Workspace**, salted `scrypt` password hashing, HMAC-SHA256 signed HttpOnly session cookies, and **Settings → Danger Zone → Permanently Delete Account** (`DELETE /api/auth/delete`).

---

## Model Routing & Multi-Tool Architecture

| Model ID (Groq) | Used In | Role |
| :--- | :--- | :--- |
| **`openai/gpt-oss-120b`** | `groq.ts`, `/api/agent`, `/api/score` | Primary reasoning model for Deal Briefs, Function Calling, Role-Play, and JSON Deal Scoring |
| **`openai/gpt-oss-20b`** | `/api/agent` (`AgentStudioPanel`) | Ultra-fast selectable option in the Agent Studio live model router |
| **`qwen/qwen3-32b`** | `groq.ts` | Automatic 1st fallback if `gpt-oss-120b` encounters rate limits or transient errors |
| **`llama-3.3-70b-versatile`** | `groq.ts`, `/api/agent` | Automatic 2nd fallback in `groq.ts` and selectable router option in Agent Studio |

---

## Setup and Installation

### 1. Prerequisites
- **Node.js**: `v18.0.0` or higher (`v20+` recommended)
- **npm**: `v9.x` or higher
- **Vectorize Hindsight API Key**: Obtainable from [ui.hindsight.vectorize.io](https://ui.hindsight.vectorize.io)
- **Groq API Key**: Obtainable from [console.groq.com](https://console.groq.com)

### 2. Clone and Install Dependencies
```bash
git clone https://github.com/potnuruteja115/closer-iq.git
cd closer-iq
npm install
```

### 3. Configure Environment Variables
Copy the example environment file:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:
```env
# Vectorize Hindsight API Configuration
HINDSIGHT_API_KEY=your_hindsight_api_key
HINDSIGHT_BASE_URL=https://api.hindsight.vectorize.io
HINDSIGHT_BANK_ID=closer-iq-deals

# Groq Cloud API Configuration
GROQ_API_KEY=your_groq_api_key

# Session Cookie Signing Secret
AUTH_SECRET=replace-with-random-secret
```

> **Security Note:** `.env.local` and `data/users.json` are explicitly ignored in `.gitignore` and must never be committed to source control.

### 4. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser:
- **Landing Page (3D WebGL Hero)**: [http://localhost:3000](http://localhost:3000)
- **Sign In / Instant Demo**: [http://localhost:3000/login](http://localhost:3000/login)
- **2-Step Sign Up**: [http://localhost:3000/signup](http://localhost:3000/signup)
- **Main Deal Intelligence Workspace**: [http://localhost:3000/workspace](http://localhost:3000/workspace)

---

## Error Handling Architecture

CLOSER.IQ includes structured API validation, automatic LLM fallback, and graceful UI degradation:

| Failure Mode | Detection | Backend Handling | UI Message & Action |
| :--- | :--- | :--- | :--- |
| **Groq Rate Limit / Model Error** | Caught in `callGroq()` fallback loop | Automatically fails over from `openai/gpt-oss-120b` → `qwen/qwen3-32b` → `llama-3.3-70b-versatile` | Seamless completion without user interruption; surfaces inline rose alert if all models fail. |
| **Hindsight Cloud / Key Failure** | Caught in `/api/seed`, `/api/brief`, `/api/retain`, `/api/reflect` | Returns `{ ok: false, error }` with HTTP 500 and exact diagnostic message | Displays an inline error banner in the workspace while preserving all form inputs for retry. |
| **Invalid Request Payload** | Input validation at route entry | Returns HTTP 400 (`message is required`, `prompt is required`, etc.) | Prevents wasted LLM/Hindsight calls and highlights missing inputs. |
| **Unauthenticated Workspace Access** | `GET /api/auth/me` verifies HMAC cookie & user record | Returns `{ user: null }` (or HTTP 401 on `DELETE /api/auth/delete`) | Automatically redirects unauthenticated visitors to `/login`. |
| **WebGL / Vanta Unavailable** | `try/catch` around dynamic Three.js & Vanta import | Gracefully skips WebGL initialization | Preserves the Midnight Carbon radial-gradient hero background with zero layout break. |

---

## Verification & Live Demo Flow

Verify a clean production TypeScript build before deploying or presenting:

```bash
npm run build
```

### 60-Second Hackathon Demo Walkthrough
1. Open **`http://localhost:3000`** to showcase the **Vanta.js 3D WebGL Hero**, **React Bits** (`DecryptedText`, `ShinyText`, `Magnet`, `CountUp`, `SpotlightCard`), **GSAP**, and **Lenis** smooth scroll.
2. Click **Launch Instant Demo Workspace** (or register a fresh account via `/signup`).
3. Click **Seed Memory** in the top bar to populate 5 realistic multi-call deal memories into Hindsight Cloud.
4. Select **Meridian FinTech ($145,000 ARR)** and click **Generate Side-by-Side Comparison** to show **Cold Baseline (Memory OFF)** vs. **CLOSER.IQ (Memory ON)**.
5. Switch to **Agent Studio (Tools)** and click **Run Autonomous Agent + JSON Scorer** to display live function-calling tool traces (`calculate_deal_economics`, `recall_hindsight_memory`, `lookup_competitor_battlecard`) and real-time risk gauges.
6. Test **Role-Play Sim**, **Learning Curve (Call 1 → 5)**, the bottom-right **Ask Deal AI** copilot, and **Settings → Permanently Delete Account**.

---

## Design System: Midnight Carbon Glassmorphism

The application implements a high-contrast enterprise **Midnight Carbon Glassmorphism** aesthetic:
- **Palette**: Midnight Carbon canvas (`#05070B`), frosted glass surfaces (`rgba(11, 15, 23, 0.72)`), Electric Indigo primary accent (`#6366F1`), Luminous Teal secondary accent (`#14B8A6`), and Rose risk indicators (`#F43F5E`).
- **3D & Motion Stack**: Interactive **Vanta.js + Three.js** WebGL neural mesh hero, **GSAP + ScrollTrigger** staggered choreography, and **Lenis** smooth inertia scrolling synced to the GSAP ticker.
- **React Bits Component Library (`src/components/reactbits/`)**: Custom `SpotlightCard`, `ShinyText`, `DecryptedText`, `CountUp`, and `Magnet` magnetic CTA wrappers.


