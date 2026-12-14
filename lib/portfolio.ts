export type PortfolioItem = {
  id: string;
  title: string;
  category: string;
  img: string;
  href: string;
  external: boolean;
};

export const portfolio: PortfolioItem[] = [
  // ---- Featured: Design & Development ----
  {
    id: "abyssinia-events",
    title: "Abyssinia Events — Website & Management System Design and Development",
    category: "Web Development",
    img: "/portfolio/abyssinia-events.png",
    href: "https://abyssinia-events-nu.vercel.app/",
    external: true,
  },
  {
    id: "hab-jewelry",
    title: "Hab Jewelry — Website Design and Development",
    category: "Web Development",
    img: "/portfolio/hab-jewelry.png",
    href: "https://aurea-gold.vercel.app/",
    external: true,
  },
  {
    id: "yenecomad",
    title: "Yenecomad — Website Design and Development",
    category: "Web Development",
    img: "/portfolio/yenecomad.png",
    href: "https://yencomad.vercel.app/",
    external: true,
  },

  // ---- Web Development ----
  {
    id: "fundchain",
    title: "FundChain — Web3 Crowdfunding Platform",
    category: "Web Development",
    img: "/portfolio/fundchain.png",
    href: "https://fundchain-livid.vercel.app/",
    external: true,
  },
  {
    id: "astuecsf-lms",
    title: "ASTUECSF Learning Management System",
    category: "Web Development",
    img: "/portfolio/astuecsf-lms.png",
    href: "https://astuecsf.wuaze.com/",
    external: true,
  },

  // ---- UI/UX Design ----
  {
    id: "course-dashboard",
    title: "Online Learning Dashboard UI Design",
    category: "UI/UX Design",
    img: "/portfolio/course-dashboard.png",
    href: "https://www.figma.com/proto/GxGi8J7vC2vqNfSjEloPHJ/Dashboard?node-id=1-3&t=C4ckE6FPicuCVETQ-1",
    external: true,
  },
  {
    id: "flight-booking-app",
    title: "Flight Booking App Design",
    category: "UI/UX Design",
    img: "/portfolio/flight-booking.png",
    href: "https://www.figma.com/design/B2KztcFCTXj2GbLDRc5nAs/Onyx-Course-Task-1-?node-id=0-1&t=JkEcteUgwhVys7US-1",
    external: true,
  },
  {
    id: "yencomad-redesign",
    title: "Yencomad Construction Website Redesign",
    category: "UI/UX Design",
    img: "/portfolio/yencomad-redesign.jpg",
    href: "https://www.figma.com/proto/W00V7CbjPzP5UkSNZqUjFW/Yencomad-COnstruction-Website-Redesign?node-id=1-2&t=O6NLXw0mkRsTpamN-1",
    external: true,
  },
  {
    id: "hiblink-tech",
    title: "Hiblink Tech Company Website Redesign",
    category: "UI/UX Design",
    img: "/portfolio/hiblink-tech.png",
    href: "https://www.figma.com/design/dBthLVAHZls7RbRptWGNqa/Design?node-id=0-1&t=c8BZRbpdC8xZO8NR-1",
    external: true,
  },
  {
    id: "car-rental-app",
    title: "Car Rental Mobile App Design",
    category: "UI/UX Design",
    img: "/portfolio/car-rental-app.png",
    href: "https://www.figma.com/design/oG0j0EsApPwR67nnprfSXr/Car-Rental-Mobile-App-Design?node-id=0-1&t=KVN4pzZeTPLuNxHy-1",
    external: true,
  },
  {
    id: "crm-dashboard",
    title: "CRM Client Management Dashboard Design",
    category: "UI/UX Design",
    img: "/portfolio/crm-dashboard.png",
    href: "https://www.figma.com/proto/PP92hlK80tvh5S5y2V8z3A/CRM---Client-Management-Dashboard-UI?node-id=34-545&t=aPxf4q4jNt0MVoQT-1",
    external: true,
  },
];

export const portfolioCategories = ["All", "Web Development", "UI/UX Design"];
