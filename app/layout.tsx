import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import CrtProvider from "@/components/CrtProvider";
import CrtOverlay from "@/components/CrtOverlay";
import TerminalPalette from "@/components/TerminalPalette";
import MotionProvider from "@/components/MotionProvider";
import TopNav from "@/components/TopNav";
import Footer from "@/components/Footer";
import "./globals.css";

const pressStart2p = localFont({
  src: [
    {
      path: "../public/fonts/press-start-2p/press-start-2p-400-normal-latin.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-pixel-display",
  display: "swap",
});

const silkscreen = localFont({
  src: [
    {
      path: "../public/fonts/silkscreen/silkscreen-400-normal-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/silkscreen/silkscreen-700-normal-latin.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-pixel-ui",
  display: "swap",
});

const vt323 = localFont({
  src: [
    {
      path: "../public/fonts/vt323/vt323-400-normal-latin.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-pixel-term",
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
  themeColor: "#0b071b",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portofolio-blue-rho-28.vercel.app"),
  title: {
    default: "Yazid Ata: AI Systems, Homelab Infra & Measured ML",
    template: "%s | Yazid Ata",
  },
  description:
    "Information Engineering at UGM, Yogyakarta. Building self-hosted autonomous AI infrastructure, zero-cost multi-provider LLM routers, Go/TypeScript APIs, and leak-free ML benchmarks.",
  icons: {
    icon: [
      { url: "/pixel/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/pixel/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
  },
  authors: [{ name: "Muhammad Arifudin Yazid Ata", url: "https://github.com/foxsys1" }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-crt-theme="phosphor"
      data-crt-scanlines="on"
      suppressHydrationWarning
      className={`${pressStart2p.variable} ${silkscreen.variable} ${vt323.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)] antialiased">
        <CrtProvider>
          <MotionProvider>
            <TopNav />
            <main className="flex-1">{children}</main>
            <Footer />
            <TerminalPalette />
            <CrtOverlay />
          </MotionProvider>
        </CrtProvider>
      </body>
    </html>
  );
}
