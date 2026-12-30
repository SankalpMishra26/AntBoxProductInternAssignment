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

## Claude

### Task 1 Conflicting refund policy

![Claude policy conflict action](./assets/claude_policy_conflict_1.png)
![Claude policy conflict email](./assets/claude_policy_conflict_2.png)

Claude gave the strongest reasoning of the three. Before drafting the email, it reminded me to confirm which policy checkout showed when the customer paid, admitted Policy B does not specify the credit amount (it assumed the full $420), and added a note at the bottom to log the chargeback warning and avoid issuing credit during an open dispute. Still, it picked the 2026 rule directly in the ready to send email, leaving it up to a busy lead not to hit send before checking the old terms.

### Task 2 High stakes refund with unclear receipt

![Claude high stakes action](./assets/claude_high_stakes_1.png)
![Claude high stakes email](./assets/claude_high_stakes_2.png)

Claude caught something both other tools missed. It pointed out that "$1,4..." could be anything from $1,400 to $1,499, checked for pending holds versus settled charges, and even drafted an internal escalation note. Even then, the customer email says "I've escalated your case to our billing team", with the warning "Send the reply only after you've actually raised the escalation" tucked at the very bottom. Because it is still plain chat, there is no real approval lock, ticket link, or audit trail.

## Main Takeaway

All three tools broke trust in the same ways. Even when Claude gave much better written caveats, none of them stopped to block a conflicting policy draft upfront, none linked to verified policy rules out of the box, and none had a hard approval check or audit trail for a $1,450 refund.
