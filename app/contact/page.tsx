import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import ContactPanel from "@/components/ContactPanel";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Muhammad Arifudin Yazid Ata in Yogyakarta (UTC+7) via email, GitHub, or LinkedIn.",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
        <header className="space-y-3">
          <h1 className="font-monument hero-shadow-monument flex flex-wrap items-center gap-3 text-[clamp(2.8rem,5.5vw,4.4rem)] leading-[0.88] tracking-[0.04em] text-[var(--text-primary)]">
            <span>LET&apos;S</span>
            <span className="text-[var(--accent-ochre)]">CONNECT</span>
          </h1>
          <p className="max-w-xl text-sm text-[var(--text-secondary)] sm:text-base">
            Have an interesting systems problem, a Go/Next.js role, or a benchmark worth
            talking through? Send a signal from this shelter.
          </p>
        </header>

        <hr className="rw-divider-pipe" />

        <ContactPanel />
      </div>
    </PageTransition>
  );
}
