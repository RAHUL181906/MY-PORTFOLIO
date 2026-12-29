"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownRight,
  FileText,
  MapPin,
  ShieldCheck,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { PROFILE, DISTINCT_CUSTOMER_AUDIT } from "@/data/resume";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function Hero() {
  const [cardTab, setCardTab] = useState<"snapshot" | "audit">("snapshot");

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-line bg-arch-grid"
    >
      {/* Subtle radial glow for editorial depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[480px] w-[480px] rounded-full bg-teal/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-120px] h-[360px] w-[360px] rounded-full bg-amber/6 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-teal/25 bg-surface px-3.5 py-1.5 text-xs font-medium text-ink shadow-xs"
            >
              <span className="h-2 w-2 rounded-full bg-teal" />
              <span>{PROFILE.availability}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.06 }}
              className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[58px]"
            >
              {PROFILE.name}
              <span className="mt-2 block text-[0.58em] font-medium leading-[1.18] tracking-[-0.02em] text-ink-secondary">
                Turning raw data into decisions{" "}
                <span className="text-teal">that hold up under audit.</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.14 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-[17px]"
            >
              {PROFILE.summary}
            </motion.p>

            {/* Primary actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#analytics-lab"
                className="inline-flex items-center gap-2 rounded-xl bg-obsidian px-5 py-3 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-teal"
              >
                Explore Power BI Showcase
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-medium text-ink transition-all hover:border-ink/30 hover:bg-surface-muted"
              >
                <FileText className="h-4 w-4 text-teal" />
                View Printable Resume
              </Link>
            </motion.div>

            {/* Meta row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.52, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-xs text-ink-muted"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-teal" />
                {PROFILE.location}
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-ink-secondary transition-colors hover:text-teal"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-ink-secondary transition-colors hover:text-teal"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
            </motion.div>
          </div>

          {/* Right interactive snapshot card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.58, delay: 0.16 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_18px_50px_-24px_rgba(17,19,21,0.22)]">
              {/* Card header with segmented tab */}
              <div className="flex items-center justify-between border-b border-line bg-canvas/70 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-teal" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                    Analyst Brief
                  </span>
                </div>
                <div
                  className="inline-flex rounded-lg border border-line bg-surface p-0.5"
                  role="tablist"
                  aria-label="Analyst brief view"
                >
                  {(
                    [
                      { id: "snapshot", label: "Metrics", icon: BarChart3 },
                      { id: "audit", label: "Audit", icon: ShieldCheck },
                    ] as const
                  ).map((tab) => {
                    const Icon = tab.icon;
                    const active = cardTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setCardTab(tab.id)}
                        className={`relative inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          active ? "text-white" : "text-ink-secondary hover:text-ink"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="heroCardTab"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-md bg-obsidian"
                          />
                        )}
                        <Icon className="relative z-10 h-3 w-3" />
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  {cardTab === "snapshot" ? (
                    <motion.div
                      key="snapshot"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="grid grid-cols-2 gap-3">
                        {PROFILE.highlights.map((item) => (
                          <div
                            key={item.label}
                            className="rounded-xl border border-line bg-canvas/60 p-3.5"
                          >
                            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                              {item.label}
                            </p>
                            <p className="mt-1.5 font-display text-xl font-semibold tracking-tight text-ink tabular-nums">
                              {item.value}
                            </p>
                            <p className="mt-0.5 text-[11px] text-ink-secondary">{item.note}</p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 rounded-xl border border-teal/20 bg-teal/5 p-3.5">
                        <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-teal">
                          Verified Dashboard Findings
                        </p>
                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-ink-secondary">Top Category</span>
                          <span className="font-mono font-semibold text-ink">Electronics</span>
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-ink-secondary">Highest-Sales Region</span>
                          <span className="font-mono font-semibold text-ink">South Region</span>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="audit"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex items-start gap-2.5 rounded-xl border border-amber/25 bg-amber/6 p-3.5">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                        <div>
                          <p className="text-xs font-semibold text-ink">
                            Distinct-Count Mismatch Investigation
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                            Documented why summing regional customer counts gave{" "}
                            <span className="font-mono font-semibold text-ink">
                              {DISTINCT_CUSTOMER_AUDIT.regionalSum}
                            </span>{" "}
                            while the unpartitioned table counted{" "}
                            <span className="font-mono font-semibold text-teal">
                              {DISTINCT_CUSTOMER_AUDIT.overallDistinct}
                            </span>{" "}
                            unique customers.
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 space-y-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono text-ink-muted">Overall DISTINCTCOUNT</span>
                          <span className="font-mono font-semibold text-teal tabular-nums">
                            258 unique
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                          <div className="h-full w-[99.2%] rounded-full bg-teal" />
                        </div>

                        <div className="flex items-center justify-between text-xs pt-1">
                          <span className="font-mono text-ink-muted">Sum of Regional Counts</span>
                          <span className="font-mono font-semibold text-amber tabular-nums">
                            260 summed (+2)
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                          <div className="h-full w-full rounded-full bg-amber" />
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-2 rounded-lg bg-canvas px-3 py-2 text-[11px] text-ink-secondary">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal" />
                        <span>Validation check documented in Power BI Desktop report.</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
