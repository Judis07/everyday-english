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
- [ ] Phase 2: content types, sample phrases and words, content check script
- [ ] Phase 3: Phrases and Words screens with audio
- [ ] Phase 4: practice session, review schedule and tests
- [ ] Phase 5: streaks, storage, Today and Progress, export and import
- [ ] Phase 6: PWA, offline support and install guide
- [ ] Phase 7: full content, polish and accessibility pass

Screens that belong to later phases show a temporary "Next step" card. The
**Start practice** button is disabled until the session is built in Phase 4.

## Project map

```text
public/                 static files (favicon)
src/
  components/           shared UI: app shell, bottom nav, brand, underline
  pages/                one file per screen
  test/                 Vitest setup
  App.tsx               routes and motion settings
  index.css             Tailwind import, design tokens, component classes
  main.tsx              entry point and self-hosted fonts
```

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
