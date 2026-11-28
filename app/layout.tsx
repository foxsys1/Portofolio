import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const title = "Yazid Ata, machine learning on tabular data";
const description =
  "Information Engineering student at Universitas Gadjah Mada. Three tabular machine learning projects with published hold-out numbers, plus the notes on what those numbers changed.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portofolio-blue-rho-28.vercel.app"),
  title,
  description,
  authors: [{ name: "Muhammad Arifudin Yazid Ata" }],
  openGraph: {
    title,
    description,
    siteName: "Yazid Ata",
    locale: "en_US",
    type: "profile",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Yazid Ata, machine learning on tabular data" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: import("next").Viewport = {
  themeColor: "#fdfdfd",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontClasses = `${inter.variable} ${mono.variable}`;

  return (
    <html lang="en" className={fontClasses}>
      <body>{children}</body>
    </html>
  );
}
