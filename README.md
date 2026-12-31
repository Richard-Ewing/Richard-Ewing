# Richard Ewing

Seattle, WA · [richardewing.io](https://richardewing.io) · [exogram.ai](https://exogram.ai) · [careerwin.ai](https://careerwin.ai)

Most software leaves people doing cleanup they never signed up for. You should not need a PhD in prompt engineering and four paid chatbot tabs just to get an AI that remembers your life. Looking for a job should not mean sending 40 applications into a black hole, fixing fake numbers an AI resume tool made up, or re-typing your entire work history into broken forms. And no CFO should sit in a board meeting wondering why AI bills doubled while shipping stayed flat.

I build live products and zero-dependency open-source tools to fix those three problems.

---

### 1. [Exogram.ai](https://exogram.ai) - A Conversational AI That Knows Your Life (No PhD in Prompt Engineering)

Standard chatbots make you pay $60 to $100+ a month across four tabs, quiz you with 20 follow-up questions, forget what you told them on Friday, and dump 2,000-word walls of text you still have to turn into real work yourself.

**[Exogram.ai](https://exogram.ai)** is a conversational AI you just talk to normally ($0 Free Forever or $19/mo Pro). One plain sentence connects what matters across your work, your people, and your home schedule, puts clickable plans, drafts, and checklists right beside chat, and asks your permission before sending anything or touching your screen.

<p align="center">
  <img src="./assets/exogram-workspace-retina.png" alt="Live Exogram.ai conversational workspace with 6-hop neural bridge, living bento cards, and interactive cost calculator" width="100%" />
</p>

#### Static Frozen LLMs vs. Exogram Biological Causal Neural Cortex v9.0 (`< 1 ms` V8 Edge)

<p align="center">
  <img src="./assets/exogram-biological-brain-vs-llm.svg" alt="Static Frozen LLMs vs Exogram Biological Causal Cortex v9.0" width="100%" />
</p>

| Benchmark Axis (50 Deterministic Scenarios) | Flat Vector RAG | Assoc GraphRAG | **Exogram v9.0** |
| :--- | :--- | :--- | :--- |
| **Multi-Hop Causal Constraint Recall** | 30% | 50% | **100%** |
| **GABA `-1` Toggle Supersession (`A -> B -> A`)** | 20% | 40% | **100% (0% zombie leaks)** |
| **Pearl `do(X)` Counterfactual & Time-Cell Replay** | 0% | 20% | **100%** |
| **Basal Ganglia `0.07 ms` Outbound Secret Veto** | 0% | 75% | **100% (0% secret leaks)** |
| **Prospective `triggers_when` + 3-Factor STDP Credit** | 0% | 10% | **100%** |

- **Verify in 1 command (`< 50 ms`, zero API keys):** `git clone https://github.com/Richard-Ewing/exogram-sdk && node exogram-sdk/benchmarks/run_v9_benchmark.mjs`
- **For engineers:** Routes across 16 AI providers (including Gemini 4 Hydrogen and Neon), runs 3-stage parallel agent swarms, renders 30+ interactive workspace tiles, pairs RAG + Knowledge Graph + Biological Causal Neural Network (`0.235 ms` median V8 CPU: asymmetric STDP `0.62x` retrograde axons, sparse `k`-WTA pruning, `+0.45x` 3-factor STDP eligibility credit, Pearl `do(X)` counterfactual surgery, bi-temporal `AS OF` time-cells, frontopolar `triggers_when` engrams, and `0.07 ms` Basal Ganglia outbound Theory-of-Mind secret veto), and ships a Mac/Windows Desktop Companion with `Approve Step` safety. Open spec at [`RFC-0004`](https://github.com/Richard-Ewing/exogram-protocol-rfc/blob/main/rfcs/0004-biological-causal-neural-cortex-v9.md) · optional SDK/MCP bridge at [`exogram-sdk`](https://github.com/Richard-Ewing/exogram-sdk).

---

### 2. [CareerWin.ai](https://careerwin.ai) - Stop Sending 40 Applications Into a Black Hole

Job hunting breaks people down in very specific ways: you send dozens of applications and get zero replies, AI resume tools invent fake percentages you cannot defend in an interview, mismatched LinkedIn dates quietly trip background checks, and employer portals force you to re-type the same work history over and over.

**[CareerWin.ai](https://careerwin.ai)** (`v0.2.594` Web, `v5.3.4` Chrome Extension) starts from work you actually did. Drop in your old resume, check that your dates match LinkedIn before a recruiter or background check flags them, answer five short plain-English questions where details are thin, and export clean 1-to-2 page PDF and Word resumes with zero made-up metrics. Before you submit, a blunt 4-person hiring panel tells you what will get cut so you fix weak spots first. Built across 26 career fields including hospital nursing, skilled trades, military veterans, finance, operations, and software.

<p align="center">
  <img src="./assets/careerwin-live-results-retina.png" alt="Live CareerWin.ai 5-part Resume Teardown scorecard on a real Supply Chain and Warehouse Operations resume" width="100%" />
</p>

#### Why Generic AI Resume Tools Get Cut vs. How CareerWin Grounds Every Line

<p align="center">
  <img src="./assets/careerwin-ai-slop-vs-fact-checked.svg" alt="Comparison: Generic AI Resume Tools vs Keyword Stuffers vs CareerWin Fact-Checked Flow" width="100%" />
</p>

- **For engineers:** Unified 6-format resume/LinkedIn parser, structured JSON compiler across 26 career fields, 2ms anti-sycophancy hiring panel audit ([`adversarial-council`](https://github.com/Richard-Ewing/adversarial-council)), zero-dependency browser form engine ([`shadow-ats-piercer`](https://github.com/Richard-Ewing/shadow-ats-piercer)), MCP server ([`careerwin-mcp`](https://github.com/Richard-Ewing/careerwin-mcp)), and architecture walkthrough ([`careerwin`](https://github.com/Richard-Ewing/careerwin)).

---

### 3. [RichardEwing.io](https://richardewing.io) - Defending AI Spend to a Skeptical CFO

Buying AI seats takes ten minutes. Explaining to a CFO or board six months later why your software bill doubled while engineering velocity stayed flat is where leaders lose trust.

**[RichardEwing.io](https://richardewing.io)** holds the live calculators, cost audits, and blunt field notes CFOs, CTOs, VPs of Engineering, and Operations Leads use to price code cleanup, inference burn, and R&D capitalization risk before another tool turns into shelfware.

- **For engineers:** Production Next.js 16 on Cloudflare Workers inside a strict 1.00M ms/day CPU cap, ephemeral HMAC Stripe checkout, and **33 written Architecture Decision Records** ([`docs/adr/README.md`](https://github.com/Richard-Ewing/Richardewing.io/blob/main/docs/adr/README.md)).

---

### For Engineers: Standalone Open-Source Tools & Live CI

Every developer package below has **0 runtime dependencies** (Node 20+), a built-in 10-second local demo, an agent-readable `llms.txt`, and passing GitHub Actions CI.

| Repository | Try It in 10 Seconds | Status |
| :--- | :--- | :--- |
| **[`agent-ship-guard`](https://github.com/Richard-Ewing/agent-ship-guard)** | Pre-commit & coding-agent Stop Hook catching leaked keys, fake `catch {}` mocks, and AI slop (`<50ms`, $0 tokens) | [![CI](https://github.com/Richard-Ewing/agent-ship-guard/actions/workflows/ci.yml/badge.svg)](https://github.com/Richard-Ewing/agent-ship-guard/actions/workflows/ci.yml) |
| **[`shadow-ats-piercer`](https://github.com/Richard-Ewing/shadow-ats-piercer)** | `npx shadow-ats-piercer --benchmark` (fixes React 18/19 & Shadow-DOM wipes for AI browser agents) | [![CI](https://github.com/Richard-Ewing/shadow-ats-piercer/actions/workflows/ci.yml/badge.svg)](https://github.com/Richard-Ewing/shadow-ats-piercer/actions/workflows/ci.yml) |
| **[`adversarial-council`](https://github.com/Richard-Ewing/adversarial-council)** | `npx adversarial-council --demo` (2ms zero-token echo-chamber killer for multi-agent LLM swarms) | [![CI](https://github.com/Richard-Ewing/adversarial-council/actions/workflows/ci.yml/badge.svg)](https://github.com/Richard-Ewing/adversarial-council/actions/workflows/ci.yml) |
| **[`exogram-sdk`](https://github.com/Richard-Ewing/exogram-sdk)** | `node benchmarks/run_v9_benchmark.mjs` / `uvx mcp-server-exogram --local` (v9.0 benchmark, Python/TS SDK & MCP) | [![CI](https://github.com/Richard-Ewing/exogram-sdk/actions/workflows/ci.yml/badge.svg)](https://github.com/Richard-Ewing/exogram-sdk/actions/workflows/ci.yml) |
| **[`exogram-protocol-rfc`](https://github.com/Richard-Ewing/exogram-protocol-rfc)** | Open specification for Biological Causal Cortex v9.0 (`RFC-0004`) & EAAP (`RFC-0001`) | Apache 2.0 · `v9.0` |
| **[`Richardewing.io`](https://github.com/Richard-Ewing/Richardewing.io)** | Production Next.js 16 + Cloudflare Workers platform and 33 ADRs | Lighthouse CI |
| **[`careerwin-mcp`](https://github.com/Richard-Ewing/careerwin-mcp)** | `npx careerwin-mcp --inspect` (MCP server for job checks and hiring panel critiques) | [![CI](https://github.com/Richard-Ewing/careerwin-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/Richard-Ewing/careerwin-mcp/actions/workflows/ci.yml) |

---

### Latest Writing

<!-- WRITING:START -->
- [The "You Have AI" 14-Day Deadline Trap](https://www.richardewing.io/blog/you-have-ai-14-day-deadline-trap) (2026-11-28)
- [Rebuilding Internal Social Permission](https://www.richardewing.io/blog/rebuilding-internal-social-permission) (2026-11-28)
- [The Death of Empire Building](https://www.richardewing.io/blog/death-of-headcount-empire-building) (2026-11-28)
- [Stop Putting AI Agents on Your Org Chart](https://www.richardewing.io/blog/stop-putting-ai-agents-on-org-chart) (2026-11-28)
- ["Mission Is the Boss" in Flatter Orgs](https://www.richardewing.io/blog/mission-is-the-boss-flatter-orgs) (2026-11-28)
<!-- WRITING:END -->

---

### Elsewhere

[LinkedIn](https://www.linkedin.com/in/richard-ewing-mba) · [YouTube (@RichardEwingAI)](https://www.youtube.com/@RichardEwingAI) · [BuiltIn](https://builtin.com/authors/richard-ewing) · [CIO.com](https://www.cio.com/author/richard-ewing/) · [The AI Economist](https://theaieconomist.beehiiv.com)
