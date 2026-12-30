"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Clock } from "lucide-react";
import { IDENTITY } from "@/lib/data";

export default function ContactPanel() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="studio-card p-6 sm:p-8 lg:col-span-7">
        <span className="inline-flex items-center gap-2 rounded-md bg-[var(--sage-soft)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--sage)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--sage)]" />
          {IDENTITY.availability}
        </span>
        <h2 className="mt-4 font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
          Need reliable AI automation, backend APIs, or audited ML?
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          Best fit: self-hosted n8n / AI agent workflows with retries and Postgres state, Go or
          TypeScript REST backends, and tabular ML pipelines with honest baselines.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${IDENTITY.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" />
            <span>Email {IDENTITY.email}</span>
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[var(--sage)]" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Copied!" : "Copy email"}</span>
          </button>
        </div>
      </div>

      <div className="studio-card flex flex-col justify-between p-6 lg:col-span-5">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]">Location</div>
              <div className="text-sm font-medium text-[var(--ink)]">{IDENTITY.location}</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]">Timezone</div>
              <div className="text-sm font-medium text-[var(--ink)]">{IDENTITY.timezone}</div>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-2.5 border-t border-[var(--border)] pt-5">
          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
          >
            <span>GitHub · {IDENTITY.githubHandle}</span>
            <ArrowUpRight className="h-4 w-4 text-[var(--ink-subtle)]" />
          </a>
          <a
            href={IDENTITY.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
          >
            <span>LinkedIn · {IDENTITY.linkedinHandle}</span>
            <ArrowUpRight className="h-4 w-4 text-[var(--ink-subtle)]" />
          </a>
        </div>
      </div>
    </div>
  );
}
