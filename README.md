# ClearDesk

Live prototype: https://cleardesk-sankalp.vercel.app

ClearDesk is a refund and escalation review copilot for Customer Support Team Leads. It helps leads check policy citations, catch conflicting rules, and sign off on high stakes refunds without losing trust by Week 3.

## Problem

68% of B2B ops teams stop using AI workflow copilots by Week 3 because one bad mistake breaks trust, leads do not know when to double check a suggestion, and policy setup takes too long.

## What I Built

A 4 week sprint scope grounded in interviews with three event and society leads (`01_user_research.md`) and hands on teardowns of Notion AI and ChatGPT (`02_competitive_teardown.md`).

- Policy conflict detection pinned above drafts with clickable source citations
- Manual approval gate for refunds over the team's threshold (default $1,000) and unclear receipts
- Audit Log capturing the decision, cited policy, and override reason

## Repository Structure

- [01_user_research.md](./01_user_research.md)
- [02_competitive_teardown.md](./02_competitive_teardown.md)
- [03_prd_and_strategy.md](./03_prd_and_strategy.md)
- [04_usability_and_iteration.md](./04_usability_and_iteration.md)
- [05_metrics_and_experiment.md](./05_metrics_and_experiment.md)
- [prototype/](./prototype/)

## Running the Prototype Locally

```bash
cd prototype
npm install
npm run dev
```

## Deployment

Deployed on Vercel from the `prototype/` directory at https://cleardesk-sankalp.vercel.app.
