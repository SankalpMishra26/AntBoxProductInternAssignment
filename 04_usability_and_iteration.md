# Usability and Iteration Notes

Instead of adding fabricated peer feedback, this log covers the real issues I caught during my own desktop, phone, and copy review of the live ClearDesk prototype at https://cleardesk-sankalp.vercel.app.

## Issues Found and Fixed

### 1. Mobile scrolling clipped ticket content

When checking the prototype at phone width, the outer container used a locked full viewport height with hidden overflow. That made the ticket queue and detail panels feel trapped and stopped smooth scrolling on smaller screens. I changed the layout to allow normal vertical scrolling on mobile while keeping the split pane view on desktop.

### 2. Unnecessary setup jargon

The first onboarding screen used a button labeled Continue to Knowledge Sync. For a support team lead trying to get started in under two minutes, that sounded more technical than it needed to be. I renamed it to Continue to Policies and Queue so the next step is obvious.

### 3. Duplicate stats and flat wireframe styling

The top bar repeated the exact same Team Trust metrics that already sit at the bottom of the queue sidebar, and flat white on white panels made the app look like a rough skeleton. I renamed the product from TrustDesk to ClearDesk, removed the duplicate top bar stats, softened the background canvas so white cards lift clearly, and added subtle borders, shadows, and an indigo active state in the queue.

### 4. Prototype copy did not match the PRD word for word

My first build paraphrased the warning banners and kept older override reason tags. I updated the conflict card, cropped receipt warning, high stakes refund lock, and override reason picker so they match the exact microcopy in `03_prd_and_strategy.md`. I also added the chargeback threat to the Day 21 $420 ticket so it lines up with the real Notion AI and ChatGPT tests in `02_competitive_teardown.md`.

### 5. Vercel login wall blocked outside reviewers

Testing the deployed URL without cookies returned a 302 redirect to Vercel SSO login instead of loading the site. That also caused a cached unstyled load on mobile. I turned off Vercel Authentication under Deployment Protection, redeployed the updated build to https://cleardesk-sankalp.vercel.app, and confirmed both the GitHub repo and live site return 200 OK with no login prompt.

## What I Would Test Next

Before rolling out Assisted Review to a real team, I would run quick live checks with support leads on two specific moments. First, whether they immediately notice the 2025 versus 2026 conflict banner before reading the draft email. Second, whether the two verification checkboxes on refunds over $1,000 feel fast and clear or slow them down on busy days.
