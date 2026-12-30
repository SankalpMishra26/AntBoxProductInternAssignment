# User Research

I focused on customer support team leads who deal with refund and escalation tickets. To understand how people actually handle high stakes queries in real life, I interviewed three college event and society leads who regularly deal with participant fees, refund requests, rule questions, and complaints.

## Interview Notes

### Participant 1, Event Lead and Class Representative at a Medical College

He manages event registrations, keeps a physical list of who paid in cash or via UPI, and handles refund requests and general queries.

Two participants once asked for a refund a day before an event, and he could only refund one of them because the final list had already been sent ahead. He also deals with people getting mixed messages from different places, so he ends up stepping in to clear up the confusion. On top of that, some people pay in cash and others via UPI, then ask for a refund in whichever mode they prefer, which makes tracking messy.

He double checks everything himself because if something goes wrong, he gets blamed for it. Once a small event got cancelled on the same day, everyone blamed him and made him apologize. Since then, he avoids taking on similar roles.

### Participant 2, Tech Society Lead

They handle event registrations where fees are paid directly on the event website and are strictly non refundable. Because of that, there is no room to accidentally promise someone a refund or break the rule.

Even with a clear rule in place, they still double check messages and edge cases because they do not want to take the blame for a wrong answer. They also have to clear up misunderstandings when participants misread the rules or push for exceptions.

### Participant 3, Food Society Lead

They also collect registration fees directly through the event website under a strict no refund policy. Their main concern is keeping rule enforcement consistent so nobody gets told the wrong thing about non refundable fees.

When tricky queries come in, they prefer checking manually rather than trusting someone else blindly, since any mistake falls back on the lead.

## Main Takeaways

People double check to avoid getting blamed. All three leads check work manually because their name is on the mistake. One bad incident made Participant 1 stop taking event roles, which matches why support teams stop trusting an AI tool after one big mistake.

Rules are not the same everywhere. Two leads have strict no refund website payments, while the third deals with manual lists, locked deadlines, and cash versus UPI mix ups. An AI that guesses rules without showing where the rule came from breaks trust fast.

## Assumptions That Changed

Before the interviews, I assumed showing a high AI confidence score like 95% would be enough for leads to trust a suggestion. In reality, leads still double check because they take the blame if the AI is wrong, so a number alone does not protect them. That pushed me to add clickable policy citations and an Audit Log so leads can verify the exact rule in seconds before approving.

I also assumed refund work was mostly about calculating amounts, so auto refunds would help the most. Instead, two leads already follow strict no refund rules, and the third runs into locked deadlines and cash versus UPI issues. The real danger is approving the wrong action. Because of that, I cut full auto refunds from the 4 week sprint and focused on flagging rule conflicts and adding a manual check before irreversible actions.
