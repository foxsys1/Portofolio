"use client";

import { useState, type FormEvent } from "react";
import { IDENTITY } from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";

export default function ContactPanel() {
  const { sfx } = useTheme();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopiedEmail(true);
      sfx("confirm");
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      sfx("alert");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim() || "Visitor";
    const cleanEmail = senderEmail.trim() || "(no reply address)";
    const cleanMsg =
      message.trim() || "Hey Yazid, reaching out from your portfolio.";
    const payloadText = `From: ${cleanName} <${cleanEmail}>\n\n${cleanMsg}`;

    try {
      await navigator.clipboard.writeText(payloadText);
      setToast("Payload copied to clipboard & mail client opened.");
    } catch {
      setToast("Opening mail client with your prefilled payload.");
    }

    sfx("confirm");
    const subject = encodeURIComponent(`Portfolio Signal from ${cleanName}`);
    const body = encodeURIComponent(payloadText);
    window.location.href = `mailto:${IDENTITY.email}?subject=${subject}&body=${body}`;
    window.setTimeout(() => setToast(null), 4500);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Column: Stacked Contact Cards + Square RPG Buttons */}
      <div className="flex flex-col gap-5 lg:col-span-5">
        {/* Email Card */}
        <div className="rpg-frame-shelter flex items-center justify-between gap-3 p-4">
          <div className="flex min-w-0 items-center gap-4">
            <div className="rpg-box flex h-12 w-12 shrink-0 items-center justify-center border-[#09101A] bg-[#E6B83A] text-[#16120B]">
              <PixelIcon name="mail" size={22} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                EMAIL
              </p>
              <a
                href={`mailto:${IDENTITY.email}`}
                className="block truncate text-sm font-bold text-[var(--ink)] hover:text-[var(--accent-cyan)] hover:underline"
              >
                {IDENTITY.email}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void handleCopyEmail()}
            aria-label="Copy email address"
            className={`rpg-btn h-10 w-10 shrink-0 ${
              copiedEmail ? "rpg-btn-emerald" : "rpg-btn-gold"
            }`}
          >
            <PixelIcon name={copiedEmail ? "check" : "copy"} size={16} />
          </button>
        </div>

        {/* GitHub Card */}
        <a
          href={IDENTITY.githubUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => sfx("click")}
          className="rpg-frame-shelter flex items-center gap-4 p-4 transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
        >
          <div className="rpg-box flex h-12 w-12 shrink-0 items-center justify-center border-[#09101A] bg-[#C86DF2] text-[#120B19]">
            <PixelIcon name="github" size={22} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
              GITHUB
            </p>
            <p className="truncate text-sm font-bold text-[var(--ink)]">
              {IDENTITY.githubHandle}
            </p>
          </div>
        </a>

        {/* Location Card */}
        <div className="rpg-frame-shelter flex items-center gap-4 p-4">
          <div className="rpg-box flex h-12 w-12 shrink-0 items-center justify-center border-[#09101A] bg-[#3EB489] text-[#09101A]">
            <PixelIcon name="map-pin" size={22} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
              LOCATION
            </p>
            <p className="text-sm font-bold text-[var(--ink)]">
              {IDENTITY.location} ({IDENTITY.timezone})
            </p>
          </div>
        </div>

        {/* Square RPG Social Buttons */}
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => sfx("click")}
            className="rpg-btn rpg-btn-surface h-20 w-24 flex-col gap-1.5 text-[11px]"
          >
            <PixelIcon name="code" size={18} />
            <span>GITHUB</span>
          </a>
          <a
            href={IDENTITY.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => sfx("click")}
            className="rpg-btn rpg-btn-surface h-20 w-24 flex-col gap-1.5 text-[11px]"
          >
            <PixelIcon name="linkedin" size={18} />
            <span>LINKEDIN</span>
          </a>
          <a
            href={`mailto:${IDENTITY.email}`}
            onClick={() => sfx("click")}
            className="rpg-btn rpg-btn-surface h-20 w-24 flex-col gap-1.5 text-[11px]"
          >
            <PixelIcon name="mail" size={18} />
            <span>EMAIL</span>
          </a>
        </div>
      </div>

      {/* Right Column: Karma-Gold Framed SEND PAYLOAD Form */}
      <form
        onSubmit={(e) => void handleSubmit(e)}
        className="rpg-frame-karma flex flex-col justify-between p-5 sm:p-7 lg:col-span-7"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-sm leading-relaxed text-[var(--ink)] sm:text-base">
              SEND PAYLOAD
            </h2>
            <span className="rpg-chip bg-[#0F1820] px-2 py-0.5 text-[10px] font-bold text-[#34D5FF] uppercase">
              SIGNAL TOWER // SH-05
            </span>
          </div>

          <div>
            <label
              htmlFor="payload-name"
              className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--ink)] uppercase"
            >
              NAME
            </label>
            <input
              id="payload-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full border-[3px] border-[var(--border-stone)] bg-[var(--surface-inset)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
            />
          </div>

          <div>
            <label
              htmlFor="payload-email"
              className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--ink)] uppercase"
            >
              EMAIL
            </label>
            <input
              id="payload-email"
              type="email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border-[3px] border-[var(--border-stone)] bg-[var(--surface-inset)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
            />
          </div>

          <div>
            <label
              htmlFor="payload-message"
              className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--ink)] uppercase"
            >
              MESSAGE
            </label>
            <textarea
              id="payload-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              className="w-full resize-y border-[3px] border-[var(--border-stone)] bg-[var(--surface-inset)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="submit"
            className="rpg-btn rpg-btn-crimson px-5 py-3 text-xs"
          >
            <PixelIcon name="send" size={15} />
            <span>SEND PAYLOAD</span>
          </button>

          {toast && (
            <p
              role="status"
              className="rpg-chip border-[#09101A] bg-[#3EB489] px-3 py-1.5 text-xs font-bold text-[#09101A]"
            >
              {toast}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
