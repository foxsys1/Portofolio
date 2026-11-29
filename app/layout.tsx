import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const cabinetGrotesk = localFont({
  src: [
    {
      path: "../public/fonts/cabinet-grotesk/cabinet-grotesk-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/cabinet-grotesk/cabinet-grotesk-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/cabinet-grotesk/cabinet-grotesk-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-cabinet",
  display: "swap",
});

const sentient = localFont({
  src: [
    {
      path: "../public/fonts/sentient/sentient-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/sentient/sentient-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/sentient/sentient-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/sentient/sentient-500-italic.woff2",
      weight: "500",
      style: "italic",
    },
  ],
  variable: "--font-sentient",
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
  themeColor: "#F4EFE6",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portofolio-blue-rho-28.vercel.app"),
  title: "Yazid Ata | AI/ML & Automation Engineer",
  description:
    "Information Engineering at UGM, Yogyakarta (UTC+7). Autonomous AI agent pipelines, disciplined tabular ML benchmarks, and production web platforms.",
  authors: [
    {
      name: "Muhammad Arifudin Yazid Ata",
      url: "https://github.com/foxsys1",
    },
  ],
  openGraph: {
    title: "Yazid Ata | AI/ML & Automation Engineer",
    description:
      "Autonomous AI agent stacks, leak-free ML benchmarks, and production web systems from Yogyakarta (UTC+7).",
    url: "https://portofolio-blue-rho-28.vercel.app",
    siteName: "Yazid Ata",
    images: [
      {
        url: "/assets/hero-desk-plate.png",
        width: 1600,
        height: 1125,
        alt: "Warm editorial desk illustration for Yazid Ata portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yazid Ata | AI/ML & Automation Engineer",
    description:
      "Autonomous AI agent stacks, leak-free ML benchmarks, and production web systems from Yogyakarta (UTC+7).",
    images: ["/assets/hero-desk-plate.png"],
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
      className={`${cabinetGrotesk.variable} ${sentient.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F4EFE6] font-sans text-[#191613] antialiased selection:bg-[#A85C33]/20 selection:text-[#191613]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
