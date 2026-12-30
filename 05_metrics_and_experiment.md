# Metrics and Experiment Plan

## 1. Core Metrics

Current baseline: 68% of beta teams stop using the AI copilot by Week 3, so current Week 3 retention is 32%.

| Metric Type | Metric | Definition | Baseline | Target | Time Window |
| :--- | :--- | :--- | :--- | :--- | :--- |
| North Star | Verified Resolution Rate | Share of refund and escalation tickets closed with a linked policy citation and zero reversals or policy mistakes | Not tracked yet (no citations or audit log) | 85% or higher | Measured weekly, checked 14 days after close |
| Activation | Day 1 First Value Under 2 Minutes | Share of new teams that upload one policy doc and review their first cited AI draft (or conflict flag) within 2 minutes of setup | Not tracked yet (manual setup takes too long) | 70% of new teams | First session on Day 1 |
| Retention | Week 3 Active Team Retention | Share of onboarded teams that actively review and log at least 5 refund or escalation tickets in Week 3 | 32% (68% drop off) | 55% or higher | End of Week 3 after signup |
| AI Guardrail 1 | Post Approval Reversal Rate | Share of tickets approved from an AI draft that later get reversed, corrected, or escalated for a wrong policy call | Not tracked yet (estimated 3% to 5% in unguarded AI tools) | Under 1% | Within 14 days of approval |
| AI Guardrail 2 | Override Rate on Single Policy Drafts | Share of drafts with one clear policy and clear proof where the lead rejects or rewrites the AI recommendation | Not tracked yet | Under 15% | Measured weekly |

I picked Verified Resolution Rate as the North Star because speed alone hurts trust in refund workflows. As seen in `01_user_research.md`, one bad call makes a lead stop using a tool entirely. Counting only tickets that are both cited and mistake free keeps growth tied to real trust.

For Guardrail 2, I specifically track overrides on clear, single policy tickets instead of all tickets. A lead overriding a conflicting policy or a cropped receipt is the system working as designed. A lead repeatedly overriding simple tickets means the AI is missing context or citing the wrong line.

## 2. Ship or Kill Rule (Shadow Mode to Assisted Review)

Promote a team from Shadow Mode to Assisted Review only if all three conditions hold over 14 consecutive days and at least 300 shadowed tickets:

- Zero silent policy misses on high stakes cases (refunds over $1,000, cropped or missing proof, and conflicting policy versions).
- Post Approval Reversal Rate equivalent (AI recommendation would have caused a wrong payout or broken rule) stays below 1%.
- At least 90% of conflicting policy tickets are flagged above the draft before the lead sends a reply.

Hold in Shadow Mode if conflict detection is between 80% and 89%, or if the simulated error rate is between 1% and 2%. Fix the policy parsing rules and re-run for another 14 days.

Kill or pause the rollout immediately if even one refund over $1,000 slips through without a manual hold flag, or if the simulated error rate goes above 2% across 300 tickets.

## 3. Staged Rollout Plan

### Hypothesis

If we replace ungrounded AI replies with upfront policy conflict flags, clickable citations, and a manual approval gate for high stakes refunds, then leads will stop worrying about hidden mistakes and Week 3 team retention will rise from 32% to at least 55%.

### Stage 1, Shadow Mode (Weeks 1 to 2)

The copilot reads incoming refund tickets and logs what it would flag, cite, or hold behind the scenes. Leads do not see or send AI drafts yet, so there is zero customer risk. We compare the AI log against the actual decisions leads made.

Exit gate: 300 tickets reviewed across pilot teams, zero missed high stakes holds, simulated error rate below 1%, and conflict flag recall at 90% or higher.

### Stage 2, Assisted Review (Weeks 3 to 4)

The copilot turns on inside the queue with conflict banners, clickable policy citations, the $1,000 approval modal, and the Audit Log. Leads still make and send every final decision manually.

Exit gate: 1,000 live assisted tickets with Post Approval Reversal Rate under 1%, single policy override rate under 15%, and Day 1 under 2 minute activation at 70% or higher.

### Stage 3, Selective Auto Approve (Post Sprint, Week 5 onward)

Only low risk, reversible, single policy tickets with complete proof can be auto drafted and approved with one click or auto queued. High stakes refunds over $1,000, conflicting policies, chargeback threats, cropped receipts, and missing policy topics are permanently excluded and never auto approve.

Exit gate to keep on: Error rate stays under 0.5% over 1,500 consecutive tickets, and Week 3 retention holds at 55% or higher.

### Sample Size Logic

For error rates, I used the simple Rule of Three for 95% confidence. When you see 0 errors in n tickets, the 95% upper bound on the true error rate is roughly 3 divided by n.

- To be 95% confident the critical error rate is under 1%, you need 3 / 0.01 = 300 tickets with zero critical errors in Shadow Mode.
- To be 95% confident the critical error rate is under 0.5% in Stage 3, you need 3 / 0.005 = 600 clean tickets minimum, so I set the Stage 3 check at 1,500 tickets to leave buffer for rare edge cases like duplicate charges or policy switches.

For Week 3 retention, going from 32% to 55% is a 23 percentage point jump. A standard two group A/B test at 95% confidence and 80% power needs about 70 teams per group, or roughly 140 teams total. If the beta pool only has 20 to 30 teams, we treat the retention number as a directional signal first, and confirm statistical significance once we hit 140 onboarded teams.
