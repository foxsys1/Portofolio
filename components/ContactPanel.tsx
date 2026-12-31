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
    const cleanName = name.replace(/[\r\n\t]+/g, " ").trim() || "Visitor";
    const cleanEmail =
      senderEmail.replace(/[\r\n\t]+/g, " ").trim() || "(no reply address)";
    const cleanMsg =
      message.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, "").trim() ||
      "Hey Yazid, reaching out from your portfolio.";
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
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* Left Column: Stacked Concrete Contact Cards */}
      <div className="flex flex-col gap-4 lg:col-span-5">
        {/* Email Card */}
        <div className="rw-panel-concrete flex items-center justify-between gap-3 p-4">
          <div className="flex min-w-0 items-center gap-4">
            <div className="rw-panel-recessed flex h-12 w-12 shrink-0 items-center justify-center text-[var(--accent-ochre)]">
              <PixelIcon name="mail" size={22} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold tracking-wider text-[var(--text-secondary)] uppercase">
                EMAIL
              </p>
              <a
                href={`mailto:${IDENTITY.email}`}
                className="block truncate text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent-ochre)] hover:underline"
              >
                {IDENTITY.email}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void handleCopyEmail()}
            aria-label="Copy email address"
            className={`rw-btn h-10 w-10 shrink-0 ${
              copiedEmail ? "rw-btn-moss" : "rw-btn-stone"
            }`}
          >
            <PixelIcon name={copiedEmail ? "check" : "copy"} size={16} />
          </button>
        </div>

        {/* GitHub Card */}
        <a
          href={IDENTITY.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sfx("click")}
          className="rw-panel-concrete flex items-center gap-4 p-4 transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
        >
          <div className="rw-panel-recessed flex h-12 w-12 shrink-0 items-center justify-center text-[var(--text-primary)]">
            <PixelIcon name="github" size={22} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-wider text-[var(--text-secondary)] uppercase">
              GITHUB
            </p>
            <p className="truncate text-sm font-bold text-[var(--text-primary)]">
              {IDENTITY.githubHandle}
            </p>
          </div>
        </a>

        {/* Location Card */}
        <div className="rw-panel-concrete flex items-center gap-4 p-4">
          <div className="rw-panel-recessed flex h-12 w-12 shrink-0 items-center justify-center text-[var(--accent-moss)]">
            <PixelIcon name="map-pin" size={22} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-wider text-[var(--text-secondary)] uppercase">
              LOCATION
            </p>
            <p className="text-sm font-bold text-[var(--text-primary)]">
              {IDENTITY.location} ({IDENTITY.timezone})
            </p>
          </div>
        </div>

        {/* Availability Card */}
        <div className="rw-panel-concrete flex items-center gap-4 p-4">
          <div className="rw-panel-recessed flex h-12 w-12 shrink-0 items-center justify-center text-[var(--accent-rain)]">
            <PixelIcon name="clock" size={22} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-wider text-[var(--text-secondary)] uppercase">
              AVAILABILITY
            </p>
            <p className="text-sm font-bold text-[var(--text-primary)]">
              {IDENTITY.availability}
            </p>
          </div>
        </div>

        {/* Uniform Stone Social Buttons */}
        <div className="mt-auto grid grid-cols-3 gap-3 pt-1">
          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sfx("click")}
            className="rw-btn rw-btn-stone h-16 w-full flex-col gap-1 text-[11px]"
          >
            <PixelIcon name="code" size={18} />
            <span>GITHUB</span>
          </a>
          <a
            href={IDENTITY.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sfx("click")}
            className="rw-btn rw-btn-stone h-16 w-full flex-col gap-1 text-[11px]"
          >
            <PixelIcon name="linkedin" size={18} />
            <span>LINKEDIN</span>
          </a>
          <a
            href={`mailto:${IDENTITY.email}`}
            onClick={() => sfx("click")}
            className="rw-btn rw-btn-stone h-16 w-full flex-col gap-1 text-[11px]"
          >
            <PixelIcon name="mail" size={18} />
            <span>EMAIL</span>
          </a>
        </div>
      </div>

      {/* Right Column: Concrete SEND PAYLOAD Form */}
      <form
        onSubmit={(e) => void handleSubmit(e)}
        className="rw-panel-concrete flex flex-col justify-between overflow-hidden lg:col-span-7"
      >
        <div className="rw-header-strip flex flex-wrap items-center justify-between gap-2 px-5 py-2.5">
          <h2 className="font-rpg text-sm font-bold tracking-wider uppercase">
            SEND PAYLOAD
          </h2>
          <span className="rw-slot px-2 py-0.5 text-[10px] font-bold text-[var(--accent-ochre)] uppercase">
            SIGNAL TOWER {"//"} SH-05
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between space-y-4 p-5 sm:p-7">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="payload-name"
                className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase"
              >
                NAME
              </label>
              <input
                id="payload-name"
                type="text"
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full border-2 border-[var(--border-muted)] bg-[var(--bg-recessed)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            <div>
              <label
                htmlFor="payload-email"
                className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase"
              >
                EMAIL
              </label>
              <input
                id="payload-email"
                type="email"
                maxLength={120}
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border-2 border-[var(--border-muted)] bg-[var(--bg-recessed)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            <div>
              <label
                htmlFor="payload-message"
                className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase"
              >
                MESSAGE
              </label>
              <textarea
                id="payload-message"
                rows={5}
                maxLength={1500}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="w-full resize-y border-2 border-[var(--border-muted)] bg-[var(--bg-recessed)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="submit"
              className="rw-btn rw-btn-moss px-5 py-2.5 text-xs"
            >
              <PixelIcon name="send" size={15} />
              <span>SEND PAYLOAD</span>
            </button>

            {toast && (
              <p
                role="status"
                className="rw-slot px-3 py-1.5 text-xs font-bold text-[var(--accent-moss)]"
              >
                {toast}
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
