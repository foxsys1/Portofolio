import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Arifudin Yazid Ata – Frontend Developer & Security Enthusiast",
  description:
    "IT Undergraduate at Universitas Gadjah Mada. Proficient in Next.js, React, TypeScript, and passionate about Secure Front-End Development and Offensive Security.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased bg-[#0a0a0f] text-slate-100">
        {children}
      </body>
    </html>
  );
}
