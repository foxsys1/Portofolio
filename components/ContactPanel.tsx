"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Mail, MapPin, Send } from "lucide-react";
import { IDENTITY } from "@/lib/data";
import { CraftsmanMedallion } from "@/components/CraftsmanPortrait";

export default function ContactPanel() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      data-equal-row="contact-grid"
      className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
    >
      {/* Left Column: Flex-stretched so bottom edge locks flush with Commission Brief */}
      <div className="flex h-full min-w-0 flex-col gap-5 lg:col-span-7">
        {/* Main Direct Contact Plaque */}
        <div className="plaque flex flex-1 flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-[6px] border border-[var(--border-bark)] bg-[var(--accent-laurel-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--on-laurel-soft)]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--accent-laurel)]"
                  />
                  <span>{IDENTITY.availability}</span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-[28px]">
                  Let&apos;s build something reliable.
                </h2>
              </div>

              <CraftsmanMedallion />
            </div>

            <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-[var(--ink-secondary)]">
              Whether you need a self-hosted AI agent pipeline, a leak-free ML evaluation benchmark, or an engineer to help ship a web product cleanly, my inbox in Yogyakarta is open.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-bark)] pt-5">
            <a
              href={`mailto:${IDENTITY.email}`}
              className="inline-flex items-center gap-2 rounded-[10px] bg-[var(--accent-terracotta)] px-5 py-3 text-sm font-semibold text-[var(--on-terracotta)] transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email {IDENTITY.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-[10px] border border-[var(--border-bark)] bg-[var(--surface-vellum)] px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-kraft)]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[var(--accent-laurel)]" aria-hidden="true" />
                  <span>Copied to clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Equal-Height Bottom Location & Social Cards (Unified styling & non-breaking handles) */}
        <div
          data-equal-row="contact-links"
          className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-3"
        >
          <div className="plaque flex h-full flex-col justify-between p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-bronze)]">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Location</span>
            </div>
            <div className="mt-3">
              <p className="text-sm font-bold text-[var(--ink-primary)]">
                {IDENTITY.shortLocation}
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                {IDENTITY.timezone} · Remote ready
              </p>
            </div>
          </div>

          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="plaque plaque-interactive flex h-full flex-col justify-between p-4"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--accent-terracotta)]">
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </div>
            <div className="mt-3">
              <p className="text-sm font-bold text-[var(--ink-primary)]">
                {IDENTITY.githubHandle}
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                Code &amp; ML repos
              </p>
            </div>
          </a>

          <a
            href={IDENTITY.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="plaque plaque-interactive flex h-full flex-col justify-between p-4"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--accent-laurel)]">
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </div>
            <div className="mt-3">
              <p className="text-sm font-bold text-[var(--ink-primary)]">
                {IDENTITY.linkedinHandle}
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                Experience &amp; network
              </p>
            </div>
          </a>
        </div>
      </div>

      {/* Right Column: Hairline-Separated Scope Rows + Bottom CTA (No double-cards!) */}
      <div className="flex h-full min-w-0 lg:col-span-5">
        <div className="plaque flex h-full w-full flex-col justify-between p-6 sm:p-8">
          <div>
            <span className="text-[13px] font-semibold text-[var(--accent-bronze)]">
              Commission Brief
            </span>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-[var(--ink-primary)]">
              What I can help with
            </h3>

            <ul className="mt-5 divide-y divide-[var(--border-bark)] border-y border-[var(--border-bark)] text-sm leading-relaxed text-[var(--ink-secondary)]">
              <li className="py-4">
                <span className="block font-bold text-[var(--ink-primary)]">
                  Autonomous AI &amp; Workflow Automation
                </span>
                <span className="mt-1 block">
                  n8n orchestration, self-hosted agent runners, multi-provider LLM fallback, and webhook integrations.
                </span>
              </li>
              <li className="py-4">
                <span className="block font-bold text-[var(--ink-primary)]">
                  Measured Tabular ML &amp; Data Pipelines
                </span>
                <span className="mt-1 block">
                  Chronological validation, leak-free feature engineering, and CatBoost or PyTorch baselines.
                </span>
              </li>
              <li className="py-4">
                <span className="block font-bold text-[var(--ink-primary)]">
                  Production Web Interfaces
                </span>
                <span className="mt-1 block">
                  Next.js, TypeScript, and clean design-system implementation built to hold up under audit.
                </span>
              </li>
            </ul>
          </div>

          <a
            href={`mailto:${IDENTITY.email}?subject=Collaboration%20with%20Yazid%20Ata&body=Hi%20Yazid%2C%0A%0AI%27d%20like%20to%20discuss%20...`}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--accent-laurel)] px-5 py-3 text-sm font-semibold text-[var(--on-laurel)] transition-transform hover:-translate-y-0.5"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Open Email Draft</span>
          </a>
        </div>
      </div>
    </div>
  );
}
