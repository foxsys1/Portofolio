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
          <h1 className="font-display flex flex-wrap items-center gap-3 text-lg leading-relaxed text-[var(--ink)] sm:text-2xl">
            <span>LET&apos;S</span>{" "}
            <span className="inline-block -rotate-2 border-[3px] border-[#09101A] bg-[#3EB489] px-3 py-1 text-[#09101A] shadow-[4px_4px_0_var(--shadow-hard)]">
              CONNECT
            </span>
          </h1>
          <p className="max-w-xl text-sm text-[var(--ink-muted)] sm:text-base">
            Have an interesting systems problem, a Go/Next.js role, or a benchmark worth
            talking through? Send a signal from this shelter.
          </p>
        </header>

        <hr className="rpg-divider-chain" />

        <ContactPanel />
      </div>
    </PageTransition>
  );
}
