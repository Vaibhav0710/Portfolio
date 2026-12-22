# Code style

## TypeScript / React
- 2-space indent, double quotes, semicolons, trailing commas (match existing files); ~120-char lines.
- Functions under ~50 lines, files under 800 lines (`constants.ts` is the largest; split by section if it grows).
- Function components as `export const Name = () => {}`; one feature section per folder under `src/features/<name>/`
  with an `index.ts` re-export.
- Server components by default; add `"use client"` only for state or browser APIs (the client islands listed in
  `docs/ARCHITECTURE.md`). Keep an island's logic in a pure function in `src/lib/<name>.ts` with a
  `<name>.test.ts` beside it; the component only wires events and state.
- Shared UI pieces go in `src/components/ui/` (e.g. `SectionRow`), page chrome in `src/components/layout/`.
- Types for content live next to the data in `src/lib/constants.ts` (`interface`, PascalCase).
- Names: components PascalCase, constants UPPER_SNAKE_CASE, props/vars camelCase.
- Errors: catch network failures and show the user a clear next step; log with `console.error` without secrets.
- Comments explain why (or cite the master-profile id), not what.
- No dead code, unused deps, placeholders or TODO stubs.

## Content
- All visible text goes in `src/lib/constants.ts` with a `// [id]` comment pointing to `master_profile.yaml`.
- Exception: the exact API strings copied from the voting service (paths, headers, error messages, status codes)
  live in `src/lib/voteDemo.ts`, not in constants, because the truth test reads every string in constants and only
  allows profile facts there.
- Sentence case for headings and buttons; plain verbs ("Send message", "Download CV"); one label per intent across the page.

## Tailwind CSS v4
- Use the tokens (`bg-paper`, `bg-plate`, `text-ink`, `text-muted`, `border-rule`, `text-accent-text`,
  `rounded-card`); no raw hex colours in components. Accent-coloured text is `text-accent-text`, never `text-accent`.
- A theme difference belongs in a token first; use a `dark:` utility only when a token cannot express it.
- Buttons use `btn` with `btn-primary` or `btn-secondary`; other controls get at least `min-h-11`; inputs use `field`.
- Fonts by role: `font-display`, `font-body` (default), `font-label`, `font-button`.
- `globals.css` holds tokens, base styles, the small component classes and the two dark-theme effects. Animations
  stop under `prefers-reduced-motion`.

## Dependencies
Runtime deps: Next, React, React DOM, `@phosphor-icons/react` (icons) and `@vercel/analytics`. No animation or
scroll libraries (GSAP, Lenis, Motion). Dev deps: Vitest, jsdom, `@vitejs/plugin-react`, `yaml`. Ask before
adding any other.
In server components import icons from `@phosphor-icons/react/dist/ssr`; in client components from `@phosphor-icons/react`.
Icons are decorative next to text: pass `aria-hidden`.

## Commits
`<type>: <description>` subject (feat, fix, refactor, docs, test, chore, perf, ci; ≤ 72 chars), blank line, short
body with the why, wrapped at 72. Work on a branch; merge to `main`
only after review, since `main` deploys to production.
