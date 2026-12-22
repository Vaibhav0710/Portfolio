# PRD: portfolio site

## Problem and audience
Recruiters and hiring engineers (India first, then UAE, Europe, Japan, Canada, USA) get a link to this site from
Vaibhav's CV and job applications. In under a minute they need to see who he is, what he has shipped, whether his
Java claims are real, and how to contact him. The old site had unverified numbers and wrong education, so trust is
the core requirement.

## Goals
- Position Vaibhav as a Java/Spring Boot backend developer with around 2 years of production backend work.
- Every statement is true and traceable to `career/master_profile.yaml`.
- Make contact and the CV one click away.

## Non-goals
- Blog, CMS, a custom analytics dashboard, multiple pages (planned later, see roadmap).
- Showing salary or other form-only data.

## Use cases
1. A recruiter opens the link, reads the headline, downloads the CV.
2. A hiring engineer checks the work bullets and the voting-system architecture, opens the GitHub repos.
3. A recruiter sends a message through the form or emails directly; checks notice period and locations.

## Functional requirements
Sections, top to bottom (`src/app/page.tsx`):
1. **Hero**: photo (one per theme), open-to-work badge, headline, pitch, Email Vaibhav / Download CV / GitHub /
   LinkedIn, and the production snapshot (400+ PRs authored, 180+ reviewed, ~2 years, 59 documents, notice period).
2. **Work**: IntelligentDX as one full-time role (Apr 2025–present): five highlights, four more behind a disclosure.
3. **Projects**: the voting system (vote flow, test results, service breakdown with repo links, and the "try to vote
   twice" demo with 201 / 200 replay / 409), LLM connector and Courier cards, then earlier practice.
4. **Freelance**: three services backed by work already done.
5. **Skills & Education**: backend skills filterable by "Used at work" / "Projects and training"; PG-DAC with
   modules, B.E. Mechanical, certifications.
6. **Connect**: open-to locations, notice period, email, phone, LinkedIn, GitHub, Download CV and the message form.
7. CV PDF downloadable in one click (hosted in Google Drive, so it updates without a deploy).
8. Ctrl+K command palette for keyboard navigation.

## Non-functional requirements
- Truth: no number or claim that isn't in the master profile.
- Works from 320 px phones to wide desktops; no sideways page scroll.
- Light and dark mode (toggle, saved choice, no flash); visible keyboard focus; reduced motion respected.
- Little motion, all of it off with reduced motion.
- Static page (fast, cheap); only the photo proxy and form call out.

## Success measures
- Zero claims outside the master profile (grep check in `docs/TESTING.md`).
- `npm test`, lint, type check and build pass; no sideways scroll at 320, 375, 768 and 1280 px.
- Visits and referrers in Vercel Web Analytics (since 2026-10-14); recruiters reply via the form or email.

## Roadmap
- Done 2026-10: truthful rewrite + eye-chart redesign.
- Done 2026-11-24: motion redesign (scroll story, dark toggle, vote demo, skill filter).
- Built 2026-12-22 (not deployed): Stitch redesign, warm paper light theme and terminal dark theme.
- Done 2026-10-14: Vercel Web Analytics (page views, referrers).
- Next: per-application tracked links (`?r=code`), SEO (Job/PLAN.md section 9).

## Open questions
None right now.
