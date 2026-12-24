import './globals.css';
import { Inter } from 'next/font/google';
import React from 'react';
import type { Metadata } from 'next';
import { BackToTopButton } from '@/components/BackToTopButton';
import { CookieBanner } from '@/components/CookieBanner';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  fallback: ['system-ui', 'arial', 'sans-serif'],
  variable: '--font-inter',
})

const SITE_TITLE = 'SYNTHI-AI — Building intelligence for the next billion';
const SITE_DESCRIPTION =
  'SYNTHI-AI, Inc. is an artificial intelligence company — home of SAAR Lab. We research, build and deploy AI that sees, understands and predicts, designed from Africa for the world.';

export const metadata: Metadata = {
  metadataBase: new URL('https://synthi-ai.com'),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: 'SYNTHI-AI, SYNTHI-AI Inc, artificial intelligence, SAAR Lab, computer vision, machine learning, African language models, edge AI, enterprise AI, Africa, Cameroon, Douala, Delaware',
  authors: [{ name: 'SYNTHI-AI, Inc.' }],
  creator: 'SYNTHI-AI, Inc.',
  publisher: 'SYNTHI-AI, Inc.',
  applicationName: 'SYNTHI-AI',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['fr_FR'],
    url: 'https://synthi-ai.com/',
    siteName: 'SYNTHI-AI',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/assets/synthi-logo.png',
        width: 512,
        height: 512,
        alt: 'SYNTHI-AI, Inc.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/assets/synthi-logo.png'],
    creator: '@SynthiAIOfficial',
  },
  icons: {
    icon: [
      { url: '/logo.svg', type: 'image/svg+xml' },
      { url: '/logo.png', type: 'image/png' },
    ],
    apple: [
      { url: '/logo.png' },
    ],
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: 'https://synthi-ai.com/',
  },
  category: 'technology',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#090c48" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="SYNTHI-AI" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#090c48" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              // Same @id on kiliwa.synthi-ai.com and saferide.synthi-ai.com, so engines merge the descriptions.
              "@id": "https://synthi-ai.com/#organization",
              "name": "SYNTHI-AI",
              "legalName": "SYNTHI-AI, Inc.",
              "description": "SYNTHI-AI, Inc. is an artificial intelligence company — home of SAAR Lab — researching, building and deploying AI that sees, understands and predicts.",
              "url": "https://synthi-ai.com",
              "logo": "https://synthi-ai.com/logo.png",
              "foundingLocation": {
                "@type": "Place",
                "address": {
                  "@type": "PostalAddress",
                  "addressRegion": "DE",
                  "addressCountry": "US"
                }
              },
              "address": [
                {
                  "@type": "PostalAddress",
                  "addressRegion": "Delaware",
                  "addressCountry": "US"
                },
                {
                  "@type": "PostalAddress",
                  "addressLocality": "Douala",
                  "addressCountry": "CM"
                }
              ],
              "areaServed": [{ "@type": "Continent", "name": "Africa" }, "Worldwide"],
              "contactPoint": {
                "@type": "ContactPoint",
                "email": "contact@synthi-ai.com",
                "contactType": "customer support"
              },
              "email": "contact@synthi-ai.com",
              "subOrganization": {
                "@type": "Organization",
                "@id": "https://kiliwa.synthi-ai.com/#organization",
                "name": "Kiliwa AI",
                "url": "https://kiliwa.synthi-ai.com"
              },
              "owns": {
                "@type": "Product",
                "@id": "https://saferide.synthi-ai.com/#product",
                "name": "SafeRide",
                "url": "https://saferide.synthi-ai.com"
              },
              "brand": [
                { "@type": "Brand", "name": "Farm'sToMarket", "url": "https://www.farmstomarket.io" },
                { "@type": "Brand", "name": "NHDB", "alternateName": "National Health Digital Backbone", "url": "https://health.synthi-ai.com" },
                { "@type": "Brand", "name": "Heaven", "alternateName": "HeavenBnB", "url": "https://heavenbnb.co" },
                { "@type": "Brand", "name": "Ubora-AI", "url": "https://ubora-ai.synthi-ai.com" }
              ],
              "sameAs": [
                "https://www.linkedin.com/company/synthi-ai/",
                "https://www.youtube.com/@SYNTHIAI-y2o",
                "https://www.instagram.com/synthiai4/",
                "https://www.tiktok.com/@synthi_ai"
              ]
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "SYNTHI-AI",
              "url": "https://synthi-ai.com",
              "description": SITE_DESCRIPTION,
              "inLanguage": "en",
              "publisher": { "@id": "https://synthi-ai.com/#organization" }
            })
          }}
        />
      </head>
      <body
        className={`${inter.className} antialiased overflow-x-hidden`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-sa-blue text-white px-4 py-2 rounded-lg z-50 font-semibold"
        >
          Skip to main content
        </a>

        <div id="route-loading" className="hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-sa-blue rounded-full p-4 animate-pulse">
            <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>

        <CookieBanner />

        <div id="main-content" className="bg-white text-sa-ink">
          {children}
        </div>

        <BackToTopButton />
      </body>
    </html>
  );
}
