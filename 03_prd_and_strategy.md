# PRD and Strategy

## 1. Target Segment and Core Job

The sharpest target segment is Customer Support Team Leads at B2B companies who handle refund requests, policy exceptions, and escalated tickets every day. They are the people whose name is on the mistake when a wrong refund goes out or a customer gets told the wrong rule.

Their main job to be done is to approve, reject, or escalate tricky refund tickets quickly without accidentally breaking policy or taking the blame for a bad call.

Right now, 68% of B2B ops teams stop using AI copilots by Week 3 because one bad mistake ruins trust, leads do not know when they need to double check the AI, and setting up policies takes too long.

## 2. 4 Week Sprint Scope

With 1 AI Engineer and 1 Full Stack Engineer for one 4 week sprint, we will ship exactly three features that directly fix the Week 3 drop off.

### Policy Conflict Detection and Clickable Citations

Before drafting any reply, the AI checks uploaded policy documents for clashing rules and puts a clear warning banner above the draft whenever two rules disagree. Every suggested decision links directly to the exact policy line it came from so a lead can open and verify it in seconds.

In `01_user_research.md`, all three leads said they double check work manually because their name is on the mistake, and rules were not the same everywhere (strict no refund website payments versus manual lists, locked deadlines, and cash or UPI mix ups). In `02_competitive_teardown.md`, both Notion AI and ChatGPT quietly picked the 2026 policy on the $420 ticket without warning that it clashed with the 2025 rule, and ChatGPT buried its assumption below the email draft where a busy lead would miss it.

### Approval Gate for High Stakes Actions

Any irreversible or high stakes action, such as issuing a refund over $1,000, replying to a ticket with unclear proof, or promising an escalation, stays locked behind a manual lead confirmation step. The draft also blocks claims like "I escalated this" or "refund guaranteed" unless a lead actually triggers the action.

In `01_user_research.md`, the biggest risk was approving the wrong action, not doing math. One bad same day cancellation made Participant 1 stop taking event roles entirely, which mirrors why support teams quit an AI tool after one major miss. In `02_competitive_teardown.md`, ChatGPT promised a $1,450 refund once verified and claimed it had already escalated the case to Billing even though it could not check records or create a ticket.

### Lightweight Audit Log with Override Tracking

Every ticket decision saves the ticket summary, the cited policy version, the AI suggestion, who approved or changed it, and a one line reason if the lead overrode the AI. This gives teams an instant record without complex setup.

In `01_user_research.md`, leads checked everything themselves because they needed to protect themselves if something went wrong. In `02_competitive_teardown.md`, neither Notion AI nor ChatGPT offered escalation tracking or any audit trail for the $1,450 duplicate charge claim.

## 3. Anti Roadmap

These four attractive features are intentionally cut from the 4 week sprint.

### Full Auto Refunds

Cut because of user evidence and risk. Two of the three leads in `01_user_research.md` run strict no refund policies, and the third runs into locked deadlines and cash versus UPI mismatches. Automatically sending money before trust is earned risks the exact one bad mistake that causes Week 3 churn.

### Confidence Score Display and Tuning Dashboard

Cut because of user evidence. My research in `01_user_research.md` invalidated the idea that showing a number like 95% confidence makes leads trust the AI. Leads still check manually because a percentage does not protect them from blame, while a clickable policy source does.

### Live Payment Gateway and Billing Sync

Cut because of engineering effort. Connecting directly to Stripe, UPI, or internal billing databases would consume most of a 4 week sprint for 2 engineers and delay fixing the core trust and setup problem. Manual receipt checks plus an approval gate solve the immediate risk first.

### Automated Chargeback Dispute Replies

Cut because of risk and effort. In `02_competitive_teardown.md`, both Notion AI and ChatGPT ignored the customer's chargeback threat on the $420 ticket. Drafting legal or financial dispute commitments automatically carries too much downside for a small team. For this sprint, the copilot flags the threat and routes it to a lead.

## 4. AI Failure Matrix

| Situation | UX Pattern | Exact Microcopy | Fallback | Feedback Signal Captured |
| :--- | :--- | :--- | :--- | :--- |
| Low confidence or unclear input (half unreadable receipt) | Amber warning banner above draft and disabled approve button | Proof is unclear. Transaction ID is missing on the cropped receipt. Ask for the full receipt before approving. Button says Request clear receipt | Route ticket to manual review queue with a template asking for date and transaction ID | Ticket tagged unclear proof and logged if lead manually overrides the hold |
| Sources conflict (two policy versions give different refund windows) | Red conflict card pinned above the email draft showing both policy lines side by side | Two policies conflict. 2025 allows 30 day refunds and 2026 allows 14 days. Pick which rule applies before sending. Buttons say Use 2025 rule and Use 2026 rule | Block the ready to send email draft until the lead clicks one cited policy version | Record which policy version the lead selected and flag the conflicting doc pair for cleanup |
| User overrides the AI (lead rejects a suggested escalation) | Compact inline reason picker that appears right after clicking Reject or Edit | You changed this suggestion. Pick a quick reason so future drafts improve. Options are Policy exception, Missing context, Wrong rule, Other | Save the lead's chosen action immediately with no extra blocker or popup | Store original AI suggestion, final human action, override reason, and ticket ID in the Audit Log |
| High stakes action that cannot be undone (refund over $1,000) | Hard approval modal showing amount, proof status, and cited rule with checkbox confirmation | Pause. Refunds over $1,000 need manual sign off. I checked the payment record and cited policy. Button says Confirm and log decision | Keep ticket in Pending Lead Approval status and do not send any promise email | Log approver name, timestamp, verification checkbox, and whether the refund was confirmed or held |
| Response slower than 8 seconds | Inline loading notice replacing the spinner with a manual path | Taking longer than usual to check policies. You can keep waiting or open the ticket manually. Button says Handle manually | Show the raw ticket alongside quick links to uploaded policy docs so the lead is not stuck | Log latency spike, ticket size, and how many leads clicked Handle manually |
| Missing data (no matching refund or escalation policy found) | Neutral info card stating clearly what could not be found without guessing | No refund or escalation policy found in your workspace. Upload a policy doc or continue manually. Button says Upload policy | Switch to blank draft mode with no policy claims and prompt the team to add the missing rule | Record the missing topic query and whether the lead uploaded a new doc afterward |
