import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import TopNav from "@/components/TopNav";
import Footer from "@/components/Footer";
import "./globals.css";

const zodiakDisplay = localFont({
  src: [
    {
      path: "../public/fonts/zodiak/zodiak-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/zodiak/zodiak-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-zodiak",
  display: "swap",
});

const satoshiUi = localFont({
  src: [
    {
      path: "../public/fonts/satoshi/satoshi-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/satoshi/satoshi-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/satoshi/satoshi-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    {
      path: "../public/fonts/jetbrains-mono/jetbrains-mono-400-normal-latin.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-body-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f4efe2",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://foxsys.site"),
  title: {
    default: "Yazid Ata: AI Systems, Homelab Infra & Measured ML",
    template: "%s · Yazid Ata",
  },
  description:
    "Information Engineering at UGM, Yogyakarta. Building self-hosted autonomous AI infrastructure, zero-cost multi-provider LLM routers, Go/TypeScript APIs, and leak-free ML benchmarks.",
  icons: {
    icon: [{ url: "/assets/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/assets/apple-touch-icon.png" }],
  },
  openGraph: {
    images: [{ url: "/assets/og-image.webp", width: 1200, height: 630, alt: "Yazid Ata · AI Systems & Backend Engineer" }],
  },
  authors: [{ name: "Muhammad Arifudin Yazid Ata", url: "https://github.com/foxsys1" }],
  keywords: ["AI systems", "homelab", "Go", "TypeScript", "machine learning", "UGM", "Yogyakarta"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${zodiakDisplay.variable} ${satoshiUi.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-papyrus-day text-ink-antique antialiased selection:bg-terracotta-8 selection:text-papyrus-day">
        <TopNav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
