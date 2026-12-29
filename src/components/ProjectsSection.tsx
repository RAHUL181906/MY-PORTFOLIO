"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X, Layers } from "lucide-react";
import { PROJECTS, type ProjectCategory, type ResumeProject } from "@/data/resume";
import { ProjectVisual } from "./ProjectVisuals";

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "analytics", label: "Analytics & BI" },
  { id: "vision", label: "Computer Vision" },
  { id: "web", label: "Web Apps" },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [selected, setSelected] = useState<ResumeProject | null>(null);

  const visibleProjects = PROJECTS.filter((p) => filter === "all" || p.category === filter);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section id="projects" className="border-b border-line bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-teal">
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Projects & Case Studies
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              Spanning interactive Power BI reporting, aerial deep learning with YOLOv10, OpenCV
              geometric morphing, and real-time expense tracking.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap gap-1 rounded-xl border border-line bg-surface p-1 self-start md:self-auto"
            role="tablist"
            aria-label="Filter projects"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active ? "text-white" : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-obsidian"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/35 hover:shadow-[0_18px_40px_-24px_rgba(17,19,21,0.22)] sm:p-6"
              >
                <ProjectVisual type={project.visualType} />

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/20 bg-teal/6 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-teal">
                    <Layers className="h-3 w-3" />
                    {project.tag}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted">{project.yearLabel}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-ink">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-ink-muted">{project.subtitle}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                  {project.summary}
                </p>

                {/* Key metric pills */}
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-4">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">
                        {m.label}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-ink">{m.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.slice(0, 3).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-surface-muted px-2 py-1 font-mono text-[10px] text-ink-secondary"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal transition-colors hover:text-ink"
                  >
                    Read Details
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Case-study detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-teal">
                    {selected.tag} · {selected.yearLabel}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-ink"
                  >
                    {selected.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">{selected.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas text-ink-secondary hover:bg-surface-muted hover:text-ink"
                  aria-label="Close project details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5">
                <ProjectVisual type={selected.visualType} />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-ink-secondary">{selected.summary}</p>

              <div className="mt-6">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Key Contributions & Outcomes
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.highlights.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Technologies & Methods
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selected.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
