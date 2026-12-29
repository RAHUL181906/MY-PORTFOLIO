"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  FileSpreadsheet,
  Database,
  Eye,
  Code2,
  Users,
} from "lucide-react";
import { SKILL_GROUPS } from "@/data/resume";

const GROUP_ICONS: Record<string, typeof BarChart3> = {
  "data-analytics": BarChart3,
  tools: FileSpreadsheet,
  "programming-db": Database,
  "computer-vision": Eye,
  "web-tech": Code2,
  "soft-skills": Users,
};

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-line bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-teal">
            Technical Toolkit
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Skills & Core Competencies
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Focused on business intelligence, structured SQL querying, Python analytics, and
            applied computer vision pipelines.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] ?? BarChart3;
            const iconBg =
              group.accent === "teal"
                ? "bg-teal/10 text-teal border-teal/20"
                : group.accent === "amber"
                  ? "bg-amber/10 text-amber border-amber/20"
                  : "bg-obsidian/8 text-obsidian border-line";

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex flex-col rounded-2xl border border-line bg-canvas/55 p-5 transition-colors hover:border-teal/30 hover:bg-surface sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${iconBg}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-ink">{group.title}</h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ink-secondary">
                  {group.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 pt-1">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink shadow-[0_1px_0_rgba(17,19,21,0.03)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
