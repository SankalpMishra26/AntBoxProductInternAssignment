# Usability and Iteration Notes

After deploying ClearDesk to https://cleardesk-sankalp.vercel.app, I did a desktop, phone, and PRD copy review and fixed five real issues.

## Fixes Shipped

1. Mobile scrolling clipped tickets because the outer layout used a locked viewport height with hidden overflow. Switched to normal scrolling on mobile while keeping the split view on desktop.
2. Renamed the onboarding button from Continue to Knowledge Sync to Continue to Policies and Queue so it reads plainly.
3. Removed duplicate Team Trust stats from the top bar, renamed the app to ClearDesk, and added soft card shadows and a clearer background canvas.
4. Matched all warning banners, buttons, and override reason tags word for word with `03_prd_and_strategy.md` and added the chargeback threat to the Day 21 $420 ticket.
5. Turned off Vercel Authentication so the live site and GitHub repo both open with zero login wall.

## Next Step

Share the live link with two people who handle real refund queries and verify whether they spot the 2025 versus 2026 conflict banner before reading the draft reply.
