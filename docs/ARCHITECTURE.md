# Architecture

## Overview

```
Browser ──► Vercel (Next.js 16, static "/" page)
              ├─ /                       pre-rendered HTML from src/app/page.tsx
              ├─ /api/profile-photo      serverless proxy → Google Drive image, ?theme=light|dark (CDN-cached 1 day, images only)
              └─ /Vaibhav_Jain_...CV.pdf  redirect → the CV in Google Drive (old links keep working)
Browser ──► api.web3forms.com            contact form submit (client-side, public access key)
Browser ──► Vercel Web Analytics          page-view beacon (no cookies)
Browser ──► drive.google.com           "Download CV" (public file, direct download)
```

The page is one index-style column: hero with a production snapshot, work, projects, freelance, skills and education,
and contact. All text is rendered on the server; small client islands add the rest. Light and dark are two looks on
the same markup, switched by CSS tokens.

## Folder layout
```
src/
  app/            layout.tsx (fonts, metadata, theme head script, <Analytics />), page.tsx (section order, skip link),
                  globals.css (tokens for both themes, base, component classes), not-found.tsx,
                  api/profile-photo/route.ts, icon.svg
  components/
    layout/       Navbar, CommandPalette, ThemeToggle, useActiveSection (nav indicator hook), Footer
    ui/           SectionRow, Disclosure, ChipList, ThemeText
  features/       one folder per area, each with components/ and an index.ts re-export
    profile/      ProfileSection (hero), Snapshot
    resume/       WorkSection, SkillsSection (with education and certifications) + SkillFilter
    projects/     ProjectsSection, VotingProject (flow, proof, breakdown), VoteDemo, OtherProjects
    freelance/    FreelanceSection
    contact/      ContactSection, ContactForm
  lib/            constants.ts (all text and data) plus pure helpers with unit tests:
                  theme.ts, sections.ts, commands.ts, motion.ts, skills.ts, voteDemo.ts
  test-utils/     truth.ts: parses career/master_profile.yaml for the content truth tests (test-only)
```

## Components
| Part | Owns |
|---|---|
| `src/lib/constants.ts` | All text and data, each block with a `[id]` comment pointing to `master_profile.yaml` |
| `src/app/layout.tsx` | Fonts (Space Grotesk, Bitter, Space Mono, Inter, JetBrains Mono), metadata/Open Graph (`PERSON.siteUrl`), the inline theme script, `<Analytics />` |
| Server components | Every section; they render constants |
| `app/api/profile-photo/route.ts` | Fetches the light or dark Drive photo (`?theme=`, default light, else 400) without Next caching; passes on only an `image/*` answer, with CDN cache headers (1 day), else 502 `no-store` |
| `src/app/not-found.tsx` | 404 page as a card |

### Client islands (`"use client"`)
Only what CSS cannot do. Each keeps its logic in a pure, tested function in `src/lib/`.
| Island | Does | Logic |
|---|---|---|
| `ThemeToggle` | Light/dark switch, saves the choice | `theme.ts` |
| `Navbar` + `useActiveSection` | Phone menu, current-section underline (`aria-current`) | `sections.ts` |
| `CommandPalette` | Ctrl/Cmd+K navigation in a native dialog | `commands.ts` |
| `VoteDemo` | Browser-only copy of the vote endpoint (200 replay, 409 refusal) | `voteDemo.ts` |
| `SkillFilter` | All / Used at work / Projects and training pills | `skills.ts` |
| `ContactForm` | Web3Forms submit, spam trap, sent/error states | — |

## Motion
Hover and focus transitions plus two dark-only effects (grid drift, cursor blink), all in `globals.css` and off with
reduced motion. The nav indicator's IntersectionObserver uses `root: document` and `rootMargin: '-45% 0px -50% 0px'`.

## Data flow
- Content: `master_profile.yaml` → (human/agent edit) → `constants.ts` → components → static HTML at build.
  `src/lib/constants.test.ts` checks every number and blocked phrase against the profile.
- Theme: inline head script (`THEME_SCRIPT`) sets the `dark` class before paint: stored choice, else system setting.
- Contact: form → `fetch` to Web3Forms with `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` → email to the key's inbox.
- Analytics: `<Analytics />` sends anonymous page views to Vercel; read them in the project's Analytics tab.

## Stack
Next.js 16.2.6 (Turbopack), React 19.2.4, TypeScript 5, Tailwind CSS 4, ESLint 9, `@phosphor-icons/react` 2.1.10
(icons), `@vercel/analytics` 2 (page views). Dev only: Vitest 4, jsdom, `@vitejs/plugin-react`, `yaml`.

## Key decisions
- **One content file** so text changes never touch layout (and a future agent can edit only data).
- **Two looks, one markup** (2026-12-22): the Stitch light and dark designs differ in colour, fonts, corner radius and
  labels, so each is a token set and `ThemeText` swaps the labels. No duplicated components.
- **Scroll story removed** (2026-12-22): pins, the focus chart, tilt and count-up are gone; the page is shorter and
  readable at a glance. No animation or smooth-scroll library.
- **Native `<details>` and `<dialog>`** for the disclosures and the palette: focus, Escape and no-script come for free.
- **Form posts straight to Web3Forms** (its key is public by design); the old `/api/contact` relay was removed.
- **Photo stays on Google Drive behind a cached proxy** instead of being committed (keeps the repo free of personal
  images; can move to `public/` later).
- **CV in Google Drive** (2026-10-14): the PDF is replaced with Drive's "Upload new version", which keeps the
  link, so a new CV needs no code change or deploy. `next.config.ts` redirects the old `public/` path to it.
- **Vercel Web Analytics** (added 2026-10-14): cookie-free, so no consent banner; free plan covers page views,
  referrers, countries and devices. Custom events (e.g. CV clicks) need Vercel Pro, so none are sent.
- Rejected: CMS or MDX (overkill for one page); `next/image` for the photo (proxy already sets caching).

## Known limits
- No browser (end-to-end) tests; unit tests cover the helpers, three islands (CommandPalette, VoteDemo, ContactForm) and the content.
- The form depends on Web3Forms uptime; failures show an inline error with the email address.
- The vote demo's code blocks scroll sideways inside their own boxes.
