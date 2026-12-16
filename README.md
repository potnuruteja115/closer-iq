<p align="center">
  <img src="Assests/6ecc56c3-f03c-4809-96f7-94678d9ff3c2.jpg" alt="Hack With Hyderabad 4.0 Banner" width="100%">
</p>

---

<p align="center">
  <img src="https://img.shields.io/badge/Next.js_15-App_Router-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 15">
  <img src="https://img.shields.io/badge/Vectorize-Hindsight_Memory-0052FF?style=for-the-badge" alt="Vectorize Hindsight">
  <img src="https://img.shields.io/badge/Groq-Fast_Inference_%26_Tools-F55036?style=for-the-badge" alt="Groq">
  <img src="https://img.shields.io/badge/Node.js-v18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
</p>

<h1 align="center">CLOSER.IQ: Autonomous Deal Intelligence Agent</h1>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=black" alt="GSAP">
  <img src="https://img.shields.io/badge/Three.js_%2B_Vanta-000000?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js and Vanta">
  <img src="https://img.shields.io/badge/Lenis-Smooth_Scroll-6366F1?style=for-the-badge" alt="Lenis">
</p>

---

## Table of Contents

- [Overview](#overview)
- [Architecture Overview](#architecture-overview)
- [Memory Retain, Recall & Tool-Calling Lifecycle](#memory-retain-recall--tool-calling-lifecycle)
- [Core Capabilities](#core-capabilities)
- [Model Routing & Fallback Architecture](#model-routing--fallback-architecture)
- [Setup and Installation](#setup-and-installation)
- [Design System & Motion Stack](#design-system--motion-stack)

---

## Overview

> Built for **Hack With Hyderabad 4.0 — AI Agents That Learn Using Hindsight** (Track: **Sales & Revenue → Deal Intelligence Agent**, Microsoft Office, Hyderabad).

B2B Account Executives lose hours digging through scattered CRM notes before high-stakes calls. Stateless AI assistants forget what a VP of Engineering hated on Call #1 or the exact onboarding waiver a CFO agreed to on Call #3—leading to unnecessary per-seat discounts and lost ARR.

**CLOSER.IQ** pairs **Vectorize Hindsight** persistent memory (`retain`, `recall`, `reflect`) with **Groq** multi-turn function calling (`openai/gpt-oss-120b`) so sales teams walk into Call #5 with surgical account context, deterministic pricing math, competitor battlecards, and a live buyer role-play simulator.

---

## Architecture Overview

CLOSER.IQ runs on two core backbones:
1. **Vectorize Hindsight (`@vectorize-io/hindsight-client`)**: Persistent deal memory layer (`closer-iq-deals` bank) storing objections, competitor quotes, pricing guardrails, stakeholder preferences, and cross-deal win/loss patterns.
2. **Groq (`groq-sdk`)**: Ultra-low-latency reasoning, multi-turn tool execution, and structured JSON deal scoring with automatic model fallback.

```mermaid
flowchart LR
    subgraph Client["Next.js 15 Client (React Bits + Vanta WebGL + GSAP + Lenis)"]
        direction TB
        UI_Hero["Landing & 3D WebGL Hero (/)"]
        UI_Auth["Auth Flow (/login, /signup, Settings)"]
        UI_Brief["Memory ON vs. OFF Contrast"]
        UI_Agent["Autonomous Agent Studio & JSON Gauges"]
        UI_Sim["Buyer Role-Play Sim & Battlecards"]
        UI_Bot["Floating Deal AI Copilot"]
    end

    subgraph API["Next.js App Router Backend (/api)"]
        direction TB
        Route_Auth["/api/auth/* (scrypt + HMAC Cookie)"]
        Route_Brief["/api/brief (Parallel Recall + LLM)"]
        Route_Agent["/api/agent (Multi-Turn Tool Loop)"]
        Route_Score["/api/score (Structured JSON)"]
        Route_Sim["/api/simulate & /api/chat"]
        Route_Mem["/api/seed, /api/retain, /api/reflect"]
    end

    subgraph Tools["Deterministic & Memory Tools"]
        direction TB
        T_Recall["recall_hindsight_memory()"]
        T_Econ["calculate_deal_economics()"]
        T_Battle["lookup_competitor_battlecard()"]
        T_Retain["retain_deal_memory()"]
    end

    subgraph Hindsight["Vectorize Hindsight Cloud"]
        direction TB
        HS_Recall["recall(): Account & Objection Search"]
        HS_Retain["retain(): Call Outcomes & Pitfalls"]
        HS_Reflect["reflect(): Cross-Deal Win/Loss Playbook"]
        HS_Bank[("Memory Bank: 'closer-iq-deals'")]
    end

    subgraph Groq["Groq Cloud Inference"]
        Groq_LLM["Primary: openai/gpt-oss-120b<br/>Fast: openai/gpt-oss-20b<br/>Fallback: qwen/qwen3-32b & llama-3.3-70b"]
    end

    UI_Auth --> Route_Auth
    UI_Brief --> Route_Brief
    UI_Agent --> Route_Agent
    UI_Agent --> Route_Score
    UI_Sim --> Route_Sim
    UI_Bot --> Route_Sim

    Route_Brief --> HS_Recall
    Route_Brief --> Groq_LLM
    Route_Mem --> HS_Retain
    Route_Mem --> HS_Reflect
    Route_Score --> HS_Recall
    Route_Score --> Groq_LLM
    Route_Sim --> HS_Recall
    Route_Sim --> Groq_LLM

    Route_Agent <--> Groq_LLM
    Route_Agent --> T_Recall
    Route_Agent --> T_Econ
    Route_Agent --> T_Battle
    Route_Agent --> T_Retain

    T_Recall --> HS_Recall
    T_Retain --> HS_Retain
    HS_Recall --> HS_Bank
    HS_Retain --> HS_Bank
    HS_Reflect --> HS_Bank
