import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { CookieConsent } from "@/components/CookieConsent";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MotionSystem, MotionToggle } from "@/components/MotionSystem";
import { PageTransition } from "@/components/PageTransition";
import { locationNav, mainNav, serviceNav } from "@/content/navigation";
import { site } from "@/content/site";
import { bootScript } from "@/lib/motion";
import { organizationLd } from "@/lib/seo";
import "./globals.css";

const newsreader = localFont({
  src: [
    { path: "../fonts/newsreader-display-normal.woff2", style: "normal", weight: "300 500" },
    { path: "../fonts/newsreader-display-italic.woff2", style: "italic", weight: "300 500" },
  ],
  variable: "--font-newsreader",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const hanken = localFont({ src: "../fonts/hanken-grotesk-latin-wght-normal.woff2", weight: "100 900", variable: "--font-hanken", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  applicationName: site.name,
  formatDetection: { telephone: false },
  robots: site.isProduction ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } } : { index: false, follow: false },
  verification: { google: "JWpPew0fNd8iswDkYX3yiJ07o4vlBVH3i2TR5cP8rJI" },
};
export const viewport: Viewport = { themeColor: "#0b0b0d", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="nl" className={`${newsreader.variable} ${hanken.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a href="#inhoud" className="skip">Ga naar de inhoud</a>
        <Header services={serviceNav} locations={locationNav} pages={mainNav} />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <MotionToggle />
        <FloatingActions />
        <CookieConsent />
        <MotionSystem />
        <JsonLd data={organizationLd} />
      </body>
    </html>
  );
}
