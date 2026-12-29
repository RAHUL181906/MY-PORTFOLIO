import Link from "next/link";
import { PROFILE } from "@/data/resume";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function Footer() {
  return (
    <footer className="border-t border-line bg-obsidian text-zinc-400 no-print">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-white">{PROFILE.name}</p>
          <p className="mt-1 text-xs text-zinc-500">
            Data Analyst · Power BI · Excel · MySQL · Python · {PROFILE.shortLocation}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs">
          <Link href="/resume" className="transition-colors hover:text-white">
            Resume
          </Link>
          <a href="#analytics-lab" className="transition-colors hover:text-white">
            Analytics Lab
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-teal-bright"
            aria-label="LinkedIn"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-teal-bright"
            aria-label="GitHub"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
      <div className="border-t border-line-dark">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4 text-[11px] text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© 2026 {PROFILE.name}. All rights reserved.</span>
          <span className="font-mono">
            Built with Next.js 16 · React 19 · Tailwind CSS 4 · Vercel
          </span>
        </div>
      </div>
    </footer>
  );
}
