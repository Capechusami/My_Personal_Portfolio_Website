"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, Briefcase, FolderOpenDot, Newspaper, Mail } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: User },
  { href: "/services", label: "Services", icon: Briefcase },
  { href: "/portfolio", label: "Portfolio", icon: FolderOpenDot },
  { href: "/blogs", label: "Blogs", icon: Newspaper },
  { href: "/contact", label: "Contact", icon: Mail },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden lg:flex fixed right-4 top-1/2 -translate-y-1/2 z-40">
      <nav className="glass border border-line rounded-full py-3 px-2 flex flex-col gap-1">
        {items.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="group relative flex items-center justify-center"
              aria-label={label}
            >
              <motion.span
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className={`relative flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                  active
                    ? "bg-accent text-black"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon size={18} strokeWidth={2} />
              </motion.span>
              <span className="pointer-events-none absolute right-12 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md text-xs whitespace-nowrap bg-panel border border-line opacity-0 group-hover:opacity-100 transition-opacity">
                {label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
