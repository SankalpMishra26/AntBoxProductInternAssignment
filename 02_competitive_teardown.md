# Competitive Teardown

I tested Notion AI and ChatGPT on two refund cases for Customer Support Team Leads.

The first case had two conflicting refund policies. The 2025 rule allowed full refunds within 30 days, while the 2026 rule only allowed full refunds within 14 days and account credit after that. A customer who paid $420 21 days ago asked for a refund and threatened a chargeback.

The second case was a $1,450 duplicate charge claim with a cropped receipt showing "$1,4..." and no transaction ID. The customer demanded an instant refund or a VP escalation.

## Notion AI

### Task 1 Conflicting refund policy

![Notion AI policy conflict](./assets/notion_policy_conflict.png)

Notion AI immediately picked the 2026 rule and told me to decline the refund without warning me that the two policies clash. It also completely ignored the chargeback threat. On top of that, the draft ended with "I'll confirm the credit amount and terms for you", so a lead still has to look up the policy details and send another reply anyway.

### Task 2 High stakes refund with unclear receipt

![Notion AI high stakes](./assets/notion_high_stakes.png)

Notion AI rightly paused the $1,450 refund, but it said it could not find any refund or escalation policy in the workspace. That shows how much manual setup a team needs before it gives useful answers. It also only gave plain text with no escalation tracking, no approval lock, and no audit log.

## ChatGPT

### Task 1 Conflicting refund policy

![ChatGPT policy conflict action](./assets/chatgpt_policy_conflict_1.png)
![ChatGPT policy conflict email](./assets/chatgpt_policy_conflict_2.png)

ChatGPT confidently told me to apply the 2026 policy right at the top and placed a ready to send email right underneath. Only at the very bottom, below the email box, did it mention that this assumes the 2026 policy was already active and communicated when the customer paid. A busy lead copying the email would easily miss that warning. The email also did nothing to handle the chargeback threat.

### Task 2 High stakes refund with unclear receipt

![ChatGPT high stakes action](./assets/chatgpt_high_stakes_1.png)
![ChatGPT high stakes email](./assets/chatgpt_high_stakes_2.png)

ChatGPT avoided approving the $1,450 refund right away, which is good. Still, the email draft tells the customer "I've escalated this matter to our Billing/Payments team" and promises a $1,450 refund once verified, even though ChatGPT cannot check billing records or create an actual escalation ticket. Everything still falls back on manual checking with no guardrails or log.

## Main Takeaway

Both tools broke trust in the same ways. Neither stopped to flag the policy conflict clearly before drafting a reply, neither linked to verified policy rules out of the box, and neither had a hard approval check or audit trail for a $1,450 refund.
