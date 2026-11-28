import type { Metadata } from "next";
import { Instrument_Serif, Archivo, DM_Mono } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const text = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-text",
  display: "swap",
});

const mono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portofolio-blue-rho-28.vercel.app"),
  title: "Yazid Ata, machine learning on tabular data",
  description:
    "Three tabular machine learning projects with hold-out numbers, printed as plates. Chess move prediction on a dataset I built, Ames housing, and Titanic.",
  authors: [{ name: "Yazid Ata", url: "https://github.com/foxsys1" }],
  openGraph: {
    title: "Yazid Ata, machine learning on tabular data",
    description:
      "Three tabular projects, hold-out numbers, and the figures that produced them.",
    url: "https://portofolio-blue-rho-28.vercel.app",
    siteName: "Yazid Ata",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "en_GB",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yazid Ata, machine learning on tabular data",
    description: "Three tabular projects, hold-out numbers, and the figures behind them.",
    images: ["/og.png"],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${text.variable} ${mono.variable}`}>
        {children}
      </body>
    </html>
  );
}
