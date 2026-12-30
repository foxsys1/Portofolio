import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import ThemeProvider from "@/components/ThemeProvider";
import MotionProvider from "@/components/MotionProvider";
import TopNav from "@/components/TopNav";
import Footer from "@/components/Footer";
import "./globals.css";

const cabinet = localFont({
  src: [
    { path: "../public/fonts/cabinet-grotesk/cabinet-grotesk-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/cabinet-grotesk/cabinet-grotesk-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/cabinet-grotesk/cabinet-grotesk-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cabinet",
  display: "swap",
});

const satoshi = localFont({
  src: [
    { path: "../public/fonts/satoshi/satoshi-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/satoshi/satoshi-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/satoshi/satoshi-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    { path: "../public/fonts/jetbrains-mono/jetbrains-mono-400-normal-latin.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#11100E" },
    { media: "(prefers-color-scheme: light)", color: "#F6F2E9" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portofolio-blue-rho-28.vercel.app"),
  title: {
    default: "Yazid Ata — AI Systems, Homelab Infra & Measured ML",
    template: "%s · Yazid Ata",
  },
  description:
    "Information Engineering at UGM, Yogyakarta. Building self-hosted autonomous AI infrastructure, zero-cost multi-provider LLM routers, Go/TypeScript APIs, and leak-free ML benchmarks.",
  icons: {
    icon: "/pixel/favicon-pixel.png",
  },
  authors: [{ name: "Muhammad Arifudin Yazid Ata", url: "https://github.com/foxsys1" }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cabinet.variable} ${satoshi.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)] antialiased">
        <ThemeProvider>
          <MotionProvider>
            <TopNav />
            <main className="flex-1">{children}</main>
            <Footer />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
