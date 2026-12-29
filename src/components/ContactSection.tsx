"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  ArrowUpRight,
} from "lucide-react";
import { PROFILE } from "@/data/resume";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const copyValue = async (field: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Data Analyst Opportunity — Inquiry from ${senderName || "Recruiter"}`
    );
    const body = encodeURIComponent(
      `Hi Rahul,\n\n${message}\n\nBest regards,\n${senderName}${
        senderEmail ? `\n${senderEmail}` : ""
      }`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4000);
  };

  return (
    <section id="contact" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left contact details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-teal">
              Get In Touch
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Let&apos;s connect about analyst roles.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Available for full-time entry-level Data Analyst, BI Reporting, and SQL/Excel
              analytics opportunities starting 2026.
            </p>

            <div className="mt-7 space-y-3">
              {/* Email card */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-canvas/70 px-4 py-3">
                <a
                  href={PROFILE.emailHref}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-ink hover:text-teal"
                >
                  <Mail className="h-4 w-4 shrink-0 text-teal" />
                  <span className="truncate font-mono text-xs sm:text-[13px]">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("email", PROFILE.email)}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink-secondary hover:text-ink"
                  aria-label="Copy email address"
                >
                  {copiedField === "email" ? (
                    <Check className="h-3.5 w-3.5 text-teal" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Phone card */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-canvas/70 px-4 py-3">
                <a
                  href={PROFILE.phoneHref}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-ink hover:text-teal"
                >
                  <Phone className="h-4 w-4 shrink-0 text-teal" />
                  <span className="font-mono text-xs sm:text-[13px] tabular-nums">
                    +91 {PROFILE.phone}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("phone", PROFILE.phone)}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink-secondary hover:text-ink"
                  aria-label="Copy phone number"
                >
                  {copiedField === "phone" ? (
                    <Check className="h-3.5 w-3.5 text-teal" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Location card */}
              <div className="flex items-center gap-3 rounded-xl border border-line bg-canvas/70 px-4 py-3 text-xs text-ink-secondary sm:text-[13px]">
                <MapPin className="h-4 w-4 shrink-0 text-amber" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-canvas px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-teal/40 hover:text-teal"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn Profile
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-canvas px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-teal/40 hover:text-teal"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub Profile
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right message composer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-line bg-canvas/65 p-6 shadow-xs sm:p-8"
            >
              <h3 className="font-display text-lg font-semibold text-ink">Send a Quick Note</h3>
              <p className="mt-1 text-xs text-ink-muted">
                Opens your default email client pre-filled with your message to{" "}
                <span className="font-mono text-ink-secondary">{PROFILE.email}</span>.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium text-ink-secondary">Your Name</span>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g., Priya Nair"
                    className="mt-1.5 w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-teal focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-ink-secondary">Your Email</span>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-teal focus:outline-none"
                  />
                </label>
              </div>

              <label className="mt-4 block">
                <span className="text-xs font-medium text-ink-secondary">Message</span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, team, or analytics project..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-teal focus:outline-none"
                />
              </label>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-obsidian px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-teal"
                >
                  <Send className="h-4 w-4" />
                  Compose Email
                </button>
                {sentNotice && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal">
                    <Check className="h-3.5 w-3.5" />
                    Email draft opened in your mail app.
                  </span>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
