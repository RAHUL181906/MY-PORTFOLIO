"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar } from "lucide-react";
import { EDUCATION, CERTIFICATIONS } from "@/data/resume";

export function CredentialsSection() {
  return (
    <section id="credentials" className="border-b border-line bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Education column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-teal">
              Academic Background
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
              Education
            </h2>

            <div className="relative mt-8 space-y-6 border-l border-line pl-6">
              {EDUCATION.map((item, idx) => (
                <motion.div
                  key={item.degree}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="relative rounded-2xl border border-line bg-surface p-5 shadow-xs"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-canvas ${
                      idx === 0 ? "bg-teal" : "bg-ink-muted"
                    }`}
                  />

                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                      <div>
                        <h3 className="font-display text-base font-semibold text-ink sm:text-[17px]">
                          {item.degree}
                        </h3>
                        <p className="mt-0.5 text-sm text-ink-secondary">{item.institution}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                      <Calendar className="h-3 w-3" />
                      {item.period}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                    <span className="text-xs text-ink-secondary">{item.highlight}</span>
                    <span className="rounded-lg bg-teal/8 px-2.5 py-1 font-mono text-xs font-semibold text-teal tabular-nums">
                      {item.scoreLabel}: {item.scoreValue}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-amber">
              Continuous Learning
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
              Certifications
            </h2>

            <div className="mt-8 space-y-3.5">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.36, delay: idx * 0.05 }}
                  className="flex items-start gap-3.5 rounded-2xl border border-line bg-surface p-4 shadow-xs transition-colors hover:border-amber/35"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber/20 bg-amber/10 text-amber">
                    <Award className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold leading-snug text-ink">{cert.title}</h3>
                    <p className="mt-1 text-xs text-ink-secondary">{cert.issuer}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-surface-muted px-2 py-0.5 font-mono text-[10px] text-ink-secondary">
                        {cert.focus}
                      </span>
                      {cert.date && (
                        <span className="font-mono text-[10px] text-ink-muted">{cert.date}</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
