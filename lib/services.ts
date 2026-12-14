import {
  Code2,
  PenTool,
  MonitorSmartphone,
  Rocket,
  Palette,
  Shapes,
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
  /** One-line positioning statement shown under the title on the detail page. */
  tagline: string;
  description: string[];
  /** Who this service is a good fit for. */
  idealFor: string[];
  /** Concrete outcomes the client walks away with. */
  outcomes: { value: string; label: string }[];
  deliverables: string[];
  process: { title: string; desc: string }[];
  techStack: string[];
  faq: { q: string; a: string }[];
};

const img = (id: string) =>
  `https://images.unsplash.com/${id}?q=90&w=2000&auto=format&fit=crop`;

export const services: Service[] = [
  {
    slug: "ui-ux-design",
    icon: PenTool,
    title: "UI/UX & Product Design",
    short:
      "Research-led product design — flows, wireframes, prototypes and design systems built for clarity and scale.",
    tagline: "Interfaces that feel obvious from the very first click.",
    banner: img("photo-1522542550221-31fd19575a2d"),
    delivery: "7-14 Days Delivery",
    rating: "4.9 (10+ Reviews)",
    description: [
      "Good design removes friction. I start with your users and your business goals, map the journeys that matter, and turn them into clear, considered interfaces — tested as prototypes before a single line of production code is written.",
      "Because I also build what I design, every screen is engineered to be realistic: consistent components, real content, responsive states and motion that developers can actually ship.",
    ],
    idealFor: [
      "Startups shaping a new product or MVP",
      "Teams redesigning a dated or confusing product",
      "Founders who need investor-ready prototypes",
    ],
    outcomes: [
      { value: "100%", label: "Developer-ready Figma files" },
      { value: "3", label: "Breakpoints designed" },
      { value: "1", label: "Scalable design system" },
    ],
    deliverables: [
      "UX audit, user flows & information architecture",
      "Low-fidelity wireframes",
      "High-fidelity UI in Figma",
      "Clickable interactive prototype",
      "Component library & design tokens",
      "Annotated developer handoff",
    ],
    process: [
      { title: "Discover", desc: "Goals, users, competitors and success metrics." },
      { title: "Structure", desc: "Flows, sitemap and low-fi wireframes." },
      { title: "Design", desc: "High-fidelity screens, states and motion." },
      { title: "Validate", desc: "Prototype testing, refinement and handoff." },
    ],
    techStack: ["Figma", "FigJam", "Framer", "Adobe Illustrator", "Adobe Photoshop"],
    faq: [
      {
        q: "Can you also build the design?",
        a: "Yes — most clients hire me end-to-end. I design in Figma, then build it in React / Next.js so nothing gets lost between mockup and production.",
      },
      {
        q: "Can you redesign an existing product?",
        a: "Absolutely. I begin with a UX audit to find the highest-impact problems, then deliver a phased redesign so your team can ship improvements continuously.",
      },
    ],
  },
  {
    slug: "web-design-development",
    icon: MonitorSmartphone,
    title: "Website Design & Development",
    short:
      "Custom-designed, high-performance websites built with Next.js — fast, responsive, animated and SEO-ready.",
    tagline: "A website that looks premium and loads in a blink.",
    banner: img("photo-1559028012-481c04fa702d"),
    delivery: "10-20 Days Delivery",
    rating: "4.9 (10+ Reviews)",
    description: [
      "Your website is often the first impression of your brand. I design it from scratch around your story and audience, then build it with Next.js and modern tooling — no templates, no bloated page builders.",
      "Every site ships with Core Web Vitals tuned, technical SEO in place, accessible markup and tasteful motion with GSAP or Framer Motion, plus an easy way for your team to update content.",
    ],
    idealFor: [
      "Businesses that have outgrown a template site",
      "Brands launching a new product or campaign",
      "Companies that need a fast, credible web presence",
    ],
    outcomes: [
      { value: "90+", label: "Lighthouse performance" },
      { value: "100%", label: "Custom design, no templates" },
      { value: "SEO", label: "Technical SEO built in" },
    ],
    deliverables: [
      "Custom website design in Figma",
      "Next.js + TypeScript development",
      "Responsive on mobile, tablet & desktop",
      "Scroll & hover animations (GSAP / Framer Motion)",
      "Headless CMS or admin for content updates",
      "Analytics, SEO & deployment setup",
    ],
    process: [
      { title: "Strategy", desc: "Goals, sitemap, content and references." },
      { title: "Design", desc: "Homepage concept, then the full page set." },
      { title: "Develop", desc: "Pixel-perfect build with weekly previews." },
      { title: "Launch", desc: "Performance audit, SEO check and deploy." },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion", "Vercel"],
    faq: [
      {
        q: "Will I be able to edit content myself?",
        a: "Yes. I connect a headless CMS or a simple admin panel so your team can update text, images and pages without touching code.",
      },
      {
        q: "Do you handle hosting and domains?",
        a: "I set up hosting (usually Vercel), domains, SSL and analytics — all in accounts you own.",
      },
    ],
  },
  {
    slug: "fullstack-web-applications",
    icon: Code2,
    title: "Full-Stack Web Application Development",
    short:
      "Production-ready web apps with Next.js, NestJS and modern databases. Clean architecture, fast ship cycles.",
    tagline: "From product idea to a scalable, production-grade platform.",
    banner: img("photo-1633356122544-f134324a6cee"),
    delivery: "3-6 Weeks Delivery",
    rating: "4.9 (10+ Reviews)",
    description: [
      "From SaaS platforms and dashboards to booking and management systems — I design and engineer complete web applications on a modern, type-safe stack that is a pleasure to extend.",
      "I own the whole surface: interface, API design, database modelling, authentication, payments, deployment and monitoring. You get a working product, not a half-finished prototype.",
    ],
    idealFor: [
      "Startups building a SaaS or marketplace",
      "Organisations digitising internal operations",
      "Teams that need a designer-engineer on one project",
    ],
    outcomes: [
      { value: "E2E", label: "Design to deployment" },
      { value: "Typed", label: "TypeScript front to back" },
      { value: "CI/CD", label: "Automated deployments" },
    ],
    deliverables: [
      "Product UI designed in Figma",
      "Next.js / React frontend with TypeScript",
      "NestJS, Node.js or FastAPI backend",
      "PostgreSQL / MongoDB data modelling",
      "Authentication & role-based access",
      "Cloud deployment, docs & handoff",
    ],
    process: [
      { title: "Scope", desc: "User stories, data model and integrations." },
      { title: "Architect", desc: "Stack, infrastructure and milestones." },
      { title: "Build", desc: "Weekly sprints with live staging demos." },
      { title: "Ship", desc: "Launch, monitoring, docs and handover." },
    ],
    techStack: ["Next.js", "React", "NestJS", "Node.js", "FastAPI", "PostgreSQL", "MongoDB", "Prisma"],
    faq: [
      {
        q: "Can you join an existing codebase?",
        a: "Yes — I'm comfortable auditing an existing project, stabilising it and proposing a clear path forward before adding new features.",
      },
      {
        q: "Do you write tests?",
        a: "Unit and integration tests are standard, and I can add end-to-end tests with Playwright for critical user flows.",
      },
    ],
  },
  {
    slug: "brand-identity",
    icon: Palette,
    title: "Brand Identity Design",
    short:
      "Complete visual identity systems — colour, typography, imagery and guidelines that make your brand unmistakable.",
    tagline: "A cohesive identity that makes you look like the category leader.",
    banner: img("photo-1561070791-2526d30994b5"),
    delivery: "10-14 Days Delivery",
    rating: "4.9 (10+ Reviews)",
    description: [
      "A strong brand is a system, not a single logo. I define how your brand looks, feels and speaks visually — colour palette, type pairing, graphic language and imagery direction — so every touchpoint feels unmistakably yours.",
      "Everything is designed with digital products in mind first, so your identity translates seamlessly into your website, app, social channels and print.",
    ],
    idealFor: [
      "New businesses launching to market",
      "Established companies ready to rebrand",
      "Startups preparing for fundraising or growth",
    ],
    outcomes: [
      { value: "1", label: "Complete brand system" },
      { value: "20+", label: "Branded touchpoints" },
      { value: "PDF", label: "Brand guidelines book" },
    ],
    deliverables: [
      "Brand discovery & positioning workshop",
      "Colour palette with usage rules",
      "Typography system (display + body)",
      "Graphic elements & imagery direction",
      "Brand guidelines document",
      "Social media & stationery kit",
    ],
    process: [
      { title: "Discover", desc: "Positioning, audience and competitors." },
      { title: "Moodboard", desc: "Visual directions to align on a feel." },
      { title: "Design", desc: "Build the full identity system." },
      { title: "Deliver", desc: "Guidelines and all source files." },
    ],
    techStack: ["Adobe Illustrator", "Adobe Photoshop", "Figma"],
    faq: [
      {
        q: "Is a logo included?",
        a: "Brand identity pairs perfectly with the Logo Design service. Book them together for a complete package at a combined rate.",
      },
      {
        q: "What files will I receive?",
        a: "Editable source files (AI, Figma), web-ready SVG/PNG exports and a guidelines PDF your team and partners can follow.",
      },
    ],
  },
  {
    slug: "logo-design",
    icon: Shapes,
    title: "Logo Design",
    short:
      "Distinctive, timeless logos — crafted to scale from an app icon to a billboard.",
    tagline: "A mark people remember — and recognise at any size.",
    banner: img("photo-1558655146-9f40138edfeb"),
    delivery: "5-7 Days Delivery",
    rating: "5.0 (10+ Reviews)",
    description: [
      "A great logo is simple, memorable and built to last. I explore multiple concept directions grounded in your brand story, then refine the chosen one with precise geometry, balanced spacing and careful typography.",
      "Every logo is tested in real contexts — favicons, app icons, social avatars, signage and dark or light backgrounds — so it works everywhere from day one.",
    ],
    idealFor: [
      "New businesses that need a professional mark",
      "Brands with an outdated or inconsistent logo",
      "Products and apps that need an icon",
    ],
    outcomes: [
      { value: "3", label: "Initial concepts" },
      { value: "4", label: "Logo variations" },
      { value: "Vector", label: "Infinitely scalable" },
    ],
    deliverables: [
      "3 unique logo concepts",
      "Primary, secondary & icon versions",
      "Monochrome and reversed variants",
      "Favicon & app icon exports",
      "Logo usage mini-guide",
      "Source files (AI, SVG, PNG, PDF)",
    ],
    process: [
      { title: "Brief", desc: "Your story, values and audience." },
      { title: "Sketch", desc: "Explore ideas before going digital." },
      { title: "Concepts", desc: "Three refined directions presented." },
      { title: "Finalise", desc: "Polish, variations and export." },
    ],
    techStack: ["Adobe Illustrator", "Adobe Photoshop", "Figma"],
    faq: [
      {
        q: "How many revisions are included?",
        a: "Two rounds of revisions on the chosen concept are included, which is usually more than enough to get it right.",
      },
      {
        q: "Will I own the logo?",
        a: "Yes — once the project is complete you receive full ownership and all source files.",
      },
    ],
  },
  {
    slug: "mobile-app-design",
    icon: Smartphone,
    title: "Mobile App Design (iOS & Android)",
    short:
      "Native-feeling iOS and Android product design — refined motion, accessible patterns and real polish.",
    tagline: "Apps that feel at home on every device from the first tap.",
    banner: img("photo-1609921212029-bb5a28e60960"),
    delivery: "10-15 Days Delivery",
    rating: "4.9 (10+ Reviews)",
    description: [
      "Mobile-first design that respects platform conventions. I design iOS and Android apps with careful attention to navigation, gestures, motion and accessibility so users feel at home immediately.",
      "You get mobile-scoped component libraries, motion specs and polished prototypes you can test with users or demo to investors.",
    ],
    idealFor: [
      "Startups launching a mobile product",
      "Businesses extending a web product to mobile",
      "Teams preparing an app store launch",
    ],
    outcomes: [
      { value: "2", label: "Platforms covered" },
      { value: "Light", label: "& dark themes" },
      { value: "Proto", label: "Investor-ready prototype" },
    ],
    deliverables: [
      "iOS + Android screen designs",
      "Interactive Figma prototype",
      "Motion & micro-interaction specs",
      "Design tokens for developers",
      "Light & dark themes",
      "App store screenshots & icon",
    ],
    process: [
      { title: "Flows", desc: "Map every screen and state." },
      { title: "Wireframe", desc: "Low-fi layouts for fast feedback." },
      { title: "Visual", desc: "High-fidelity screens in both themes." },
      { title: "Prototype", desc: "Click-through demo and handoff." },
    ],
    techStack: ["Figma", "Framer", "Lottie", "Rive"],
    faq: [
      {
        q: "Do you design for tablets too?",
        a: "Yes — iPad and Android tablet layouts are a common add-on.",
      },
    ],
  },
  {
    slug: "mvp-sprint",
    icon: Rocket,
    title: "MVP in 30 Days",
    short:
      "From idea to live product — a focused design + build sprint aimed at real users and real feedback.",
    tagline: "Stop planning. Launch something real in four weeks.",
    banner: img("photo-1460925895917-afdab827c52f"),
    delivery: "30 Days Delivery",
    rating: "5.0 (5+ Reviews)",
    description: [
      "A focused 30-day sprint that takes your idea from a one-pager to a live product ready for paying customers. We scope ruthlessly, ship weekly and avoid the perfectionism that stalls most early projects.",
      "Ideal for founders who need momentum and a real product to put in front of users — not another pitch deck.",
    ],
    idealFor: [
      "Solo founders and pre-seed startups",
      "Teams validating a new product idea",
      "Businesses testing a new revenue stream",
    ],
    outcomes: [
      { value: "30", label: "Days to launch" },
      { value: "1", label: "Core flow, done right" },
      { value: "Live", label: "Real users, real data" },
    ],
    deliverables: [
      "Scoped MVP (one core flow done well)",
      "Lite branding (logo + colours)",
      "Product design in Figma",
      "Full-stack build & deployment",
      "Analytics & error monitoring",
      "Post-launch support week",
    ],
    process: [
      { title: "Week 1 — Define", desc: "Strip the scope to the essential flow." },
      { title: "Week 2 — Design", desc: "Figma screens, prototype, validate." },
      { title: "Week 3 — Build", desc: "Ship to staging and test with users." },
      { title: "Week 4 — Launch", desc: "Deploy, monitor and iterate." },
    ],
    techStack: ["Figma", "Next.js", "NestJS", "PostgreSQL", "Stripe", "Vercel"],
    faq: [
      {
        q: "What if the scope grows?",
        a: "New ideas go on a 'V2' list. The sprint stays at 30 days so you launch on time.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
