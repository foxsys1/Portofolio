import type { Metadata } from "next";
import ContactPanel from "@/components/ContactPanel";

export const metadata: Metadata = {
  title: "Contact & Comms",
  description:
    "Direct email, GitHub, and LinkedIn channels for Muhammad Arifudin Yazid Ata.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <header>
        <p className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">{`// Channel 00 :: Direct Contact`}</p>
        <h1 className="mt-3 font-zodiak text-[clamp(1.1rem,2vw,1.5rem)] leading-tight text-ink">
          Get in Touch
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted">
          Open to backend internships, freelance engineering work, and bounty
          collaborations. I read every message, usually reply within 48 hours.
        </p>
      </header>

      <ContactPanel />
    </main>
  );
}
