<div align="center">

# 🌟 Samuel Tesfachew — Personal Portfolio

**A modern, production-grade portfolio showcasing my work as a UI/UX Designer & Full-Stack Developer.**

[![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)

[🚀 Live Demo](https://capechu.vercel.app) · [💼 LinkedIn](https://www.linkedin.com/in/samuel-tesfachew-29ba62288/) · [📧 Contact](mailto:sami.bachiti@gmail.com)

</div>

---

## 📖 About

A fully-responsive, animated personal portfolio built from scratch to present my skills, experience, and shipped projects. Designed with a dark, modern aesthetic and a signature **#22E06A accent green**, the site balances polish with performance — Core Web Vitals optimized, accessible, and SEO-friendly out of the box.

Every section is a reflection of how I build real products: clean code, considered motion, and a user-first approach.

---

## ✨ Features

### 🎨 **Design & UX**
- Dark-mode-first visual identity with a refined accent color system
- Hand-crafted typography using **Tinos** (display) + **Satoshi** (body)
- Subtle, purposeful micro-interactions on every interactive element
- Fully responsive — pixel-perfect from 360px phones to 1440px+ desktops

### 🧩 **Animations**
- Page transitions powered by **Framer Motion** + `AnimatePresence`
- Rotating circular text badge with a 3D glowing orb core
- Animated counters that count up on scroll-in
- Skill rings with SVG-based progress drawing
- Floating profile portrait, ribbon path-draw, and hover lift effects
- Custom **Back to Top** button with a wave-in reveal animation

### 📬 **Functional Contact Form**
- Integrated with **Web3Forms** API — submissions arrive directly in my Gmail
- Inline success/error banners, loading states, and reply-to header for easy replies

### 🧭 **Pages**
| Route | Description |
|---|---|
| `/` | Landing — hero with profile card, services preview, portfolio teaser, skills, testimonials, blog, FAQ |
| `/about` | Deep bio — skills with animated progress rings, experience timeline, education, certifications |
| `/services` | 6 detailed service offerings with individual detail pages |
| `/services/[slug]` | Dynamic per-service page: deliverables, process, tech stack, FAQ |
| `/portfolio` | Filterable project grid (Web Development / UI/UX Design) |
| `/blogs` | Featured article + grid of writings |
| `/contact` | Live contact form + social links |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 14](https://nextjs.org/) (App Router, RSC) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) with a custom design-token config |
| **Animation** | [Framer Motion](https://www.framer.com/motion/) |
| **Icons** | [Lucide React](https://lucide.dev/) + [Devicon](https://devicon.dev/) + [Simple Icons](https://simpleicons.org/) |
| **Forms** | [Web3Forms](https://web3forms.com/) (serverless email delivery) |
| **Deployment** | [Vercel](https://vercel.com/) (auto-deploy on push to `main`) |
| **Fonts** | `next/font` (self-hosted Tinos + Satoshi) |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18.17+ and **npm** / **pnpm** / **yarn**

### 1. Clone & install

```bash
git clone https://github.com/Capechusami/Web_portfolio.git
cd Web_portfolio
npm install
```

### 2. Environment variables

Create a `.env.local` file in the project root (see `.env.local.example`):

```bash
NEXT_PUBLIC_WEB3FORMS_KEY=your-web3forms-access-key-here
```

> Get a free access key at [web3forms.com](https://web3forms.com) — signup takes under a minute.

### 3. Run the dev server

```bash
npm run dev
```

Visit **[http://localhost:3000](http://localhost:3000)** — the site supports hot-reload.

### 4. Production build

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
Portfolio_WP/
├── app/                      # Next.js App Router pages
│   ├── about/                # About page (bio, skills, experience)
│   ├── blogs/                # Blog listing + dynamic [slug]
│   ├── contact/              # Contact form + info cards
│   ├── portfolio/            # Filterable project showcase
│   ├── services/             # Services listing + dynamic [slug] details
│   ├── layout.tsx            # Root layout (navbar, footer, fonts)
│   └── page.tsx              # Landing page
├── components/               # Reusable UI pieces
│   ├── ProfileCard.tsx
│   ├── AwardBadge.tsx        # Rotating circular text badge
│   ├── Ribbon.tsx            # Animated SVG ribbon
│   ├── Counter.tsx           # Spring-based counter
│   ├── BackToTop.tsx         # Wave-reveal scroll-to-top
│   ├── PageHeader.tsx
│   └── ...
├── lib/                      # Shared data (single source of truth)
│   ├── portfolio.ts          # All portfolio projects
│   ├── services.ts           # All service offerings
│   └── blogs.ts              # Blog post metadata
├── public/                   # Static assets (images, CV, icons)
│   └── portfolio/            # Project screenshots
├── tailwind.config.ts        # Design tokens (colors, fonts, glow)
└── package.json
```

---

## 🎨 Design System

Defined in `tailwind.config.ts`:

| Token | Value | Usage |
|---|---|---|
| `bg` | `#0B0C0A` | Page background |
| `panel` | `#12140F` | Cards, panels |
| `line` | `#1f241c` | Borders, dividers |
| `accent` | `#22E06A` | Primary CTA, highlights, green orb |
| `muted` | `#8A8F86` | Secondary text |

Typography: `font-display` (Tinos) for headlines, `font-sans` (Satoshi) for body — both self-hosted via `next/font`.

---

## 📦 Deployment

The site auto-deploys to **Vercel** on every push to `main`.

### Deploy your own fork

1. Fork this repo
2. Import into Vercel
3. Add the `NEXT_PUBLIC_WEB3FORMS_KEY` environment variable
4. Deploy — zero config required

---

## 📬 Contact

**Samuel Tesfachew** — UI/UX Designer & Full-Stack Developer
Based in Addis Ababa, Ethiopia · Available worldwide

- 📧 **Email** — [sami.bachiti@gmail.com](mailto:sami.bachiti@gmail.com)
- 📞 **Phone** — +251 926 836 442
- 💼 **LinkedIn** — [samuel-tesfachew-29ba62288](https://www.linkedin.com/in/samuel-tesfachew-29ba62288/)
- 💻 **GitHub** — [@Capechusami](https://github.com/Capechusami)
- ✈️ **Telegram** — [@Capechusami](https://t.me/Capechusami)

---

## 📄 License

This project is open-sourced for learning and inspiration. Personal branding, copy, and portraits are © Samuel Tesfachew — please don't reuse them verbatim for your own site. The underlying code structure is free to study and adapt.

---

<div align="center">

**If this project inspired you or helped you learn something, consider giving it a ⭐**

Built with ❤️ by [Samuel Tesfachew](https://capechu.vercel.app)

</div>
