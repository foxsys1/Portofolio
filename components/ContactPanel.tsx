"use client";

import { useState } from "react";
import { IDENTITY } from "@/lib/data";
import { useCrt } from "@/components/CrtProvider";
import PixelIcon from "@/components/PixelIcon";

export default function ContactPanel() {
  const [copied, setCopied] = useState(false);
  const { triggerSfx } = useCrt();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      triggerSfx("confirm");
      setTimeout(() => setCopied(false), 2600);
    } catch {
      triggerSfx("alert");
    }
  };

  return (
    <div
      data-equal-row="contact-panel"
      className="grid grid-cols-1 gap-5 lg:grid-cols-12"
    >
      {/* Left BBS Transmission Panel */}
      <section className="pixel-box flex h-full flex-col justify-between p-5 sm:p-6 lg:col-span-7">
        <div>
          <div className="inline-flex items-center gap-2 border-2 border-[var(--accent)] bg-[var(--surface-2)] px-3 py-1">
            <PixelIcon name="status-online" size={16} />
            <span className="font-pixel-ui text-xs text-[var(--accent)]">
              STATUS: {IDENTITY.availability}
            </span>
          </div>

          <h2 className="font-pixel-display mt-4 text-base leading-relaxed text-[var(--ink)] sm:text-lg">
            OPEN DIRECT COMMS CHANNEL
          </h2>

          <p className="mt-3 text-sm text-[var(--ink-muted)]">
            Looking for an engineer who can build self-hosted AI workflows, clean Go/TypeScript
            APIs, or rigorously verified ML pipelines? Send a direct email or open a GitHub thread.
          </p>

          <div className="pixel-box-dark mt-5 p-4 font-pixel-term text-xl">
            <p className="text-[var(--ink-muted)]">DIRECT_MAILBOX:</p>
            <p className="mt-1 break-all text-[var(--gold-bright)]">{IDENTITY.email}</p>
            {copied && (
              <p role="status" className="mt-2 text-[var(--accent)]">
                &gt; TRANSMISSION COPIED TO CLIPBOARD [OK]
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${IDENTITY.email}`}
            onClick={() => triggerSfx("confirm")}
            className="pixel-btn pixel-btn-primary text-xs"
          >
            <PixelIcon name="mail" size={16} />
            <span>SEND EMAIL</span>
          </a>

          <button
            type="button"
            onClick={() => void handleCopy()}
            className="pixel-btn text-xs"
          >
            <PixelIcon name={copied ? "check" : "copy"} size={16} />
            <span>{copied ? "COPIED!" : "COPY EMAIL"}</span>
          </button>
        </div>
      </section>

      {/* Right Node Metadata Panel */}
      <section className="pixel-box flex h-full flex-col justify-between p-5 sm:p-6 lg:col-span-5">
        <div>
          <p className="font-pixel-ui text-xs text-[var(--gold-bright)]">
            {"// NODE METADATA & RELAYS"}
          </p>

          <dl className="mt-4 space-y-3">
            <div className="pixel-box-dark flex items-center gap-3 p-3">
              <PixelIcon name="pin" size={20} />
              <div>
                <dt className="font-pixel-ui text-[12px] text-[var(--ink-muted)]">LOCATION</dt>
                <dd className="font-pixel-term text-lg text-[var(--ink)]">{IDENTITY.location}</dd>
              </div>
            </div>

            <div className="pixel-box-dark flex items-center gap-3 p-3">
              <PixelIcon name="clock" size={20} />
              <div>
                <dt className="font-pixel-ui text-[12px] text-[var(--ink-muted)]">TIMEZONE</dt>
                <dd className="font-pixel-term text-lg text-[var(--ink)]">{IDENTITY.timezone}</dd>
              </div>
            </div>

            <div className="pixel-box-dark flex items-center gap-3 p-3">
              <PixelIcon name="grad" size={20} />
              <div>
                <dt className="font-pixel-ui text-[12px] text-[var(--ink-muted)]">AFFILIATION</dt>
                <dd className="font-pixel-term text-lg text-[var(--ink)]">
                  {IDENTITY.affiliation}
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => triggerSfx("select")}
            className="pixel-btn justify-between text-xs"
          >
            <span className="flex items-center gap-2">
              <PixelIcon name="github" size={16} />
              <span>{IDENTITY.githubHandle}</span>
            </span>
            <PixelIcon name="arrow-up-right" size={16} />
          </a>

          <a
            href={IDENTITY.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => triggerSfx("select")}
            className="pixel-btn justify-between text-xs"
          >
            <span className="flex items-center gap-2">
              <PixelIcon name="linkedin" size={16} />
              <span>{IDENTITY.linkedinHandle}</span>
            </span>
            <PixelIcon name="arrow-up-right" size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}
