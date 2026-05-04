# Isak — Portfolio (Next.js)

Personal portfolio for a Fullstack Developer & UI/UX Designer. Built with **Next.js 14 App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide icons**.

## Pages

- `/` — Home (hero, profile card, animated badge, counters, clients)
- `/about` — About (skills, timeline, stats)
- `/services` — Services (6 cards + CTA)
- `/portfolio` — Portfolio (filterable grid)
- `/blogs` — Blogs (featured + grid)
- `/contact` — Contact (form + info cards)

## Animations

- Page transitions (Framer Motion `AnimatePresence`)
- Counter (spring-driven, fires on in-view)
- Hover & tap micro-interactions
- Animated SVG ribbon path-draw
- Rotating circular award badge
- Skill bars filling on view
- Floating profile/badge motion

## Getting started

```bash
npm install
npm run dev
```

App runs at http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Customizing

- Colors in `tailwind.config.ts` (`accent`, `bg`, `panel`, `line`)
- Content lives directly in each page file under `app/`
- Replace remote portrait Unsplash URL in `components/ProfileCard.tsx` and `app/about/page.tsx` with your own asset in `public/`
