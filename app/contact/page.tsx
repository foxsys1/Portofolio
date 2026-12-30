import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import ContactPanel from "@/components/ContactPanel";

export const metadata: Metadata = {
  title: "Contact & Comms",
  description:
    "Direct email, GitHub, and LinkedIn channels for Muhammad Arifudin Yazid Ata in Yogyakarta (UTC+7).",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
        <header className="pixel-box p-5 sm:p-6">
          <p className="font-pixel-ui text-xs text-[var(--accent)]">
            {"// COMMS :: YOGYAKARTA UTC+7"}
          </p>
          <h1 className="font-pixel-display mt-3 text-[clamp(1.1rem,2.2vw,1.65rem)] leading-[1.6] text-[var(--ink)]">
            BBS COMMS TERMINAL
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[var(--ink-muted)]">
            Reach out directly for freelance backend/AI systems builds, paid engineering
            internships, or technical collaborations.
          </p>
        </header>

        <ContactPanel />
      </div>
    </PageTransition>
  );
}
