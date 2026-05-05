"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  Home,
  User,
  Briefcase,
  FolderOpenDot,
  Newspaper,
  Mail,
} from "lucide-react";
import { Mark } from "./Logo";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: User },
  { href: "/services", label: "Services", icon: Briefcase },
  { href: "/portfolio", label: "Portfolio", icon: FolderOpenDot },
  { href: "/blogs", label: "Blogs", icon: Newspaper },
  { href: "/contact", label: "Contact", icon: Mail },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // lock scroll
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="lg:hidden w-10 h-10 rounded-full glass border border-line flex items-center justify-center hover:bg-accent hover:text-black hover:border-accent transition-colors"
      >
        <Menu size={18} />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[85%] max-w-sm bg-panel border-l border-line p-6 flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between">
                <Mark size={36} />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="w-10 h-10 rounded-full border border-line flex items-center justify-center hover:bg-accent hover:text-black hover:border-accent transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="mt-10 flex-1 flex flex-col gap-1.5">
                {items.map(({ href, label, icon: Icon }, i) => {
                  const active = pathname === href;
                  return (
                    <motion.div
                      key={href}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.05 }}
                    >
                      <Link
                        href={href}
                        className={`group flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border transition-all ${
                          active
                            ? "bg-accent text-black border-accent"
                            : "border-line hover:border-accent/60 hover:bg-white/[0.03]"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon size={18} />
                          <span className="font-display text-base">{label}</span>
                        </span>
                        <span
                          className={`text-xs ${
                            active ? "text-black/60" : "text-muted"
                          }`}
                        >
                          0{i + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="pt-6 border-t border-line text-xs text-muted">
                <p>
                  Need a website?{" "}
                  <Link href="/contact" className="text-accent">
                    Let&apos;s talk →
                  </Link>
                </p>
                <p className="mt-2">© Samuel Tesfachew</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
