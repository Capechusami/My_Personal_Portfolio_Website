export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  read: string;
  tag: string;
  cover: string;
  excerpt: string;
  /** Markdown-ish blocks; each block is { type, content } */
  body: Block[];
};

export type Block =
  | { type: "p"; content: string }
  | { type: "h2"; content: string }
  | { type: "quote"; content: string }
  | { type: "list"; items: string[] };

export const blogs: BlogPost[] = [
  {
    slug: "seo-modern-web-development",
    title: "The Importance of SEO in Modern Web Development",
    date: "November 27, 2025",
    read: "8 min read",
    tag: "SEO",
    cover:
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?q=80&w=1600&auto=format&fit=crop",
    excerpt:
      "Why building for search engines is no longer a separate phase — and how I bake SEO into every commit.",
    body: [
      { type: "p", content: "For years, SEO was treated as something you did after a site shipped. You'd hand the site to a marketing team, they'd run an audit, and then you'd scramble to add meta tags, fix headings, and patch slow pages. Today that approach simply doesn't work — Google's algorithm rewards sites that are fast, accessible, semantically structured, and mobile-friendly from day one." },
      { type: "h2", content: "Why SEO is a developer concern" },
      { type: "p", content: "Core Web Vitals — Largest Contentful Paint, Interaction to Next Paint, and Cumulative Layout Shift — are direct ranking factors. They're also direct results of decisions you make as a developer: image strategy, font loading, JavaScript bundle size, and how you structure your CSS." },
      { type: "list", items: [
        "Use semantic HTML (one h1, logical h2/h3 hierarchy, real <nav> / <article> / <section> tags).",
        "Server-render or statically generate critical pages — don't ship a blank shell to crawlers.",
        "Optimize images with next/image, modern formats (AVIF/WebP), and explicit width/height to prevent CLS.",
        "Defer non-critical JS, preload key fonts, and avoid layout-shifting third-party scripts.",
        "Structured data (JSON-LD) for Articles, Products, Breadcrumbs, and FAQ pages.",
      ]},
      { type: "h2", content: "My workflow" },
      { type: "p", content: "I run Lighthouse and PageSpeed Insights as part of my pre-launch checklist, and I monitor real user metrics with PostHog or Vercel Speed Insights once a site is live. Anything red gets fixed before launch — not after." },
      { type: "quote", content: "Fast sites rank. Beautiful, fast, accessible sites rank and convert." },
      { type: "p", content: "If your site loads in 4 seconds and your competitor's loads in 1.2, you've lost the race before content quality even enters the picture. SEO in 2025 is design + engineering + content, not a marketing afterthought." },
    ],
  },
  {
    slug: "modern-web-design-brand-awareness",
    title: "The Impact of Modern Web Design on Brand Awareness",
    date: "November 27, 2025",
    read: "6 min read",
    tag: "Design",
    cover:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=1600&auto=format&fit=crop",
    excerpt:
      "Your website is your most-visited brand asset. Here's how thoughtful design shapes how customers feel about you.",
    body: [
      { type: "p", content: "Most visitors form an opinion of your brand within 50 milliseconds of landing on your site. That's faster than they can read a single word. So whatever your homepage looks like — that's your brand to them." },
      { type: "h2", content: "Three design choices that shape perception" },
      { type: "list", items: [
        "Typography: a warm humanist sans-serif feels approachable; a sharp geometric sans feels modern and confident.",
        "Color & contrast: high-contrast palettes feel bold; soft, muted tones feel premium and quiet.",
        "Motion: how things enter, hover, and transition tells users whether you sweat the details.",
      ]},
      { type: "h2", content: "Consistency over novelty" },
      { type: "p", content: "Trying to redesign your brand on every page is a fast way to feel cheap. Pick a small set of components — buttons, headings, cards, hero patterns — and use them everywhere. Cohesion is the cheapest luxury." },
      { type: "quote", content: "Design is the silent ambassador of your brand. — Paul Rand" },
      { type: "p", content: "Modern users don't separate \"the website\" from \"the company\". They're the same thing. Invest accordingly." },
    ],
  },
  {
    slug: "website-business-growth",
    title: "How a Website Can Transform Your Business Growth",
    date: "November 27, 2025",
    read: "7 min read",
    tag: "Business",
    cover:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop",
    excerpt:
      "A website isn't a brochure — it's your hardest-working salesperson. Here's how to make it pay back its build cost in weeks.",
    body: [
      { type: "p", content: "I've helped restaurants, agencies, and SaaS startups launch new websites, and the pattern is always the same: when you treat the site as a growth engine instead of a digital business card, the ROI is immediate." },
      { type: "h2", content: "What a growth-focused site does" },
      { type: "list", items: [
        "Captures intent: clear CTAs above the fold, contact forms that don't ask for the world, calendar booking embeds.",
        "Builds trust fast: real testimonials, case studies with numbers, transparent pricing or honest \"starts at\" ranges.",
        "Ranks for the right queries: city + service pages, FAQ structured data, blog posts that answer your customers' actual questions.",
        "Sells when you're asleep: e-commerce, lead magnets, automated email follow-up.",
      ]},
      { type: "h2", content: "The 90-day playbook" },
      { type: "p", content: "Launch a fast, focused site in week 1–2, then iterate weekly based on analytics. Most clients see meaningful conversion lifts within 30 days when they pair a solid site with even a modest content/SEO cadence." },
      { type: "quote", content: "Your website should pay for itself in the first quarter. If it doesn't, the build was wrong, not the channel." },
      { type: "p", content: "It's not about having a website. It's about having one that works for you 24/7, in every timezone, on every device." },
    ],
  },
];

export function getBlogBySlug(slug: string) {
  return blogs.find((b) => b.slug === slug);
}
