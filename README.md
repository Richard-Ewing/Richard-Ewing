# Richard Ewing

Seattle, WA · [richardewing.io](https://richardewing.io) · [exogram.ai](https://exogram.ai) · [careerwin.ai](https://careerwin.ai)

Most people using AI end up babysitting tabs and doing cleanup they never signed up for. Paying $80 a month across four chatbots that forget what you told them yesterday and dump 2,000-word walls of text. Resume tools that invent fake percentages you have to defend in an interview, then break when Workday wipes your form on submit. Finance teams signing six-figure AI renewals while nobody can show a CFO whether engineering got faster or token burn ate the margin.

I build live software and open-source tools to fix those three messes.

---

### What I Actually Build

#### [Exogram.ai](https://exogram.ai) - A Complete Conversational AI Built to Replace Tab-Switching
Most people first hear about Exogram as a memory tool. Memory is only one layer. Exogram is a full conversational AI and multi-agent workspace built to replace paying $60 to $100+ a month across ChatGPT, Claude, Gemini, Perplexity, and Grok.

- **16 AI providers under one roof:** Talk in one chat; the auto router picks the right model per turn (including Gemini 4 Hydrogen and Neon) over one shared context.
- **3-stage parallel agent swarms:** Specialist agents run in parallel without credit-burning loops, keeping private vault facts on zero-data-retention routes while public scouts pull live prices and citations.
- **30+ interactive Living Tiles & One-Shot Runbooks:** Instead of trapping you in 20 clarifying questions and walls of dead text, Exogram builds working runbooks, decision tables, checklists, and drafts beside chat in Turn 1.
- **5-layer permanent learning brain:** Tell it once that a meeting moved or a preference changed and it sticks permanently across Work, Social, and Home (zero manual `CLAUDE.md` glue), while Ready For You stages briefings before you open chat.
- **Live screen, voice & Mac/Windows Desktop Companion:** Share a browser window with zero install for live voice help and on-screen Guide arrows, or pair the Mac/Windows companion with `Approve Step` safety (`$0` Free Forever or `$19/mo` Pro).
- **Open-source spec & optional IDE bridge:** [`exogram-protocol-rfc`](https://github.com/Richard-Ewing/exogram-protocol-rfc) (MIT spec) · [`exogram-sdk`](https://github.com/Richard-Ewing/exogram-sdk) (`pip install exogram`, `uvx mcp-server-exogram --local`).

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
| [`exogram-protocol-rfc`](https://github.com/Richard-Ewing/exogram-protocol-rfc) | Open MIT spec behind Exogram.ai (16-model conversational AI + swarms + desktop safety) | MIT |
| [`exogram-sdk`](https://github.com/Richard-Ewing/exogram-sdk) | `pip install exogram` / `uvx mcp-server-exogram --local` (optional SDK and MCP bridge) | [![CI](https://github.com/Richard-Ewing/exogram-sdk/actions/workflows/ci.yml/badge.svg)](https://github.com/Richard-Ewing/exogram-sdk/actions/workflows/ci.yml) |
| [`Richardewing.io`](https://github.com/Richard-Ewing/Richardewing.io) | Live Next.js 16 + Cloudflare Workers platform and 33 ADRs | Lighthouse CI |
| [`shadow-ats-piercer`](https://github.com/Richard-Ewing/shadow-ats-piercer) | `npx shadow-ats-piercer` (Shadow-DOM + React 18/19 Fiber inputs) | [![CI](https://github.com/Richard-Ewing/shadow-ats-piercer/actions/workflows/ci.yml/badge.svg)](https://github.com/Richard-Ewing/shadow-ats-piercer/actions/workflows/ci.yml) |
| [`adversarial-council`](https://github.com/Richard-Ewing/adversarial-council) | `npx adversarial-council` (2ms echo-chamber check for AI panels) | [![CI](https://github.com/Richard-Ewing/adversarial-council/actions/workflows/ci.yml/badge.svg)](https://github.com/Richard-Ewing/adversarial-council/actions/workflows/ci.yml) |
| [`careerwin-mcp`](https://github.com/Richard-Ewing/careerwin-mcp) | `npx careerwin-mcp` (MCP server for 23 job families and ATS checks) | [![CI](https://github.com/Richard-Ewing/careerwin-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/Richard-Ewing/careerwin-mcp/actions/workflows/ci.yml) |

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
