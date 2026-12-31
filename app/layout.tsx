import type { Metadata, Viewport } from "next";
import ThemeProvider from "@/components/ThemeProvider";
import MotionProvider from "@/components/MotionProvider";
import RainWorldBackdrop from "@/components/RainWorldBackdrop";
import TopNav from "@/components/TopNav";
import Footer from "@/components/Footer";
import BossAlertModal from "@/components/BossAlertModal";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#09101A",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portofolio-blue-rho-28.vercel.app"),
  title: {
    default: "Yazid Ata | Homelab, Go APIs & Measured ML",
    template: "%s | Yazid Ata",
  },
  description:
    "Muhammad Arifudin Yazid Ata: Information Engineering at UGM, Yogyakarta. Dual-node $0 AI homelab, handwritten Go/Gin REST APIs, and chronological ML benchmarks.",
  icons: {
    icon: [
      { url: "/assets/pixel-pop/mascot-alfred.png", type: "image/png" },
    ],
  },
  authors: [
    {
      name: "Muhammad Arifudin Yazid Ata",
      url: "https://github.com/foxsys1",
    },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{if(localStorage.getItem("yazid-rw-theme")==="light"){document.documentElement.setAttribute("data-theme","light");}else{document.documentElement.setAttribute("data-theme","dark");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <ThemeProvider>
          <MotionProvider>
            <RainWorldBackdrop />
            <div className="relative z-10 flex min-h-screen flex-col">
              <TopNav />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <BossAlertModal />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
