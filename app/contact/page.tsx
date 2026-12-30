import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import ContactPanel from "@/components/ContactPanel";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Yazid Ata in Yogyakarta (UTC+7) for AI automation workflows, Go/TypeScript backends, audited ML pipelines, or internships.",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-[1160px] px-5 pt-8 pb-10 sm:px-8 sm:pt-12">
        <header className="max-w-[66ch]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Contact · Yogyakarta (UTC+7)
          </span>
          <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
            Let&apos;s build something dependable.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
            Open to freelance automation &amp; backend builds, ML engineering projects, and paid
            internships.
          </p>
        </header>

        <div className="mt-8">
          <ContactPanel />
        </div>
      </div>
    </PageTransition>
  );
}
