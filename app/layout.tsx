import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import ThemeProvider from "@/components/ThemeProvider";
import MotionProvider from "@/components/MotionProvider";
import TopNav from "@/components/TopNav";
import Footer from "@/components/Footer";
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F1E6D2" },
    { media: "(prefers-color-scheme: dark)", color: "#1C1510" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-one-peach-fhtkox8dkr.vercel.app"),
  title: {
    default: "Yazid Ata | The Forge of Hephaestus: AI & Autonomous Systems",
    template: "%s | Yazid Ata",
  },
  description:
    "Information Engineering at Universitas Gadjah Mada (UGM), Yogyakarta. Self-hosted autonomous AI agent pipelines, leak-free tabular ML benchmarks, and reliable software engineering.",
  authors: [
    {
      name: "Muhammad Arifudin Yazid Ata",
      url: "https://github.com/foxsys1",
    },
  ],
  openGraph: {
    title: "Yazid Ata | AI/ML & Autonomous Systems Engineer",
    description:
      "Self-hosted autonomous agent pipelines, leak-free ML benchmarks, and reliable engineering built from Yogyakarta.",
    url: "https://portfolio-one-peach-fhtkox8dkr.vercel.app",
    siteName: "Yazid Ata",
    images: [
      {
        url: "/assets/dioramas/forge-backdrop-v2.webp",
        width: 960,
        height: 720,
        alt: "The Forge of Hephaestus: TED-Ed Ancient Greece cut-paper stage",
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
    var isDark = stored === "dark";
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
      className={`${zodiak.variable} ${satoshi.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[var(--surface-canvas)] text-[var(--ink-primary)] antialiased">
        <div aria-hidden="true" className="papyrus-grain" />
        <ThemeProvider>
          <MotionProvider>
            <div className="relative z-10 flex min-h-screen flex-col">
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
