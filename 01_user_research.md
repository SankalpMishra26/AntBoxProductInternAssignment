# 01 — User Research

**Persona:** Customer Support Team Leads (refund and escalation tickets)
**Who I interviewed:** 3 college event and society leads who regularly handle participant fees, refund requests, rule questions, and complaints.

---

## Interview Notes

### Participant 1 — Event Lead & Class Representative (Medical College)
* **What he does:** Manages event registrations, keeps a physical list of who paid (in cash or UPI), and handles refund requests and queries.
* **Pain points:**
  * Two participants asked for a refund a day before an event, and he could only refund one because the final list had already been sent ahead.
  * People often get mixed messages from different places, so he has to step in and clear up the confusion.
  * He double-checks everything himself because if something goes wrong, he gets blamed for it.
  * Once, a small event got cancelled on the same day. Everyone blamed him and made him apologize. Since then, he avoids taking on similar roles.
  * Some people pay in cash and some via UPI, and then ask for a refund in whichever mode they prefer, which makes tracking messy.
* **Exact quote:**
  > "[ADD EXACT QUOTE from Participant 1]"

---

### Participant 2 — Society Lead (Tech Society)
* **What they do:** Handles event registrations where fees are paid directly on the event website and are non-refundable.
* **Pain points:**
  * Because the fee is strictly non-refundable, there is no room to accidentally promise someone a refund or break the rule.
  * Just like Participant 1, they still double-check messages and edge cases because they do not want to take the blame for a wrong answer.
  * Still has to clear up misunderstandings when participants misread the rules or push for exceptions.
* **Exact quote:**
  > "[ADD EXACT QUOTE from Participant 2]"

---

### Participant 3 — Society Lead (Food Society)
* **What they do:** Also collects registration fees directly through the event website under a strict no-refund policy.
* **Pain points:**
  * Needs consistent rule enforcement so nobody gets told the wrong thing about non-refundable fees.
  * Prefers checking tricky queries manually rather than trusting someone else blindly, since any mistake falls back on the lead.
* **Exact quote:**
  > "[ADD EXACT QUOTE from Participant 3]"

---

## Main Takeaways
1. **People double-check to avoid getting blamed.** All three leads check work manually because their name is on the mistake. One bad incident made Participant 1 quit taking event roles, which matches why teams stop using an AI tool after one big mistake.
2. **Rules are not the same everywhere.** Two leads have strict no-refund website payments, while one deals with manual lists, locked deadlines, and cash/UPI mix-ups. An AI that guesses rules without showing its source breaks trust fast.

---

## Assumptions Invalidated

| What I thought before | What actually came up | How it changed my plan |
| :--- | :--- | :--- |
| Showing a high AI confidence score (like 95%) is enough for leads to trust it. | Leads still double-check because they take the blame if the AI is wrong. A number alone does not protect them. | Added clickable policy citations and an Audit Log so leads can verify the exact rule in seconds before approving. |
| Refund work is mostly about calculating amounts, so auto-refunds would help the most. | Two leads already have strict no-refund rules, and the third runs into locked deadlines and cash-vs-UPI issues. The real danger is approving the wrong action. | Cut full auto-refunds from the 4-week sprint. Focused on flagging rule conflicts and adding a manual check before irreversible actions. |
