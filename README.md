# Richard Ewing

Seattle, WA · [richardewing.io](https://richardewing.io) · [exogram.ai](https://exogram.ai) · [careerwin.ai](https://careerwin.ai) · [LinkedIn](https://www.linkedin.com/in/richard-ewing-mba) · [YouTube](https://www.youtube.com/@RichardEwingAI)

Most software leaves you doing the cleanup yourself. I build tools for the problems that follow, and I write about the hidden bills companies find six months after buying AI.

### What I Build

- **[Exogram](https://exogram.ai)** - You shouldn't pay $80 a month across four chatbots just to re-explain your life every Monday morning. Exogram is one calm chat that remembers your work, your people, and your home schedule, builds real drafts beside the chat, and asks before sending anything. ([protocol](https://github.com/Richard-Ewing/exogram-protocol-rfc) · [SDK](https://github.com/Richard-Ewing/exogram-sdk) · [benchmark report](https://github.com/Richard-Ewing/exogram-sdk/blob/main/benchmarks/BENCHMARK_REPORT_V9.md))
- **[CareerWin](https://careerwin.ai)** - Sending 40 applications and hearing silence breaks people down, and AI resume writers make it worse by making up fake numbers you can't defend in an interview. CareerWin builds strictly from work you actually did, catches LinkedIn date mismatches before background checks do, and gives you blunt feedback from a 4-person hiring panel before you apply. ([Chrome extension](https://chromewebstore.google.com/detail/careerwin-ai-job-applicat/hndikjplphkgdhlkhhflflmfeefkgeaa) · [code](https://github.com/Richard-Ewing/careerwin))
- **[RichardEwing.io](https://richardewing.io)** - Buying AI seats takes ten minutes. Explaining to a skeptical CFO six months later why your software bill doubled while real work stayed flat is where leaders lose trust. Free cost calculators and blunt field notes for CEOs, CFOs, and team leads. ([33 written decisions](https://github.com/Richard-Ewing/Richardewing.io/blob/main/docs/adr/README.md))

### Flagship Architecture: Exogram v9.0

**AI Memory · Reasoning · Execution Control** (`RFC-0001..0004`): combines seven biologically inspired computational memory and reasoning mechanisms with a deterministic pre-execution control gate.

| Layer | What It Does | Verification & Code |
| :--- | :--- | :--- |
| **Memory** | Bi-temporal, provenance-linked graph and vector state across Work, People, and Life | [`RFC-0001`](https://github.com/Richard-Ewing/exogram-protocol-rfc/blob/main/0001-exogram-protocol-specification.md) · [`RFC-0004`](https://github.com/Richard-Ewing/exogram-protocol-rfc/blob/main/rfcs/0004-biological-causal-neural-cortex-v9.md) |
| **Reasoning** | Directional causal edges, sparse competition, inhibitory supersession, multi-hop credit, counterfactual cuts, `AS OF` replay, prospective triggers | [`RFC-0004`](https://github.com/Richard-Ewing/exogram-protocol-rfc/blob/main/rfcs/0004-biological-causal-neural-cortex-v9.md) |
| **Governance** | Deterministic outbound disclosure veto plus SHA-256 `state_hash` action authorization | [`RFC-0001..0004`](https://github.com/Richard-Ewing/exogram-protocol-rfc) |
| **Verification** | 75-check local specification benchmark (`50/50` positive, `25/25` negative controls, 2 executed baselines, zero API keys) | [`exogram-sdk`](https://github.com/Richard-Ewing/exogram-sdk) · [`BENCHMARK_REPORT_V9.md`](https://github.com/Richard-Ewing/exogram-sdk/blob/main/benchmarks/BENCHMARK_REPORT_V9.md) |

### Selected Writing

Published **11** times in [CIO.com](https://www.cio.com/author/richard-ewing/) and **17** times in [Built In](https://builtin.com/authors/richard-ewing), plus [Mind the Product](https://www.mindtheproduct.com/the-3-financial-metrics-every-pm-needs-on-their-scorecard/), [HackerNoon](https://hackernoon.com/the-best-ai-product-i-ever-led-had-zero-customers), and **75** issues of [The AI Economist](https://theaieconomist.beehiiv.com). Full archive at [richardewing.io/research](https://www.richardewing.io/research).

- [I Audited an Award-Winning AI Project. The Case Study Left Out the Cloud Bill](https://www.cio.com/article/4232005/i-audited-an-award-winning-ai-project-the-case-study-left-out-the-cloud-bill.html) · *CIO.com*
- [Your AI Agent May Have Made the Decision, but Your Company Owns the Risk](https://www.cio.com/article/4223955/your-ai-agent-may-have-made-the-decision-but-your-company-owns-the-risk.html) · *CIO.com*
- [Testing AI Agents As Task Assistants](https://builtin.com/articles/ai-agents-to-do-list) · *Built In*
- [Is Anything Standing Between Your AI Agent and Your Database?](https://builtin.com/articles/ai-agent-security-gates) · *Built In*
- [The 3 Financial Metrics Every PM Needs on Their Scorecard](https://www.mindtheproduct.com/the-3-financial-metrics-every-pm-needs-on-their-scorecard/) · *Mind the Product*
- [The Best AI Product I Ever Led Had Zero Customers](https://hackernoon.com/the-best-ai-product-i-ever-led-had-zero-customers) · *HackerNoon*

### Latest on [richardewing.io](https://www.richardewing.io/blog)

<!-- WRITING:START -->
- [The "You Have AI" 14-Day Deadline Trap](https://www.richardewing.io/blog/you-have-ai-14-day-deadline-trap) (2026-11-28)
- [Rebuilding Internal Social Permission](https://www.richardewing.io/blog/rebuilding-internal-social-permission) (2026-11-28)
- [The Death of Empire Building](https://www.richardewing.io/blog/death-of-headcount-empire-building) (2026-11-28)
- [Stop Putting AI Agents on Your Org Chart](https://www.richardewing.io/blog/stop-putting-ai-agents-on-org-chart) (2026-11-28)
- ["Mission Is the Boss" in Flatter Orgs](https://www.richardewing.io/blog/mission-is-the-boss-flatter-orgs) (2026-11-28)
<!-- WRITING:END -->
