# Everyday English

A calm, mobile-first English practice app for everyday speaking. Short lessons,
simple explanations, and all progress stays on your device.

## Run it locally

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev      # local development server
npm test         # Vitest logic and component tests
npm run build    # type-check and build for production
npm run preview  # preview the production build
```

## Build status

The app is being built in phases.

- [x] Phase 1: project setup, design tokens, app shell and tab navigation
- [x] Phase 2: content types, sample phrases and words, content check script
- [ ] Phase 3: Phrases and Words screens with audio
- [ ] Phase 4: practice session, review schedule and tests
- [ ] Phase 5: streaks, storage, Today and Progress, export and import
- [ ] Phase 6: PWA, offline support and install guide
- [ ] Phase 7: full content, polish and accessibility pass

Screens that belong to later phases show a temporary "Next step" card. The
**Start practice** button is disabled until the session is built in Phase 4,
and the top streak indicator shows `0` until streaks are stored in Phase 5.

The visual direction is inspired by the Brightpath Framer template: warm cream
pages, deep green, an orange accent, bold friendly headings, pill buttons with
a solid bottom edge and rounded white cards. The app keeps its own name,
**Everyday English**, and uses its own logo, icons and underline artwork.

## Project map

```text
public/                 static files (favicon, robots.txt)
scripts/
  check-content.mjs     validates JSON content (npm run check:content)
src/
  components/           shared UI: app shell, bottom nav, brand, streak, underline
  content/              typed JSON content and the typed loader
  pages/                one file per screen
  test/                 Vitest setup
  App.tsx               routes and motion settings
  index.css             Tailwind import, design tokens, component classes
  main.tsx              entry point and self-hosted fonts
```

## Content

Content lives in `src/content/` as JSON, separate from components.

- 25 daily phrases in `src/content/phrases/daily-01.json`
- 20 words in `src/content/words/words-01.json`
- Types and situation labels in `src/content/types.ts`
- Typed exports (`phrases`, `words`, `dailyPhrases`, `commonPhrases`) in
  `src/content/index.ts`

Run the content check:

```bash
npm run check:content
```

It fails on duplicate ids, duplicate text, missing or unknown fields, wrong
counts, meanings over 15 words and meanings that repeat the item. The full
target is 100 daily phrases, 100 common phrases and 300 words, added in
batches of 25. See [`src/content/README.md`](src/content/README.md) for the
writing rules and the batch workflow.

**Levels need human review.** All CEFR levels are estimates, not formal
assessments.

## Design tokens

Tokens live in `src/index.css` under `@theme`. Components use token names
(`bg-cream`, `text-ink`, `bg-forest`, `text-orange`, and so on) instead of
hard-coded hex values.

| Token         | Value     | Used for                              |
| ------------- | --------- | ------------------------------------- |
| `cream`       | `#F4F0E5` | Page background, secondary buttons    |
| `card`        | `#FFFFFF` | Cards and bottom navigation           |
| `ink`         | `#14261D` | Headings and main text                |
| `muted`       | `#45564B` | Supporting text                       |
| `forest`      | `#1B3428` | Primary button, active tab, panels    |
| `forest-edge` | `#497E64` | Bottom edge of the primary button     |
| `orange`      | `#E8722C` | Streak, progress fill, highlights     |

Orange is used with dark `ink` text or as a decorative fill, never as small text
on cream or white. Error states use a separate red (`danger`).

Both fonts are self-hosted through Fontsource:

- **Bricolage Grotesque** for headings, phrases, words and large numbers
- **Instrument Sans** for everything else

## Accessibility and motion

- Skip link, keyboard focus styles, labelled icon buttons and route focus reset
- Bottom tabs are at least 44px tall and work with a keyboard
- `prefers-reduced-motion` is respected in CSS and through `MotionConfig`
- `min-h-dvh` and `env(safe-area-inset-*)` prepare the layout for iPhone
- The app is designed from 320px wide and stays in a 600px column on desktop
