"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const NAV_LINKS = [
  { href: "/newsletter", label: "Newsletter" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="w-full py-4 sm:py-5 bg-white/90 backdrop-blur-sm border-b-2 border-edge sticky top-0 z-30">
      <div className="max-w-[1050px] mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2.5 group">
            <motion.div
              whileHover={{ rotate: -8, scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] bg-primary flex items-center justify-center shrink-0"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 1L3 10h4l-1 7 7-10H9l1-6z" fill="#2A2A2A" />
              </svg>
            </motion.div>
            <span className="font-display text-2xl sm:text-3xl font-bold text-ink">
              AuDHD<span className="text-ink-soft">.co</span>
            </span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-3 py-2 sm:px-4 sm:py-2.5 rounded-full"
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-primary rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span
                    className={`relative text-sm sm:text-base font-extrabold transition-colors ${
                      isActive ? "text-ink" : "text-[#5c5c5c] hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
