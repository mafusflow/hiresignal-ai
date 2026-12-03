# HireSignal AI — independent case study

Germany-focused recruitment lead intelligence and business development automation by MafusFlow.

## Executive overview

Recruitment agencies need a repeatable way to identify hiring companies, prioritize relevant vacancies, avoid duplicate outreach and prepare evidence-based business development drafts. Manual research creates fragmented records and inconsistent qualification.

HireSignal AI is an independent client-style portfolio implementation built with n8n, Personio-compatible vacancy parsing, Supabase, Google Sheets, a simulated Clay contact adapter and structured scoring and drafting controls. It is designed for draft-only operation.

## Architecture

The nine modules coordinate orchestration, discovery, normalization, deduplication, contact research, scoring, drafting, storage and operations. Supabase supports evidence, policies, audit and recovery controls. Sheets provides settings, a source registry and bounded QA reporting. Provider dispatch and outbound communications remain disabled.

## Observed synthetic QA — 3 December 2026

| Metric | Result |
| --- | --- |
| Modules demonstrated | 9/9 |
| Synthetic XML feeds | 3 |
| Vacancies mapped | 4 |
| Held or excluded | 3 |
| Research-only candidates | 1 |
| Real accepted leads | 0 |
| Observed integrated run | 10.341 seconds |
| Outbound messages or calls | 0 |
| Variable provider API cost | $0 |

Example: Synthetic Company A, Cloud Engineer, Berlin. Score 55/100; Research / HOLD; mock IT Director role. Contact verification is missing. No message is approved for sending.

## Quality evidence

- 95/95 source compliance assertion instances (including repeated tests).
- 45/45 security remediation assertion instances within their recorded scopes.
- Controlled QA Sheets removal: eight target rows cleared, four held rows preserved, and temporary tab removed.
- Scoped isolated recovery: 15 workflow imports and 11 schema fingerprint categories matched.
- Final archive: 23 inactive workflow exports, 1,002 top-level nodes; not a full restore rehearsal.

## Acceptance boundary

Live commercial acquisition, actual Clay/OpenAI performance, production throughput and production readiness are not established. Commercial source permission, removal coverage, controller/processor/hosting approvals, incident disposition, scheduling and production acceptance remain outstanding. The 100 qualified leads/day figure is a design target. No claim is made that a real client commissioned or accepted this independent project.

Read [validation and release scope](validation.md). The private technical evidence is retained separately.
