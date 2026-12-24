<img src="assets/banner.svg" width="100%" alt="terminal: a RAG abstains on a question the evidence can't back" />

# Luis Osio Chico

**AI engineer** · Colombia (UTC-5) · 3+ years in software development · open to remote

I build AI systems that cite their sources or say when the evidence falls short. [See my assistant answer “What’s Luis’s stack?”](https://luisosio.dev/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=ask-the-file#ask-the-file-demo)

## see it refuse

```bash
curl -N "https://luisosio.dev/sr/v1/ask?q=does+ashwagandha+help+sleep"

# Compare the result with a question that has supporting studies.
curl -N "https://luisosio.dev/sr/v1/ask?q=does+creatine+help+build+muscle"
```

My first filter kept 4,026 questions. For **2,080 of them (52%)**, [a second check](https://github.com/LOsioChico/supplements-rag/blob/main/evals/README.md#semantic-verification-vllm_sr_api_key-python-evalsverifypy---repropose) found that none of the suggested papers supported an answer. So I check each claim against the paper it cites.

```text
     ┌─ eval admission · how I split the test questions ────────┐
     │  collected                                       5,569   │
     │  ├─ rejected                                     1,543   │
     │  │  ├─ keyword hit, label said “insufficient”    1,445   │
     │  │  └─ no match above the search threshold          98   │
     │  └─ admitted                                     4,026   │
     ├──────────────────────────────────────────────────────────┤
     │  tuning set · 120 sampled + 6 written by hand      126   │
     │  held-out set · used only for testing              199   │
     └──────────────────────────────────────────────────────────┘
```

[How I build the test sets](https://github.com/LOsioChico/supplements-rag/blob/main/evals/README.md#layout) · [Tuning set](https://github.com/LOsioChico/supplements-rag/blob/main/evals/golden.jsonl) · [Held-out set](https://github.com/LOsioChico/supplements-rag/blob/main/evals/heldout.jsonl)

```text
        question ──▶ gate ──▶ retrieve ──▶ verify, claim by claim
                       │     BM25+dense    every claim needs
                       │     RRF-fused     its PMID, ≥0.7
                       │                       │
        injection · advice · unrelated   ┌────┴────┐
        ──────────────▶ refuse · decline ▼         ▼
                                 ┌──────────┐ ┌───────────┐
                                 │  cited   │ │  abstain  │
                                 │  answer  │ │ by design │
                                 └──────────┘ └───────────┘
```

## systems

| | what it does | status |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [**supplements-rag**](https://github.com/LOsioChico/supplements-rag) | Searches over 17,000 PubMed abstracts. [Check an answer against the paper](https://luisosio.dev/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=supplements-rag#evaluation). | [![supplements api](https://img.shields.io/website?url=https%3A%2F%2Fluisosio.dev%2Fsr%2Fv1%2Fping&up_message=live&down_message=down&style=flat-square&label=api&cacheSeconds=900)](https://luisosio.dev/sr/v1/ping) |
| [**mdingest**](https://github.com/LOsioChico/mdingest) | Turns articles into clean Markdown via REST, CLI or MCP. [Try an article](https://luisosio.dev/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=mdingest#mdingest-demo). | [![mdingest api](https://img.shields.io/website?url=https%3A%2F%2Fmdingest.knightker.workers.dev%2Fv1&up_message=live&down_message=down&style=flat-square&label=api&cacheSeconds=900)](https://mdingest.knightker.workers.dev/v1) |
| [**italki-cli**](https://github.com/LOsioChico/italki-cli) | Compares tutors, prices and lesson times. [Replay my search](https://luisosio.dev/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=italki-cli#italki-cli-demo). | [![last commit](https://img.shields.io/github/last-commit/LOsioChico/italki-cli?style=flat-square&label=updated)](https://github.com/LOsioChico/italki-cli) |

```bash
curl -fsSG "https://mdingest.knightker.workers.dev/v1/devto" \
  --data-urlencode "url=https://dev.to/nestjs/nestjs-production-checklist-17-checks-before-you-deploy-1d0j"
```

## read me like one too

You can read my portfolio as JSON or Markdown, or connect your AI assistant over MCP.

```bash
curl -fsSL https://luisosio.dev/v1/me.json                  # profile
curl -fsSL https://luisosio.dev/llms.txt                    # reading list for LLMs
curl -fsSL https://luisosio.dev/.well-known/ai-catalog.json  # agent capabilities
```

You can also connect an MCP client directly to my portfolio.

```json
{ "mcpServers": { "luis-osio": { "url": "https://luisosio.dev/v1/mcp" } } }
```

## track record

- **TXEN** · Dec 2025 – present. I started as a full-stack developer and became an AI engineer. I helped build Péntica’s tax search, which shows Colombian accountants the exact rule behind each answer. For Doru, I worked on a tool that turns recorded visits into draft notes for veterinarians.
- **Nord Tech** · I upgraded 100+ API endpoints for a lending app on AWS Lambda. After my promotion, I reviewed code for two junior developers.
- **Open source** · I clarified [when a NestJS cache miss returns `undefined`](https://github.com/nestjs/docs.nestjs.com/pull/3415). I also fixed [Portkey’s Node.js example](https://github.com/Portkey-AI/gateway/pull/387) and [a loop in Scala’s guide for JavaScript developers](https://github.com/scala/docs.scala-lang/pull/3038).

## numbers

```text
┌──────────────┬──────────────┬────────────────┬──────────────┐
│   ~$0.0007   │   ~150 ms    │     1,103      │  <12 months  │
├──────────────┼──────────────┼────────────────┼──────────────┤
│ one RAG run  │ to load the  │ municipalities │ from junior  │
│   with 61    │ company list │   in the tax   │ to software  │
│ model calls  │ (was 5–8 s)  │   migration    │   engineer   │
└──────────────┴──────────────┴────────────────┴──────────────┘
```

_The [sample run](https://github.com/LOsioChico/supplements-rag#what-a-question-looks-like) includes its call count and estimated cost._ [View my CV](https://luisosio.dev/cv.pdf)

## now

- [Ask the File](https://luisosio.dev/?utm_source=github&utm_medium=referral&utm_campaign=readme&utm_content=ask-the-file#ask-the-file) answers questions about my work and shows where each answer came from.
- I'm open to remote AI engineering, backend and full-stack roles in US and Latin American time zones.

<!-- now:start -->
> _auto-updated daily by CI_
>
> mdingest api: **v1 · live** · last project push: **[supplements-rag](https://github.com/LOsioChico/supplements-rag)** · pulse 2026-12-24
<!-- now:end -->

## how i work

I asked about arnica. The system cited a paper on *Artemisia annua*, a different plant. I added a check for the substance named in the question. [Run the offline test to see when the wrong paper still gets through.](https://github.com/LOsioChico/supplements-rag#check-a-source-offline)

I use Python and FastAPI for AI services and TypeScript for the tools my agents call.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=py%2Cfastapi%2Cts%2Creact%2Cnodejs%2Cpostgres%2Caws%2Ccloudflare%2Cdocker%2Cbun%2Castro%2Credis&theme=dark" />
  <img src="https://skillicons.dev/icons?i=py%2Cfastapi%2Cts%2Creact%2Cnodejs%2Cpostgres%2Caws%2Ccloudflare%2Cdocker%2Cbun%2Castro%2Credis&theme=light" alt="Python, FastAPI, TypeScript, React, Node.js, PostgreSQL, AWS, Cloudflare, Docker, Bun, Astro, Redis" />
</picture>

<sub>[luisosio.dev](https://luisosio.dev/?utm_source=github&utm_medium=referral&utm_campaign=readme#work) · [osiochico@gmail.com](mailto:osiochico@gmail.com) · [linkedin](https://linkedin.com/in/losiochico) · [dev.to](https://dev.to/losiochico1) · es native, en B2</sub>
