import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import ContactPanel from "@/components/ContactPanel";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Yazid Ata in Yogyakarta (UTC+7) for AI/ML engineering, autonomous automation stacks, freelance projects, or paid internships.",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-[1120px] px-5 pt-8 pb-8 sm:px-8 sm:pt-11">
        <header className="max-w-[66ch]">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[var(--accent-terracotta)]">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rotate-45 bg-[var(--accent-bronze)]"
            />
            <span>Epilogue · Commission the Forge</span>
          </div>
          <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,2.85rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--ink-primary)]">
            Start a conversation.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]">
            Available for freelance automation builds, tabular ML engineering, and paid internships.
          </p>
        </header>

        <div className="mt-8">
          <ContactPanel />
        </div>
      </div>
    </PageTransition>
  );
}
