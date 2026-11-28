import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090B",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portofolio-blue-rho-28.vercel.app"),
  title: "Yazid Ata — Full-Stack & AI Automation Engineer",
  description:
    "Information Engineering @ UGM. Production Next.js interfaces, autonomous AI agent pipelines, and data-backed ML systems built from Yogyakarta (UTC+7).",
  authors: [{ name: "Muhammad Arifudin Yazid Ata", url: "https://github.com/foxsys1" }],
  openGraph: {
    title: "Yazid Ata — Full-Stack & AI Automation Engineer",
    description:
      "Production Next.js interfaces, multi-agent automation pipelines, and data-backed ML systems.",
    url: "https://portofolio-blue-rho-28.vercel.app",
    siteName: "Yazid Ata",
    images: [
      {
        url: "/assets/hero-systems.png",
        width: 1024,
        height: 1024,
        alt: "Yazid Ata — Obsidian Kinetic Systems",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yazid Ata — Full-Stack & AI Automation Engineer",
    description:
      "Production Next.js interfaces, multi-agent automation pipelines, and data-backed ML systems.",
    images: ["/assets/hero-systems.png"],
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
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#09090B] text-[#FAFAFA] font-sans antialiased selection:bg-[#F59E0B]/25 selection:text-[#FAFAFA]">
        {children}
      </body>
    </html>
  );
}
