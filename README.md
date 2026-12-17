# Hi, I’m Luis Osio Chico

I’m an **AI engineer** in Colombia (UTC−5) with **3+ years in software development**. I build search tools that cite their sources and connect AI agents to APIs with Python and TypeScript.

Open to remote AI engineering roles. &nbsp; [Portfolio](https://luisosio.dev) &nbsp; | &nbsp; [LinkedIn](https://www.linkedin.com/in/losiochico/) &nbsp; | &nbsp; [Email](mailto:osiochico@gmail.com)

## A real paper, the wrong plant

I built [**Supplements RAG**](https://github.com/LOsioChico/supplements-rag) to search over 17,000 PubMed abstracts. When I asked about arnica, the system cited a paper on *Artemisia annua*. The study covered the right condition but a different plant.

I added a check for the substance each paper actually studied. I also found the same mistake in my evaluation data. Some examples marked as correct only matched the condition.

[Read the test](https://github.com/LOsioChico/supplements-rag/blob/6876cecaa52dbf5a039300cc4383a696d8d37c02/tests/test_extract.py#L107-L134) &nbsp; | &nbsp; [Results on 199 questions](https://github.com/LOsioChico/supplements-rag/blob/main/evals/README.md#held-out-measurement--the-anti-overfit-check)

<details>
<summary>Watch the system decline a question it can’t support</summary>

<img src="assets/banner.svg" width="100%" alt="Terminal demo of a supplement search that returns no answer when the studies do not support the claim" />

[Try Supplements RAG](https://luisosio.dev/work/supplements-rag) &nbsp; | &nbsp; [Read the write-up](https://dev.to/losiochico1/i-built-a-rag-that-refuses-to-answer-and-measured-when-it-should-1ag)

</details>

## Where I’ve worked

### TXEN

**AI Engineer**, previously Full-Stack Engineer<br>December 2025 – Present

I started with a web app for accountants, then moved into AI engineering across two products.

- **Péntica** helps accountants manage municipal taxes in Colombia. I combined keyword and vector search in a RAG service built with Python and FastAPI. Each answer links to the exact article in the local tax regulations.
- **Doru** helps veterinarians keep clinical records. I worked on turning consultation audio into draft notes and used Pydantic to check the fields before a veterinarian reviewed them.

### Nord Tech

**Software Engineer**, promoted from Junior Software Engineer<br>2024 – 2025

Before upgrading 100+ API endpoints on AWS Lambda, I wrote the first automated tests for a lending app’s most important routes. After my promotion, I reviewed code for two junior developers.

## Other projects

- [**Ask the File**](https://luisosio.dev/work/ask-the-file) answers questions about my work. Each claim links back to a source.
- [**mdingest**](https://github.com/LOsioChico/mdingest) converts articles to Markdown. Its API, CLI and Model Context Protocol (MCP) server share one TypeScript codebase.
- [**italki-cli**](https://github.com/LOsioChico/italki-cli) lets an AI assistant compare English tutors by price and find lessons that fit my schedule.

<details>
<summary>Developer links and project status</summary>

[Profile JSON](https://luisosio.dev/v1/me.json) &nbsp; | &nbsp; [LLM index](https://luisosio.dev/llms.txt) &nbsp; | &nbsp; `MCP https://luisosio.dev/v1/mcp`

<!-- now:start -->
> _auto-updated daily by CI_
>
> mdingest api: **v1 · live** · last public push: **[LOsioChico](https://github.com/LOsioChico/LOsioChico)** · pulse 2026-12-17
<!-- now:end -->

</details>
