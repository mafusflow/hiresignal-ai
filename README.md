# HireSignal AI

**Recruitment lead intelligence & business development automation for Germany.**

An independent portfolio engineering project by **MafusFlow**. HireSignal AI addresses repetitive vacancy research, duplicate records, decision-maker research, inconsistent qualification and manual outreach preparation.

## Try the demonstration

Visit the [client-facing portfolio](https://mafusflow.github.io/hiresignal-ai/) or open the [interactive demonstration](https://mafusflow.github.io/hiresignal-ai/demo.html) directly. For offline use, download and open [demo.html](demo.html). The walkthrough uses synthetic QA data and makes no external API calls. Read the [case study](docs/case-study.md) for the project overview.

## Visual showcase

[Browse the nine-image project gallery](https://mafusflow.github.io/hiresignal-ai/#gallery). Presentation-styled visuals are based on development screenshots and are not raw audit evidence; sensitive account details are concealed. The Clay starter table illustrates enrichment, not live HireSignal AI lead results.

![Development workspace inventory](assets/gallery/inventory.webp)

The [narrated video showcase](https://mafusflow.github.io/hiresignal-ai/#video) provides a web-optimized 720p edition. Eleven binary parts are reassembled and checked against the full MP4 SHA-256 before playback. Audio is copied without re-encoding.

## Architecture

```mermaid
flowchart LR
 A[WF01 Orchestrator] --> B[WF02 Discovery]
 B --> C[WF03 Normalize]
 C --> D[WF04 Dedup]
 D --> E[WF05 Contacts]
 E --> F[WF06 Score]
 F --> G[WF07 Draft only]
 G --> H[WF08 Storage]
 H --> I[WF09 Ops]
```

| Module | Purpose |
| --- | --- |
| WF01 | Controlled orchestration and release gates |
| WF02 | Approved-source vacancy discovery |
| WF03 | Normalize and validate source data |
| WF04 | Detect duplicate identities and prevent replay |
| WF05 | Contact enrichment architecture for Clay |
| WF06 | Evidence-based 100-point qualification and OpenAI integration architecture |
| WF07 | Personalized email and phone drafts; no automated delivery |
| WF08 | Structured storage and reporting |
| WF09 | Monitoring, audit and controlled recovery |

Technology: n8n, PostgreSQL/Supabase, Google Sheets, Personio source architecture, Clay and OpenAI integration architecture.

## Engineering evidence

- Nine core modules exercised in an integrated synthetic demonstration.
- 204 workflows shown in the development workspace inventory; not 204 deployed production workflows.
- 23 selected inactive workflow exports archived, containing 1,002 top-level nodes.
- 95 source-compliance QA assertion instances and 45 security-remediation assertion instances passed within their recorded scopes; these are not a legal compliance certification.
- 100 qualified leads/day is a design target, not measured production throughput.

See [validation scope and release conditions](docs/validation.md).

## Repository scope

This repository publishes a static portfolio walkthrough and public documentation, not a live recruitment service or turnkey n8n installation. The private technical handover, workflow exports containing environment references, database backups, personal records, credentials and live provider configuration are intentionally excluded. No emails are sent by this demonstration.

## Hosting

This static site requires no build or server. For GitHub Pages, select the `main` branch and root directory in Settings → Pages. Live automation deployment is separate and requires authorized source access, provider integration, incident review and production acceptance.
