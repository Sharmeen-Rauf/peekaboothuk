import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/layout/SiteShell";

import { ClerkProvider } from "@clerk/nextjs";

import MarketingPixels from "@/components/marketing/Pixels";
import { LocalBusinessSchema } from "@/components/seo/Schema";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://peekaboothpk.com'),
  title: "Pakistan's #1 Photo Booth Rental | Peek-A-Booth PK",
  description: "Elevate your events with our high-end, immersive photo booth experiences. Serving luxury weddings, corporate events, and exclusive parties in Pakistan (Karachi, Lahore, Islamabad, Multan).",
  keywords: ["photo booth rental pakistan", "360 photo booth", "vogue magazine booth", "wedding photo booth karachi", "corporate event photo booth lahore"],
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "https://peekaboothpk.com",
    title: "Pakistan's #1 Photo Booth Rental | Peek-A-Booth PK",
    description: "Elevate your events with our high-end, immersive photo booth experiences. Serving luxury weddings, corporate events, and exclusive parties in Pakistan.",
    siteName: "Peekabooth PK",
    images: [{
      url: "/premium-photobooth.png",
      width: 1200,
      height: 630,
      alt: "Peekabooth PK Photo Booth Setup"
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Open Air Photo Booth Rental in Pakistan | Peek-A-Booth PK",
    description: "High-end photo booth rentals in Pakistan.",
    images: ["/premium-photobooth.png"],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png" },
    ],
  },
  verification: {
    google: "googleacca92ec1c44be4a",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

import Script from "next/script";

import SmoothScroll from "@/components/ui/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className="scroll-smooth">
        <head>
          {/* ... head content ... */}
          <link
            rel="preload"
            href="/photo-booth-rental-herro.png"
            as="image"
            type="image/png"
            fetchPriority="high"
          />
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-K01M0D03KP"
            strategy="lazyOnload"
          />
          <Script id="google-analytics" strategy="lazyOnload">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-K01M0D03KP');
            `}
          </Script>
          <MarketingPixels />
          <LocalBusinessSchema />
        </head>
        <body className={`${inter.className} antialiased min-h-screen flex flex-col selection:bg-brand-neon/30 selection:text-white`}>
          <SmoothScroll>
            <CustomCursor />
            <SiteShell>{children}</SiteShell>
          </SmoothScroll>
        </body>
      </html>
    </ClerkProvider>
  );
}
