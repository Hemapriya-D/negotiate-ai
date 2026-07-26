# NegotiateAI — Landing Page

A dark, futuristic marketing site for **NegotiateAI**, built with React, TypeScript, Tailwind CSS,
Framer Motion, and Lucide icons. Generated from the "Negotiate AI" hackathon deck (Team SYNCORE).

## Sections

1. **Hero** — headline + animated "offer → deal" convergence visual
2. **Problem Statement** — 6 pain points
3. **Solution** — hub-and-spoke diagram of the shared AI engine
4. **Five AI Platforms** — Pricing / Vendor / Hiring / Retention / Custom Builder
5. **Key Features** — 6 differentiators
6. **System Architecture** — 3-layer stacked flow (frontend → AI engine → data)
7. **Tech Stack** — grouped technology pills
8. **Innovation / Novelty** — 3 category-defining claims
9. **Impact & Future Scope** — immediate impact, future scope, and a 4-phase roadmap
10. **Contact** — demo request form (presentational — wire up to your own backend/email service)
11. **Footer**

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production build is emitted to `dist/`.

## Project structure

```
src/
  components/       All page sections + shared background FX
  data/content.ts   Centralized copy — edit here to update text across the site
  App.tsx           Assembles sections in order
  index.css         Tailwind layers + design-system utility classes
tailwind.config.js  Color tokens, fonts, custom keyframes/animations
```

## Customizing

- **Colors / fonts** — edit `tailwind.config.js` (`void`, `electric`, `violet`, `cyan_glow`, `ink`
  color scales, and the `display` / `body` / `mono` font families).
- **Copy** — edit `src/data/content.ts`.
- **Contact form** — `src/components/Contact.tsx` currently only sets local state on submit. Point
  it at your email/CRM endpoint (e.g. Formspree, a serverless function, or your own API) before
  going live.
- **Social links / email** — placeholders live in `src/components/Contact.tsx` and
  `src/components/Footer.tsx`.

## Tech

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion (scroll reveals, hover/entry animations)
- Lucide React (icons)
