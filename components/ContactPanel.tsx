"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Mail, MapPin, Send } from "lucide-react";
import { IDENTITY } from "@/lib/data";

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
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Availability & Direct Channels */}
      <div className="min-w-0 space-y-5 lg:col-span-7">
        <div className="paper-card rounded-3xl p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-aegean-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--on-aegean-soft)]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[var(--accent-aegean)]"
            />
            <span>{IDENTITY.availability}</span>
          </div>

          <h2 className="mt-4 font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            Let&apos;s build something reliable.
          </h2>
          <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-[var(--ink-secondary)]">
            Whether you need an autonomous AI workflow, a leak-free ML benchmark, or an engineer to help ship a production web product, my inbox in Yogyakarta is open.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${IDENTITY.email}?subject=Project%20Inquiry%20%E2%80%94%20Yazid%20Ata`}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-5 py-3 text-sm font-semibold text-[var(--on-terracotta)] transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email {IDENTITY.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--surface-paper)] px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-paper-deep)]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[var(--accent-aegean)]" aria-hidden="true" />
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

        {/* Location & Social Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-[var(--surface-paper)] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-bronze)]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Location</span>
            </div>
            <p className="mt-2 text-sm font-bold text-[var(--ink-primary)]">
              {IDENTITY.location}
            </p>
            <p className="text-xs text-[var(--ink-secondary)]">
              {IDENTITY.timezone} · Remote ready
            </p>
          </div>

          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="paper-card paper-card-interactive block rounded-2xl p-4"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--accent-terracotta)]">
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
            <p className="mt-2 text-sm font-bold text-[var(--ink-primary)]">
              {IDENTITY.githubHandle}
            </p>
            <p className="text-xs text-[var(--ink-secondary)]">
              Code &amp; ML repos
            </p>
          </a>

          <a
            href={IDENTITY.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="paper-card paper-card-interactive block rounded-2xl p-4"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--accent-aegean)]">
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
            <p className="mt-2 text-sm font-bold text-[var(--ink-primary)]">
              {IDENTITY.linkedinHandle}
            </p>
            <p className="text-xs text-[var(--ink-secondary)]">
              Experience &amp; network
            </p>
          </a>
        </div>
      </div>

      {/* Right: Quick Commission Brief Card */}
      <div className="min-w-0 lg:col-span-5">
        <div className="rounded-3xl bg-[var(--surface-paper)] p-6 sm:p-8">
          <span className="text-[13px] font-semibold text-[var(--accent-bronze)]">
            Commission Brief
          </span>
          <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--ink-primary)]">
            What I can help with
          </h3>

          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
            <li className="rounded-2xl bg-[var(--surface-paper-high)] p-4">
              <span className="block font-bold text-[var(--ink-primary)]">
                Autonomous AI &amp; Workflow Automation
              </span>
              n8n orchestration, self-hosted agent runners, multi-provider LLM fallback, and webhook integrations.
            </li>
            <li className="rounded-2xl bg-[var(--surface-paper-high)] p-4">
              <span className="block font-bold text-[var(--ink-primary)]">
                Measured Tabular ML &amp; Data Pipelines
              </span>
              Chronological validation, leak-free feature engineering, CatBoost/PyTorch evaluation against baselines.
            </li>
            <li className="rounded-2xl bg-[var(--surface-paper-high)] p-4">
              <span className="block font-bold text-[var(--ink-primary)]">
                Production Web Interfaces
              </span>
              Next.js, TypeScript, and clean design-system implementation built to hold up under audit.
            </li>
          </ul>

          <a
            href={`mailto:${IDENTITY.email}?subject=Collaboration%20with%20Yazid%20Ata&body=Hi%20Yazid%2C%0A%0AI%27d%20like%20to%20discuss%20...`}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-aegean)] px-5 py-3 text-sm font-semibold text-[var(--on-aegean)] transition-transform hover:-translate-y-0.5"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Open Email Draft</span>
          </a>
        </div>
      </div>
    </div>
  );
}
