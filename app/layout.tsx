import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const zodiak = localFont({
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

const satoshi = localFont({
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
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F6EFE4",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portofolio-blue-rho-28.vercel.app"),
  title: "Yazid Ata | AI/ML & Autonomous Systems Engineer",
  description:
    "Information Engineering at Universitas Gadjah Mada (UGM), Yogyakarta (UTC+7). Autonomous AI agent pipelines, leak-free tabular ML benchmarks, and production systems.",
  authors: [
    {
      name: "Muhammad Arifudin Yazid Ata",
      url: "https://github.com/foxsys1",
    },
  ],
  openGraph: {
    title: "Yazid Ata | AI/ML & Autonomous Systems Engineer",
    description:
      "Self-hosted autonomous agent stacks, chronological ML benchmarks, and measured engineering systems from Yogyakarta (UTC+7).",
    url: "https://portofolio-blue-rho-28.vercel.app",
    siteName: "Yazid Ata",
    images: [
      {
        url: "/assets/hero-temple-talos.png",
        width: 1024,
        height: 1024,
        alt: "Cut-paper Greek temple illustration showing the bronze automaton Talos orchestrating signal lines inside the workshop of Hephaestus",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yazid Ata | AI/ML & Autonomous Systems Engineer",
    description:
      "Self-hosted autonomous agent stacks, chronological ML benchmarks, and measured engineering systems from Yogyakarta (UTC+7).",
    images: ["/assets/hero-temple-talos.png"],
  },
  icons: {
    icon: "/assets/emblem.svg",
    shortcut: "/assets/emblem.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${zodiak.variable} ${satoshi.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F6EFE4] font-sans text-[#191412] antialiased selection:bg-[#BD383F]/20 selection:text-[#191412]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
