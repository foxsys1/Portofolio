"use client";

import { useState } from "react";
import { IDENTITY } from "@/lib/data";

export default function ContactPanel() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (value: string, key: string) => {
    await navigator.clipboard.writeText(value);
    setCopied(key);
    setTimeout(() => setCopied(null), 1400);
  };

  return (
    <section className="border border-border-terrace bg-kraft-mat p-6 sm:p-8 rounded-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">{`// Direct Line`}</p>
          <h2 className="font-zodiak text-lg leading-tight text-ink">Let’s Build Something</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Ping me on email or GitHub. Fastest path to a reply.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 sm:flex-nowrap">
          <a
            href={`mailto:${IDENTITY.email}`}
            className="flex items-center gap-2 border border-terracotta bg-terracotta-light px-4 py-2 font-satoshi text-sm text-ink rounded-sm hover:border-bronze transition-colors"
          >
            Email {IDENTITY.shortName}
          </a>
          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-border-terrace bg-papyrus-light px-4 py-2 font-satoshi text-sm text-ink rounded-sm hover:border-terracotta transition-colors"
          >
            GitHub Profile
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {[IDENTITY.email, IDENTITY.githubUrl, IDENTITY.linkedinUrl].map((item) => (
          <div
            key={item}
            className="border border-border-terrace bg-papyrus-light p-4 rounded-sm flex flex-col h-full justify-between"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">
                {item.includes("@")
                  ? "Email"
                  : item.includes("github")
                  ? "GitHub"
                  : "LinkedIn"}
              </span>
              <button
                onClick={() => handleCopy(item, item)}
                className="flex items-center gap-1 text-terracotta font-satoshi text-xs hover:underline"
              >
                Copy <span>&#x2192;</span>
              </button>
            </div>
            <p className="mt-3 text-sm font-mono text-ink break-all">{item}</p>
            {copied === item && (
              <span className="mt-2 font-satoshi text-xs text-terracotta">Copied</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
