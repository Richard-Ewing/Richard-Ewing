# Richard Ewing

Seattle, WA · [richardewing.io](https://richardewing.io) · [exogram.ai](https://exogram.ai) · [careerwin.ai](https://careerwin.ai)

Most AI tools make people do cleanup work they never asked for. You close a chat tab and have to re-explain your job all over again. Resume bots invent fake numbers you have to defend awkwardly in an interview, then Workday wipes your form when you hit submit. Finance teams keep signing six-figure software renewals while nobody can show whether engineering got faster or inference bills just ate the margin.

I build live software and open-source tools to fix those three messes.

---

### What I Actually Build

#### [Exogram.ai](https://exogram.ai) - One Personal Memory Across Every AI You Use
Switch from ChatGPT to Claude to Gemini and you spend the first ten minutes re-explaining who you work with, what broke last week, and what you are trying to finish. Paste private notes into random chat windows and you lose track of where that context went.

Exogram gives you one encrypted personal memory and workspace across work, people, and home life. Connect ChatGPT, Claude, Gemini, or your desktop screen to the same living memory you own. Answers come back as editable checklists, drafts, and decision tables instead of walls of dead text, and nothing gets sent or changed until you click approve (with one-click undo if the AI guesses wrong).

- **Under the hood (Dec 2026):** Gemini 4 Hydrogen and Neon routing with a trained decision router, live screen stream and desktop companion, encrypted multi-hop personal memory graph, strict PII stripping before public web subtasks, Jan 2027 safety and 18+ gates, and sub-millisecond action checks.
- **Open-source code and spec:** [`exogram-protocol-rfc`](https://github.com/Richard-Ewing/exogram-protocol-rfc) (MIT spec) · [`exogram-sdk`](https://github.com/Richard-Ewing/exogram-sdk) (`pip install exogram`, `uvx mcp-server-exogram --local`).

#### [CareerWin.ai](https://careerwin.ai) - Honest Job Applications That Do Not Break Mid-Form
Generic AI resume writers stuff made-up percentages into your history, turn an ICU Charge Nurse or fleet mechanic into a Silicon Valley product manager, and fail quietly the second Workday or iCIMS resets a controlled form input.

CareerWin (`v0.2.594` Web, `v5.3.4` Chrome Extension) starts from what you actually did. Drop in your old resume, answer short plain-English questions where proof is thin, and export a clean 1-to-2 page PDF, Word `.docx`, and matching LinkedIn profile with zero invented employers or metrics. Before you apply, a blunt 4-person hiring panel picks holes in your draft so you fix weak spots before a real recruiter sees them. When you do apply, the Chrome extension fills stubborn Workday, Greenhouse, Lever, Ashby, and iCIMS portals (including embedded iframes) without wiping your answers on submit. Built across 23 real job families: hospital nursing, skilled trades, military veterans, accounting, operations, and software.

- **Open-source code:** [`careerwin`](https://github.com/Richard-Ewing/careerwin) (walkthrough) · [`shadow-ats-piercer`](https://github.com/Richard-Ewing/shadow-ats-piercer) (`npx shadow-ats-piercer`) · [`adversarial-council`](https://github.com/Richard-Ewing/adversarial-council) (`npx adversarial-council`) · [`careerwin-mcp`](https://github.com/Richard-Ewing/careerwin-mcp) (`npx careerwin-mcp`).

#### [RichardEwing.io](https://richardewing.io) - Math for CFOs, CTOs, and Engineering Leaders
Buying AI seats is easy. Proving to a CFO or board whether those seats lowered cost per feature or just multiplied code cleanup is harder.

RichardEwing.io holds the interactive calculators, cost audits, and field notes I use with CFOs, CTOs, VPs of Engineering, and Operations Leads to price technical debt, inference burn, and R&D capitalization risk. The production site runs on Next.js 16 and Cloudflare Workers inside a hard 1.00M ms/day CPU cap, with every major edge, caching, security, and billing trade-off written down in **33 Architecture Decision Records** ([`docs/adr/README.md`](https://github.com/Richard-Ewing/Richardewing.io/blob/main/docs/adr/README.md)).

---

### Open-Source Packages & Specs

| Repository | Try It / Read It | CI / License |
| :--- | :--- | :--- |
| [`exogram-protocol-rfc`](https://github.com/Richard-Ewing/exogram-protocol-rfc) | Open spec for personal AI memory, privacy tiers, and action approval | MIT |
| [`exogram-sdk`](https://github.com/Richard-Ewing/exogram-sdk) | `pip install exogram` / `uvx mcp-server-exogram --local` | [![CI](https://github.com/Richard-Ewing/exogram-sdk/actions/workflows/ci.yml/badge.svg)](https://github.com/Richard-Ewing/exogram-sdk/actions/workflows/ci.yml) |
| [`Richardewing.io`](https://github.com/Richard-Ewing/Richardewing.io) | Live Next.js 16 + Cloudflare Workers platform and 33 ADRs | Lighthouse CI |
| [`shadow-ats-piercer`](https://github.com/Richard-Ewing/shadow-ats-piercer) | `npx shadow-ats-piercer` (Shadow-DOM + React 18/19 Fiber inputs) | [![CI](https://github.com/Richard-Ewing/shadow-ats-piercer/actions/workflows/ci.yml/badge.svg)](https://github.com/Richard-Ewing/shadow-ats-piercer/actions/workflows/ci.yml) |
| [`adversarial-council`](https://github.com/Richard-Ewing/adversarial-council) | `npx adversarial-council` (2ms echo-chamber check for AI panels) | [![CI](https://github.com/Richard-Ewing/adversarial-council/actions/workflows/ci.yml/badge.svg)](https://github.com/Richard-Ewing/adversarial-council/actions/workflows/ci.yml) |
| [`careerwin-mcp`](https://github.com/Richard-Ewing/careerwin-mcp) | `npx careerwin-mcp` (MCP server for 23 job families and ATS checks) | [![CI](https://github.com/Richard-Ewing/careerwin-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/Richard-Ewing/careerwin-mcp/actions/workflows/ci.yml) |

---

### Latest Writing

<!-- WRITING:START -->
- [THE FULL WEEK IN AI: WHAT ACTUALLY CHANGED.](https://theaieconomist.beehiiv.com/p/the-full-week-in-ai-what-actually-changed) (2026-10-09)
- [AI Founder Post-Mortem: 3 Failed Builds and Lessons Learned](https://theaieconomist.beehiiv.com/p/ai-founder-post-mortem-3-failed-builds-and-lessons-learned) (2026-09-25)
- [The AI Economist: Product Strategy When Build Costs Drop](https://theaieconomist.beehiiv.com/p/the-ai-economist-product-strategy-when-build-costs-drop-282c) (2026-09-18)
- [Solving AI Engineering Bottlenecks: A Leadership Guide](https://theaieconomist.beehiiv.com/p/solving-ai-engineering-bottlenecks-a-leadership-guide) (2026-09-11)
- [The Software Factory Is Running 24/7 (And Nobody Wants the Output)](https://theaieconomist.beehiiv.com/p/the-software-factory-is-running-24-7-and-nobody-wants-the-output-c01a) (2026-09-07)
<!-- WRITING:END -->

---

### Elsewhere

[LinkedIn](https://www.linkedin.com/in/richard-ewing-mba) · [YouTube (@RichardEwingAI)](https://www.youtube.com/@RichardEwingAI) · [BuiltIn](https://builtin.com/authors/richard-ewing) · [CIO.com](https://www.cio.com/author/richard-ewing/) · [The AI Economist](https://theaieconomist.beehiiv.com)
