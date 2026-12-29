"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X, FileText, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/resume";

const NAV_ITEMS = [
  { label: "Overview", href: "#overview" },
  { label: "Analytics Lab", href: "#analytics-lab" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 no-print ${
        scrolled
          ? "bg-canvas/88 backdrop-blur-md border-b border-line"
          : "bg-canvas/65 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#overview"
          className="group flex items-center gap-2.5 focus-visible:outline-none"
          aria-label="Rahul Sheelam — Back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-obsidian text-xs font-semibold tracking-tight text-white transition-transform duration-200 group-hover:-translate-y-0.5 font-display">
            {PROFILE.initials}
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-ink">
            {PROFILE.name}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 py-2 text-[13px] font-medium text-ink transition-all hover:border-ink/30 hover:bg-surface-muted"
          >
            <FileText className="h-3.5 w-3.5 text-teal" />
            Resume
          </Link>
          <a
            href="#contact"
            className="inline-flex items-center gap-1 rounded-lg bg-obsidian px-3.5 py-2 text-[13px] font-medium text-white transition-all hover:bg-teal"
          >
            Hire Me
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="h-[2px] w-full bg-teal"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-line bg-surface md:hidden"
          >
            <nav className="flex flex-col px-5 py-4 gap-1" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 flex gap-2 border-t border-line pt-3">
                <Link
                  href="/resume"
                  onClick={() => setMobileOpen(false)}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-canvas px-3 py-2.5 text-sm font-medium text-ink"
                >
                  <FileText className="h-4 w-4 text-teal" />
                  Resume
                </Link>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-obsidian px-3 py-2.5 text-sm font-medium text-white"
                >
                  Contact
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
