import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { Suspense } from "react";
import { Providers } from "@/components/Providers";
import { Sidebar, SidebarFallback } from "@/components/Sidebar";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

const sans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Study tracker", template: "%s | Study tracker" },
  description:
    "30-day study plans for DSA, machine learning, AI engineering, Google Cloud, system design and forward deployed engineering, with progress, streaks and curated videos.",
};

export const viewport: Viewport = {
  themeColor: "#0c1020",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Providers>
          <div className="app">
            <Suspense fallback={<SidebarFallback />}>
              <Sidebar />
            </Suspense>
            <main id="main" className="main">
              {children}
              <footer className="footer">
                Progress is saved to your profile on the server. Video picks come from{" "}
                <a href="https://hackertube.org/" target="_blank" rel="noopener noreferrer">
                  HackerTube
                </a>{" "}
                (data under ODC-By 1.0), the YouTube videos Hacker News keeps recommending. Every
                other learning link opens a YouTube or HackerTube search.
              </footer>
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
