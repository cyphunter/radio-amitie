import type { Metadata, Viewport } from "next";
import { Sora, Inter, Space_Grotesk } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { PlayerProvider } from "@/components/player/player-provider";
import { RadioPlayer } from "@/components/player/radio-player";
import { SiteHeader } from "@/components/public/site-header";
import { SiteFooter } from "@/components/public/site-footer";
import { FilmGrain } from "@/components/ui/film-grain";
import { RadioStationJsonLd } from "@/components/seo/radio-station-json-ld";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} ${siteConfig.frequency} — ${siteConfig.baseline}`,
    template: `%s | ${siteConfig.name} ${siteConfig.frequency}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.legal.publisher }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: siteConfig.name,
    title: `${siteConfig.name} ${siteConfig.frequency} — ${siteConfig.baseline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    images: [{ url: "/media/og.jpg", width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} ${siteConfig.frequency}`,
    description: siteConfig.description,
    images: ["/media/og.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#070b0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={siteConfig.language}
      className={`${sora.variable} ${inter.variable} ${grotesk.variable}`}
    >
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only rounded-md bg-mint px-4 py-2 font-semibold text-night focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70]"
        >
          Aller au contenu principal
        </a>
        <RadioStationJsonLd />
        <ScrollProgress />
        <PlayerProvider>
          <SiteHeader />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
          <RadioPlayer />
        </PlayerProvider>
        <FilmGrain />
      </body>
    </html>
  );
}
