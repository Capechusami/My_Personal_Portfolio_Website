import {
  Code2,
  PenTool,
  Layers,
  Rocket,
  Sparkles,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  short: string;
  banner: string;
  delivery: string;
  rating: string;
  startingPrice: string;
  description: string[];
  deliverables: string[];
  process: { title: string; desc: string }[];
  techStack: string[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "wordpress-development",
    icon: Layers,
    title: "Custom WordPress Website Development",
    short:
      "Custom WordPress sites built with Elementor or custom themes — fast, responsive, SEO-ready.",
    banner:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1600&auto=format&fit=crop",
    delivery: "7-14 Days Delivery",
    rating: "4.9 (10+ Reviews)",
    startingPrice: "$450",
    description: [
      "I build custom WordPress websites that load fast, rank well, and are easy for your team to update. Whether you need a marketing site, a blog, or a full multi-page business site, I deliver clean code, polished design, and a CMS your editors will actually enjoy using.",
      "Every site comes optimized out of the box — Core Web Vitals, on-page SEO, accessibility, and mobile responsiveness are baked in, not bolted on.",
    ],
    deliverables: [
      "Custom theme or Elementor Pro build",
      "Responsive design (mobile, tablet, desktop)",
      "On-page SEO setup (Yoast / Rank Math)",
      "Contact forms & integrations",
      "Speed & Core Web Vitals optimization",
      "1 month free post-launch support",
    ],
    process: [
      { title: "Discovery", desc: "Goals, audience, content, and references." },
      { title: "Design", desc: "Wireframes → high-fidelity mockups for approval." },
      { title: "Build", desc: "WordPress development with custom blocks/sections." },
      { title: "Launch", desc: "Performance audit, SEO check, deploy." },
    ],
    techStack: ["WordPress", "Elementor Pro", "PHP", "ACF", "Yoast SEO", "WooCommerce"],
    faq: [
      { q: "Will I be able to edit content myself?", a: "Yes — every build includes a quick training session and editor-friendly blocks so non-technical team members can update text, images, and pages." },
      { q: "Do you handle hosting?", a: "I can recommend and set up hosting (Cloudways, Kinsta, or your provider) and handle full deployment, but you own the account." },
    ],
  },
  {
    slug: "fullstack-web-applications",
    icon: Code2,
    title: "Full-Stack Web Application Development",
    short:
      "Production-ready web apps with Next.js, Node, and modern infra. Clean code, fast ship cycles.",
    banner:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1600&auto=format&fit=crop",
    delivery: "10-20 Days Delivery",
    rating: "4.9 (10+ Reviews)",
    startingPrice: "$1,200",
    description: [
      "From SaaS dashboards to internal tools and customer portals — I architect and build full-stack web applications using modern, type-safe stacks. The result is a product that scales, ships fast, and is a joy for your engineering team to extend.",
      "I handle everything from auth, database modeling, and API design to deployment, monitoring, and CI/CD — you get a working app, not a half-finished prototype.",
    ],
    deliverables: [
      "Next.js / React frontend with TypeScript",
      "Node.js / Express or serverless backend",
      "Database design (Postgres / MongoDB)",
      "Authentication & role-based access",
      "Cloud deployment (Vercel / Railway / AWS)",
      "Documentation & handoff",
    ],
    process: [
      { title: "Scope", desc: "User stories, data model, integrations." },
      { title: "Architecture", desc: "Stack choices, infra plan, milestones." },
      { title: "Sprints", desc: "Weekly demos, deploy on every merge." },
      { title: "Handoff", desc: "Docs, repo access, deployment runbook." },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Tailwind"],
    faq: [
      { q: "Can you join an existing codebase?", a: "Absolutely — I'm comfortable jumping into legacy or in-progress projects, auditing the codebase, and proposing a migration path." },
      { q: "Do you write tests?", a: "Yes. Unit + integration tests with Vitest / Jest are standard, and I can set up E2E tests with Playwright on request." },
    ],
  },
  {
    slug: "ui-ux-design",
    icon: PenTool,
    title: "UI/UX Design for Websites and Apps",
    short:
      "End-to-end product design — research, wireframes, prototypes, and design systems built for clarity and scale.",
    banner:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1600&auto=format&fit=crop",
    delivery: "7-14 Days Delivery",
    rating: "4.9 (10+ Reviews)",
    startingPrice: "$650",
    description: [
      "I design interfaces that feel obvious — clear hierarchy, considered motion, and pixel-perfect Figma files your developers will actually thank you for. Every project starts with the user, not the trend.",
      "From quick MVP wireframes to full design systems with tokens, components, and dark/light themes, I tailor the deliverable to your stage and team.",
    ],
    deliverables: [
      "User flows & wireframes",
      "High-fidelity Figma designs",
      "Interactive prototype",
      "Component library / design tokens",
      "Mobile, tablet, desktop variants",
      "Developer handoff documentation",
    ],
    process: [
      { title: "Research", desc: "User interviews, competitor audit, references." },
      { title: "Wireframe", desc: "Low-fi flows for fast iteration." },
      { title: "Hi-Fi Design", desc: "Pixel-perfect screens & prototype." },
      { title: "Handoff", desc: "Annotated Figma + walkthrough call." },
    ],
    techStack: ["Figma", "Adobe XD", "FigJam", "Framer", "Spline"],
    faq: [
      { q: "Do you also implement the designs?", a: "Yes — many clients hire me end-to-end. Or I can hand off to your team with a detailed Figma + spec." },
      { q: "Can you redesign an existing product?", a: "Definitely. I run a UX audit first, identify the highest-impact fixes, then deliver a phased redesign." },
    ],
  },
  {
    slug: "branding",
    icon: Sparkles,
    title: "Brand Identity & Logo Design",
    short:
      "Logos, type systems, and brand guidelines that make startups look like the category leader.",
    banner:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1600&auto=format&fit=crop",
    delivery: "7-10 Days Delivery",
    rating: "4.9 (10+ Reviews)",
    startingPrice: "$400",
    description: [
      "A modern brand isn't just a logo — it's a system. I deliver typography pairings, color palettes, logo lockups, and usage guidelines that work across web, social, and print.",
      "Whether you're rebranding or starting from zero, I run a structured discovery process to make sure the identity reflects your positioning, not just your taste.",
    ],
    deliverables: [
      "Primary + secondary logo lockups",
      "Color palette with usage rules",
      "Typography system (display + body)",
      "Brand guidelines PDF",
      "Social media kit",
      "Source files (Figma + SVG + PNG)",
    ],
    process: [
      { title: "Discovery", desc: "Positioning, audience, references." },
      { title: "Concepts", desc: "3 directions to choose from." },
      { title: "Refine", desc: "Iterate the chosen direction to perfection." },
      { title: "Deliver", desc: "Guidelines + all source files." },
    ],
    techStack: ["Figma", "Illustrator", "Photoshop"],
    faq: [
      { q: "Do you offer rush delivery?", a: "Yes — 50% surcharge for 3-5 day turnaround on logo + colors only." },
    ],
  },
  {
    slug: "mobile-app-design",
    icon: Smartphone,
    title: "Mobile App Design (iOS & Android)",
    short:
      "iOS & Android product flows that feel native — refined motion, accessible patterns, polish.",
    banner:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1600&auto=format&fit=crop",
    delivery: "10-15 Days Delivery",
    rating: "4.9 (10+ Reviews)",
    startingPrice: "$800",
    description: [
      "Mobile-first design that respects platform conventions. I design native-feeling iOS and Android apps with attention to navigation patterns, gestures, motion, and accessibility — so your users feel at home from the first tap.",
      "Deliverables include component libraries scoped to mobile, motion specs, and prototypes you can demo to investors or users.",
    ],
    deliverables: [
      "iOS + Android screens",
      "Interactive Figma prototype",
      "Motion & micro-interaction specs",
      "Design tokens for the dev team",
      "Light & dark themes",
      "App store screenshots & icon",
    ],
    process: [
      { title: "Flows", desc: "Map every screen and state." },
      { title: "Wireframes", desc: "Low-fi for fast feedback." },
      { title: "Visual Design", desc: "Hi-fi screens in both themes." },
      { title: "Prototype", desc: "Click-through demo + handoff." },
    ],
    techStack: ["Figma", "Principle", "Lottie", "Rive"],
    faq: [
      { q: "Do you design for tablets too?", a: "Yes — iPad and Android tablet variants are a common add-on (+30%)." },
    ],
  },
  {
    slug: "mvp-sprint",
    icon: Rocket,
    title: "MVP in 30 Days",
    short:
      "From idea to shipped — design + build sprint focused on real users, real feedback, real revenue.",
    banner:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop",
    delivery: "30 Days Delivery",
    rating: "5.0 (5+ Reviews)",
    startingPrice: "$4,500",
    description: [
      "A focused 30-day sprint that takes your idea from a one-pager to a live, paying-customer-ready MVP. We scope ruthlessly, ship weekly, and avoid the perfectionism trap that kills most early projects.",
      "Best for solo founders or pre-seed startups who need momentum and a real product to show users, not another deck.",
    ],
    deliverables: [
      "Scoped MVP (1 core flow done well)",
      "Branding lite (logo + colors)",
      "Product design in Figma",
      "Full-stack build + deploy",
      "Analytics & error monitoring",
      "Post-launch hypercare week",
    ],
    process: [
      { title: "Week 1 — Define", desc: "Strip scope to the essential flow." },
      { title: "Week 2 — Design", desc: "Figma screens, prototype, validate." },
      { title: "Week 3 — Build", desc: "Ship to staging, test with friendlies." },
      { title: "Week 4 — Launch", desc: "Deploy, monitor, iterate." },
    ],
    techStack: ["Next.js", "Supabase", "Stripe", "Vercel", "PostHog"],
    faq: [
      { q: "What if scope grows?", a: "We park new ideas in a 'V2' list. Sprint stays at 30 days no matter what." },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
