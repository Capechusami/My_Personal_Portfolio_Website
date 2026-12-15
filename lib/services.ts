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
  /** The client problem this service solves — framed before the solution. */
  challenge: string;
  description: string[];
  /** Who this service is a good fit for. */
  idealFor: string[];
  /** Concrete outcomes the client walks away with. */
  outcomes: { value: string; label: string }[];
  deliverables: string[];
  process: { title: string; when: string; desc: string }[];
  techStack: string[];
  /** Portfolio item ids (lib/portfolio.ts) shown as proof of work. */
  related: string[];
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
      "Research-led product design for web apps and websites: flows, wireframes, prototypes and design systems built for clarity and scale.",
    tagline: "Interfaces that feel obvious from the very first click.",
    banner: img("photo-1522542550221-31fd19575a2d"),
    delivery: "1-2 Weeks Delivery",
    rating: "4.9 (10+ Reviews)",
    challenge:
      "Confusing flows, inconsistent screens and features users never find quietly cost you sign-ups, sales and support time. Most of these problems are invisible to the team that built the product, but obvious to the people using it.",
    description: [
      "I design products around how people actually think and behave. Every engagement starts with your users and business goals, maps the journeys that matter most, and turns them into clear, considered interfaces that are validated as prototypes before development begins.",
      "Because I also build what I design, every screen is realistic to implement: consistent components, real content, complete states (empty, loading, error) and responsive layouts your developers can ship with confidence.",
    ],
    idealFor: [
      "Startups shaping a new product or MVP",
      "Teams redesigning a dated or confusing product",
      "Founders who need an investor-ready prototype",
    ],
    outcomes: [
      { value: "100%", label: "Developer-ready Figma files" },
      { value: "3", label: "Breakpoints: mobile, tablet, desktop" },
      { value: "1", label: "Reusable design system" },
    ],
    deliverables: [
      "UX audit, user flows & information architecture",
      "Low-fidelity wireframes for key journeys",
      "High-fidelity UI for every screen and state",
      "Clickable, interactive prototype",
      "Component library & design tokens",
      "Annotated developer handoff",
    ],
    process: [
      { title: "Discover", when: "Days 1-2", desc: "Goals, users, competitors and success metrics." },
      { title: "Structure", when: "Days 2-4", desc: "User flows, sitemap and low-fi wireframes." },
      { title: "Design", when: "Days 4-9", desc: "High-fidelity screens, states and interactions." },
      { title: "Validate & hand off", when: "Days 9-14", desc: "Prototype review, refinements and handoff." },
    ],
    techStack: ["Figma", "FigJam", "Framer", "Adobe Illustrator", "Adobe Photoshop"],
    related: ["crm-dashboard", "course-dashboard", "hiblink-tech"],
    faq: [
      {
        q: "How long does a UI/UX project take?",
        a: "Most web product and website designs are completed in 1–2 weeks. Larger products are split into clear phases, so you see finished, reviewable work every week.",
      },
      {
        q: "Can you also build the design?",
        a: "Yes. Many clients hire me end-to-end: I design the product and then build it, so nothing is lost between the approved design and the live product.",
      },
      {
        q: "Can you redesign an existing product?",
        a: "Absolutely. I begin with a UX audit to find the issues that hurt usability and conversion most, then deliver a prioritised redesign your team can roll out in phases.",
      },
    ],
  },
  {
    slug: "web-design-development",
    icon: MonitorSmartphone,
    title: "Website Design & Development",
    short:
      "Custom-designed, high-performance websites that look premium, load fast and turn visitors into clients.",
    tagline: "A website that looks premium and loads in a blink.",
    banner: img("photo-1559028012-481c04fa702d"),
    delivery: "2-4 Weeks Delivery",
    rating: "4.9 (10+ Reviews)",
    challenge:
      "Visitors decide in seconds whether to trust a business. A slow, generic or outdated website sends them straight to a competitor, no matter how good your service actually is.",
    description: [
      "I design your website from scratch around your story, your audience and the action you want visitors to take. No templates and no bloated page builders: just a fast, distinctive site built on a modern, reliable foundation.",
      "Every site ships with performance tuned, technical SEO in place, accessible markup and tasteful motion, plus a simple way for your team to update content without needing a developer.",
    ],
    idealFor: [
      "Businesses that have outgrown a template site",
      "Brands launching a new product or campaign",
      "Companies that need a fast, credible web presence",
    ],
    outcomes: [
      { value: "90+", label: "Lighthouse performance score" },
      { value: "100%", label: "Custom design, no templates" },
      { value: "SEO", label: "Technical SEO built in" },
    ],
    deliverables: [
      "Custom website design (desktop & mobile)",
      "Responsive, pixel-perfect development",
      "Scroll and hover animations",
      "Content management for easy updates",
      "Technical SEO, analytics & performance tuning",
      "Deployment, domain & SSL setup",
    ],
    process: [
      { title: "Strategy", when: "Week 1", desc: "Goals, sitemap, content plan and references." },
      { title: "Design", when: "Week 1-2", desc: "Homepage concept first, then every page." },
      { title: "Develop", when: "Week 2-3", desc: "Pixel-perfect build with live preview links." },
      { title: "Launch", when: "Week 3-4", desc: "QA, performance and SEO checks, then go live." },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion", "Vercel"],
    related: ["abyssinia-events", "hab-jewelry", "yenecomad"],
    faq: [
      {
        q: "How long does a website take?",
        a: "Most websites are designed, built and launched in 2–4 weeks, depending on the number of pages and features. You'll get a milestone plan before we start.",
      },
      {
        q: "Will I be able to edit content myself?",
        a: "Yes. I set up a simple content management system so your team can update text, images and pages without touching code, and I walk you through it at handover.",
      },
      {
        q: "Do you handle hosting and domains?",
        a: "Yes. I configure hosting, your domain, SSL and analytics, all in accounts that you own and control.",
      },
    ],
  },
  {
    slug: "fullstack-web-applications",
    icon: Code2,
    title: "Full-Stack Web Application Development",
    short:
      "Production-ready web applications, dashboards and management systems, designed and engineered end-to-end.",
    tagline: "From product idea to a secure, scalable platform.",
    banner: img("photo-1633356122544-f134324a6cee"),
    delivery: "2-4 Weeks Delivery",
    rating: "4.9 (10+ Reviews)",
    challenge:
      "Spreadsheets, disconnected tools and manual processes slow growing businesses down. Off-the-shelf software rarely fits how you actually work, and half-finished custom builds are worse than none.",
    description: [
      "I design and engineer complete web applications, from booking and management systems to dashboards, portals and SaaS products, on a modern, type-safe stack that's reliable today and easy to extend tomorrow.",
      "You get one accountable partner across the whole product: interface, API, database, authentication, deployment and monitoring. The result is a working, documented product, not a prototype that needs rescuing.",
    ],
    idealFor: [
      "Startups building a SaaS or marketplace",
      "Organisations digitising internal operations",
      "Teams that need design and engineering in one partner",
    ],
    outcomes: [
      { value: "E2E", label: "Design through deployment" },
      { value: "Secure", label: "Auth & role-based access" },
      { value: "Docs", label: "Full technical handover" },
    ],
    deliverables: [
      "Product UI designed for your workflows",
      "Responsive front-end application",
      "Robust API & back-end services",
      "Database design & data modelling",
      "Authentication & role-based permissions",
      "Cloud deployment, documentation & handover",
    ],
    process: [
      { title: "Scope", when: "Week 1", desc: "User stories, data model and integrations." },
      { title: "Design", when: "Week 1-2", desc: "Key screens and flows approved before build." },
      { title: "Build", when: "Week 2-4", desc: "Iterative sprints with a live staging link." },
      { title: "Ship", when: "Week 4", desc: "Launch, monitoring, docs and handover." },
    ],
    techStack: ["Next.js", "React", "NestJS", "Node.js", "FastAPI", "PostgreSQL", "MongoDB", "Prisma"],
    related: ["abyssinia-events", "fundchain", "astuecsf-lms"],
    faq: [
      {
        q: "How long does a web application take?",
        a: "A focused web application or first product release typically takes 2–4 weeks. Larger platforms are delivered in phases, each one live and usable.",
      },
      {
        q: "Can you join an existing codebase?",
        a: "Yes. I start by auditing the existing project, stabilise what's there and agree on a clear path forward before adding new features.",
      },
      {
        q: "Who owns the code?",
        a: "You do. All source code, repositories and infrastructure accounts belong to you from day one.",
      },
    ],
  },
  {
    slug: "brand-identity",
    icon: Palette,
    title: "Brand Identity Design",
    short:
      "A complete visual identity: colour, typography, imagery and guidelines that make your brand unmistakable.",
    tagline: "A cohesive identity that makes you look like the category leader.",
    banner: img("photo-1561070791-2526d30994b5"),
    delivery: "Within 1 Week",
    rating: "4.9 (10+ Reviews)",
    challenge:
      "When every touchpoint looks slightly different, customers struggle to remember you, and trust is harder to earn. A logo on its own isn't enough to make a business feel established.",
    description: [
      "I build brand identities as complete systems. Colour palette, typography, graphic language and imagery direction work together so every touchpoint, from your website to your business card, feels unmistakably yours.",
      "Your identity is designed digital-first, so it translates seamlessly into websites, apps and social media, and it comes with clear guidelines your team and partners can follow.",
    ],
    idealFor: [
      "New businesses launching to market",
      "Established companies ready to rebrand",
      "Startups preparing for fundraising or growth",
    ],
    outcomes: [
      { value: "1", label: "Complete brand system" },
      { value: "7", label: "Days from brief to delivery" },
      { value: "PDF", label: "Brand guidelines book" },
    ],
    deliverables: [
      "Brand discovery & positioning",
      "Colour palette with usage rules",
      "Typography system (display + body)",
      "Graphic elements & imagery direction",
      "Brand guidelines document",
      "Social media & stationery templates",
    ],
    process: [
      { title: "Discover", when: "Day 1", desc: "Positioning, audience and competitors." },
      { title: "Moodboard", when: "Day 2", desc: "Visual directions to align on the feel." },
      { title: "Design", when: "Days 3-5", desc: "Build the complete identity system." },
      { title: "Deliver", when: "Days 6-7", desc: "Guidelines, templates and source files." },
    ],
    techStack: ["Adobe Illustrator", "Adobe Photoshop", "Figma"],
    related: [],
    faq: [
      {
        q: "How long does a brand identity take?",
        a: "A complete brand identity is delivered within one week, including a review round to refine the chosen direction.",
      },
      {
        q: "Is a logo included?",
        a: "Brand identity pairs naturally with Logo Design. Book them together and both are delivered as one cohesive package.",
      },
      {
        q: "What files will I receive?",
        a: "Editable source files, web-ready exports and a guidelines PDF. You receive full ownership of everything delivered.",
      },
    ],
  },
  {
    slug: "logo-design",
    icon: Shapes,
    title: "Logo Design",
    short:
      "Distinctive, timeless logos crafted to work everywhere, from an app icon to a billboard.",
    tagline: "A mark people remember, and recognise at any size.",
    banner: img("photo-1558655146-9f40138edfeb"),
    delivery: "Within 1 Week",
    rating: "5.0 (10+ Reviews)",
    challenge:
      "A generic or amateur logo makes even an excellent business look small. It's often the very first thing people see, and it shapes how much they're willing to trust and pay.",
    description: [
      "A great logo is simple, memorable and built to last. I explore multiple concept directions grounded in your brand story, then refine the chosen one with precise geometry, balanced spacing and careful typography.",
      "Every logo is tested in real contexts: favicons, app icons, social avatars, signage, and light and dark backgrounds. It works everywhere from day one.",
    ],
    idealFor: [
      "New businesses that need a professional mark",
      "Brands with an outdated or inconsistent logo",
      "Products and apps that need an icon",
    ],
    outcomes: [
      { value: "3", label: "Initial concepts" },
      { value: "4", label: "Logo variations" },
      { value: "Vector", label: "Infinitely scalable files" },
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
      { title: "Brief", when: "Day 1", desc: "Your story, values and audience." },
      { title: "Sketch", when: "Day 2", desc: "Explore ideas broadly before refining." },
      { title: "Concepts", when: "Days 3-4", desc: "Three refined directions presented." },
      { title: "Finalise", when: "Days 5-7", desc: "Revisions, variations and final export." },
    ],
    techStack: ["Adobe Illustrator", "Adobe Photoshop", "Figma"],
    related: [],
    faq: [
      {
        q: "How long does a logo take?",
        a: "Your final logo is delivered within one week, including concepts and revision rounds.",
      },
      {
        q: "How many revisions are included?",
        a: "Two rounds of revisions on your chosen concept are included, which is almost always enough to get it exactly right.",
      },
      {
        q: "Will I own the logo?",
        a: "Yes. Once the project is complete you receive full ownership and all source files.",
      },
    ],
  },
  {
    slug: "mobile-app-design",
    icon: Smartphone,
    title: "Mobile App Design (iOS & Android)",
    short:
      "Native-feeling iOS and Android app design with refined motion, accessible patterns and real polish.",
    tagline: "Apps that feel at home on every device from the first tap.",
    banner: img("photo-1609921212029-bb5a28e60960"),
    delivery: "1-2 Weeks Delivery",
    rating: "4.9 (10+ Reviews)",
    challenge:
      "Users judge an app within its first few screens. Clunky navigation, unclear onboarding or an interface that ignores platform conventions leads straight to uninstalls and poor reviews.",
    description: [
      "I design iOS and Android apps that respect platform conventions while still feeling distinctly yours, with careful attention to navigation, gestures, motion and accessibility.",
      "You receive mobile-specific component libraries, interaction specs and a polished, clickable prototype you can test with users or present to investors.",
    ],
    idealFor: [
      "Startups launching a mobile product",
      "Businesses extending a web product to mobile",
      "Teams preparing an app store launch",
    ],
    outcomes: [
      { value: "2", label: "Platforms: iOS & Android" },
      { value: "2", label: "Themes: light & dark" },
      { value: "1", label: "Investor-ready prototype" },
    ],
    deliverables: [
      "iOS & Android screen designs",
      "Interactive, clickable prototype",
      "Motion & micro-interaction specs",
      "Design tokens for developers",
      "Light & dark themes",
      "App store screenshots & icon",
    ],
    process: [
      { title: "Flows", when: "Days 1-2", desc: "Map every screen and state." },
      { title: "Wireframe", when: "Days 2-4", desc: "Low-fi layouts for fast feedback." },
      { title: "Visual design", when: "Days 4-10", desc: "High-fidelity screens in both themes." },
      { title: "Prototype", when: "Days 10-14", desc: "Clickable demo and developer handoff." },
    ],
    techStack: ["Figma", "Framer", "Lottie", "Rive"],
    related: ["car-rental-app", "flight-booking-app"],
    faq: [
      {
        q: "How long does a mobile app design take?",
        a: "Most mobile app designs are completed in 1–2 weeks, depending on the number of screens and flows.",
      },
      {
        q: "Do you design for tablets too?",
        a: "Yes. iPad and Android tablet layouts can be added to any project.",
      },
    ],
  },
  {
    slug: "mvp-sprint",
    icon: Rocket,
    title: "MVP in 30 Days",
    short:
      "From idea to live product: a focused design and build sprint aimed at real users and real feedback.",
    tagline: "Stop planning. Launch something real in four weeks.",
    banner: img("photo-1460925895917-afdab827c52f"),
    delivery: "30 Days Delivery",
    rating: "5.0 (5+ Reviews)",
    challenge:
      "Many promising ideas stall in endless planning, or burn their budget on features no one has asked for yet. The fastest way to learn what works is to put a focused product in front of real users.",
    description: [
      "A focused 30-day sprint that takes your idea from a one-pager to a live product ready for real customers. We scope ruthlessly, ship every week and avoid the perfectionism that stalls most early projects.",
      "Ideal for founders who need momentum and a real product to put in front of users and investors, not another pitch deck.",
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
      "Product design",
      "Full-stack build & deployment",
      "Analytics & error monitoring",
      "Post-launch support week",
    ],
    process: [
      { title: "Define", when: "Week 1", desc: "Strip the scope to the essential flow." },
      { title: "Design", when: "Week 2", desc: "Screens and prototype, validated with users." },
      { title: "Build", when: "Week 3", desc: "Ship to staging and test with real users." },
      { title: "Launch", when: "Week 4", desc: "Deploy, monitor and iterate." },
    ],
    techStack: ["Figma", "Next.js", "NestJS", "PostgreSQL", "Stripe", "Vercel"],
    related: ["fundchain", "astuecsf-lms"],
    faq: [
      {
        q: "What if the scope grows?",
        a: "New ideas go on a 'V2' list. The sprint stays at 30 days so you launch on time and learn from real users first.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
