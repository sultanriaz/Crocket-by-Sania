import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { getSiteUrl, siteConfig } from "@/config/site";
import { BasketProvider } from "@/context/BasketContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BasketDrawerShell } from "@/components/BasketDrawerShell";
import { FloatingWhatsApp } from "@/components/WhatsAppButton";
import { MotionProvider } from "@/components/MotionFade";
import { VercelAnalytics } from "@/components/VercelAnalytics";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.brandName} | Handmade Crochet & Knitwear`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.description,
  keywords: [
    "crochet baby hats",
    "handmade baby sets",
    "crochet mufflers",
    "baby winter dresses",
    "handmade booties",
    "crochet blankets Pakistan",
    siteConfig.brandName,
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} | Handmade Crochet & Knitwear`,
    description: siteConfig.description,
    images: [
      {
        url: "/hero-crochet.jpg",
        width: 1280,
        height: 960,
        alt: `${siteConfig.brandName} handmade crochet collection`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} | Handmade Crochet & Knitwear`,
    description: siteConfig.description,
    images: ["/hero-crochet.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF6F0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#FAF6F0] text-[#2D2420]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#B35C5C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <MotionProvider>
          <BasketProvider>
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <BasketDrawerShell siteUrl={siteUrl} />
            <FloatingWhatsApp />
          </BasketProvider>
        </MotionProvider>

        <VercelAnalytics />
      </body>
    </html>
  );
}
