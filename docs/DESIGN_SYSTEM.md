# Design system

## Idea
One index-style layout with two looks, from the Stitch designs in `../stitch_modern_minimalist_portfolio_redesign/`:
- **Light, "Warm Editorial Paper"**: cream paper, espresso ink, bronze accent, round shapes, serif body.
- **Dark, "Dark Hacker"**: near-black green, matrix green accent, sharp shapes, monospace labels, `./command` names.

The Stitch files give the look only. Their text is not a source: facts come from `career/master_profile.yaml`.

## Tokens (`src/app/globals.css`, `:root` and `:root.dark`)
| Token | Light | Dark | Use |
|---|---|---|---|
| `paper` | `#faf4eb` | `#050907` | Page, disclosures, form fields |
| `plate` | `#fffcf7` | `#0b1510` | Cards, nav, secondary buttons |
| `tint` | `#ebddcf` | `#102419` | Chips, vote-flow panel, hover |
| `ink` / `muted` | `#30231e` / `#76533c` | `#e4f8ed` / `#9bafa2` | Headings / body text |
| `rule` | `#ded1c2` | `#1b3327` | Decorative borders |
| `field-rule` | `#927d70` | `#64796c` | Form field borders (3:1) |
| `accent` / `on-accent` | `#a98b6d` / `#30231e` | `#00ff88` / `#050907` | Button and mark fills / text on them |
| `accent-text` | `#76533c` | `#00ff88` | Accent-coloured text and icons |
| `chip-ink` | `#30231e` | `#65c99b` | Chip text |
| `ok` / `stop` / `info` | `#1f6b45` / `#a3261f` / `#1f5a99` | `#00ff88` / `#ffb4ab` / `#8fc7ff` | Vote demo states |
| `radius-card` / `-box` / `-pill` | 16 / 8 / 9999 px | 8 / 4 / 4 px | Cards / nested boxes / buttons and chips |

- The light bronze (`accent`) fails as text on cream, and the designs' taupe and dark sage are too weak for text, so
  text uses `accent-text` and `muted`. All text is at least 4.5:1.
- `.inverse` swaps the tokens to dark espresso inside the light theme (snapshot, Connect, footer); dark ignores it.
- No shadows and no raw hex in components.

## Dark mode
- A `dark` class on `<html>` (Tailwind `@custom-variant dark`), not the media query.
- Choice order: saved choice (`localStorage` key `theme`) > system setting. `ThemeToggle` in the nav switches it.
- An inline head script (`THEME_SCRIPT`, `src/lib/theme.ts`) sets the class before the first paint.
- Dark only: grid background, `$ whoami` line with a cursor, the Ctrl+K button.

## Typography
| Role | Light | Dark |
|---|---|---|
| `font-display` (headings, figures) | Space Grotesk | Space Grotesk |
| `font-body` (default) | Bitter | Inter |
| `font-label` / `.label` (dates, stacks) | Space Mono | JetBrains Mono |
| `font-button` (buttons, nav) | Space Grotesk | JetBrains Mono |

Body 15/24 px, hero text 18/28 px, hero heading 32 px (phone) to 52 px, section headings 26 to 36 px. The two
dark-only fonts are not preloaded.

## Layout
- `max-w-6xl` with 24 px side padding; 64 px between sections.
- `SectionRow`: heading and intro in 4 of 12 columns, cards in 8; stacked below 1024 px. Hero: 8 + 4 (snapshot).

## Components
- `.btn` + `.btn-primary` / `.btn-secondary` (44 px tall), `.card`, `.chip`, `.label`, `.link`, `.field`, `.disclosure`.
- **ThemeText**: plain text in light, `./command` in dark; screen readers always get the plain text.
- **Disclosure**: native `<details>` for more work, the service breakdown and the vote demo.
- **CommandPalette**: Ctrl/Cmd+K, native `<dialog>`; arrows, Enter, Escape. Works in both themes.
- **SkillFilter**: chips outside the filter drop to 0.55 opacity. Filled dot = used at work, ring = projects.
- **ContactForm**: idle / sending / sent / error; after a send, focus moves to the "Message sent" heading.
- Labels: one per intent: **Email Vaibhav**, **Download CV**.
- Icons: Phosphor, decorative with `aria-hidden`.

## Motion
State changes only: 120 ms (light) or 100 ms (dark). Dark also has a slow grid drift and a blinking cursor; both stop
with reduced motion. No scroll-driven animation.

## Accessibility
Skip link, labelled fields, `aria-expanded` menu (closes on Escape), `aria-current` nav link, visible
`:focus-visible` outline, 44 px targets, combobox/listbox roles in the palette, a named landmark per section.
