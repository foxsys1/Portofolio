import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Muhammad Arifudin Yazid Ata — Frontend Engineer",
  description:
    "Frontend engineer in Yogyakarta. Next.js, TypeScript and Flutter, with a security habit of testing what I build.",
  openGraph: {
    title: "Muhammad Arifudin Yazid Ata — Frontend Engineer",
    description:
      "Frontend engineer in Yogyakarta. Next.js, TypeScript and Flutter, with a security habit of testing what I build.",
    siteName: "Yazid Ata",
    locale: "en_US",
    type: "website",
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
      className={`${geist.variable} ${geistMono.variable} ${newsreader.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
