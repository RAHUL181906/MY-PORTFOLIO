import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  PROFILE,
  SKILL_GROUPS,
  PROJECTS,
  EDUCATION,
  CERTIFICATIONS,
} from "@/data/resume";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata: Metadata = {
  title: "Resume — Rahul Sheelam",
  description: "Printable ATS-friendly resume for Rahul Sheelam (Entry-Level Data Analyst).",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-canvas py-8 px-4 sm:py-12 sm:px-6">
      <div className="mx-auto max-w-4xl">
        {/* Top action bar (hidden when printing) */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-surface-muted"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <PrintResumeButton />
        </div>

        {/* Printable ATS Resume Sheet */}
        <main className="rounded-2xl border border-line bg-white p-7 shadow-sm sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none">
          <header className="border-b border-ink/15 pb-5">
            <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
              {PROFILE.name}
            </h1>
            <p className="mt-1 text-sm text-ink-secondary">{PROFILE.location}</p>
            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-secondary">
              <span>Phone: {PROFILE.phone}</span>
              <span>|</span>
              <a href={PROFILE.emailHref} className="hover:text-teal">
                {PROFILE.email}
              </a>
              <span>|</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal"
              >
                {PROFILE.linkedinLabel}
              </a>
              <span>|</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal"
              >
                {PROFILE.githubLabel}
              </a>
            </div>
          </header>

          <section className="mt-5">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-teal">
              Professional Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{PROFILE.summary}</p>
          </section>

          <section className="mt-6">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-teal">
              Technical Skills
            </h2>
            <div className="mt-2.5 space-y-1.5 text-sm text-ink-secondary">
              {SKILL_GROUPS.map((group) => (
                <p key={group.id}>
                  <span className="font-semibold text-ink">{group.title}:</span>{" "}
                  {group.skills.join(", ")}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-teal">
              Projects
            </h2>
            <div className="mt-3 space-y-4">
              {PROJECTS.map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-ink">{project.title}</h3>
                    <span className="font-mono text-xs text-ink-muted">{project.tag}</span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-ink-secondary">
                    {project.highlights.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-teal">
              Education
            </h2>
            <div className="mt-2.5 space-y-2.5 text-sm">
              {EDUCATION.map((item) => (
                <div key={item.degree} className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-semibold text-ink">{item.degree}</p>
                    <p className="text-ink-secondary">{item.institution}</p>
                  </div>
                  <div className="text-right font-mono text-xs text-ink-muted">
                    <p>{item.period}</p>
                    <p className="font-semibold text-ink">
                      {item.scoreLabel}: {item.scoreValue}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-teal">
              Certifications
            </h2>
            <ul className="mt-2.5 list-disc space-y-1 pl-5 text-sm text-ink-secondary">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title}>
                  <span className="font-medium text-ink">{cert.title}</span> — {cert.issuer}
                  {cert.date ? ` (${cert.date})` : ""}
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}
