# CLOSER.IQ MASTER (v4) — Autonomous Deal Intelligence Agent

Built for **Hack With Hyderabad 4.0 — AI Agents That Learn Using Hindsight** (Track: **Sales & Revenue → Deal Intelligence Agent**).

## Complete Master Feature Set
- **Autonomous Multi-Tool Agent Studio (`/api/agent`)**: Live Groq Function Calling loop where the model autonomously invokes `recall_hindsight_memory`, `calculate_deal_economics`, `lookup_competitor_battlecard`, and `retain_deal_memory` with a real-time **Tool Execution Trace** and **Live Model Router** (`openai/gpt-oss-120b`, `openai/gpt-oss-20b`, `llama-3.3-70b-versatile`).
- **Structured JSON Deal Health Scorer (`/api/score`)**: Enforced `response_format: { type: "json_object" }` powering live Win Probability, Executive Alignment, Pricing Risk, and Technical Risk gauges.
- **React Bits Animated UI Suite**: `SpotlightCard`, `ShinyText`, `DecryptedText`, `CountUp`, and `Magnet`.
- **Vanta.js + Three.js 3D WebGL Hero**, **GSAP + ScrollTrigger**, and **Lenis Smooth Velocity Scroll**.
- **Memory ON vs. OFF Side-by-Side Contrast** + **1-Click `.md` Export**, **Buyer Role-Play Simulator**, **Competitor Battlecards**, **Call 1 → 5 Replay**, and **Win/Loss Playbook (`reflect()`)**.
- **Full Auth Lifecycle** (2-step Sign Up, Sign In, Instant Demo, **Permanently Delete Account**) + **Floating Deal AI Copilot**.

## Quick Start
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.
