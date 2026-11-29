import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import MotionProvider from "@/components/MotionProvider";
import TopNav from "@/components/TopNav";
import Footer from "@/components/Footer";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F0E4" },
    { media: "(prefers-color-scheme: dark)", color: "#151210" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-one-peach-fhtkox8dkr.vercel.app"),
  title: {
    default: "Yazid Ata — The Forge of Hephaestus | AI & Autonomous Systems",
    template: "%s | Yazid Ata",
  },
  description:
    "Information Engineering at Universitas Gadjah Mada (UGM), Yogyakarta. Self-hosted autonomous AI agent pipelines, leak-free tabular ML benchmarks, and production engineering.",
  authors: [
    {
      name: "Muhammad Arifudin Yazid Ata",
      url: "https://github.com/foxsys1",
    },
  ],
  openGraph: {
    title: "Yazid Ata — AI/ML & Autonomous Systems Engineer",
    description:
      "Self-hosted autonomous agent pipelines, leak-free ML benchmarks, and reliable engineering built from Yogyakarta.",
    url: "https://portfolio-one-peach-fhtkox8dkr.vercel.app",
    siteName: "Yazid Ata",
    images: [
      {
        url: "/assets/dioramas/forge-backdrop.jpg",
        width: 1200,
        height: 900,
        alt: "The Forge of Hephaestus — TED-Ed cut-paper stage backdrop",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/assets/emblem.svg",
    shortcut: "/assets/emblem.svg",
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem("forge-theme");
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var isDark = stored === "dark" || (!stored && prefersDark);
    document.documentElement.classList.toggle("dark", isDark);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[var(--surface-canvas)] text-[var(--ink-primary)] antialiased">
        <ThemeProvider>
          <MotionProvider>
            <div className="flex min-h-screen flex-col">
              <TopNav />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
