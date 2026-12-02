import './globals.css';
import Script from 'next/script';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import NewsletterModalPopup from '@/components/newsletter/NewsletterModalPopup';
import SmoothScrollProvider from '@/components/motion/SmoothScrollProvider';
import IconMicroInteractions from '@/components/motion/IconMicroInteractions';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://baliluxe.com').replace(/\/$/, '');
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const GSC_VERIFICATION = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Bali Luxe — Curated Uluwatu Villas & Real Estate',
  description:
    'Signature villa and land curated for the way you live. Rent by the month or own a view that never repeats in Bali.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    siteName: 'Bali Luxe Management',
    locale: 'en_US',
    url: SITE_URL,
    title: 'Bali Luxe — Curated Uluwatu Villas & Real Estate',
    description:
      'Professional villa management, curated rental sanctuaries, and prime real estate across Bali.',
    images: [
      {
        url: '/images/home/hero-sunset-beach.webp',
        width: 1200,
        height: 630,
        alt: 'Bali Luxe Management — Luxury Villas & Real Estate in Bali',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bali Luxe — Curated Uluwatu Villas & Real Estate',
    description:
      'Professional villa management, curated rental sanctuaries, and prime real estate across Bali.',
    images: ['/images/home/hero-sunset-beach.webp'],
  },
  ...(GSC_VERIFICATION ? { verification: { google: GSC_VERIFICATION } } : {}),
};

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'Bali Luxe Property Management',
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo-dark.png`,
  image: `${SITE_URL}/images/home/hero-sunset-beach.webp`,
  email: 'management@baliluxe.com',
  telephone: '+6281234567890',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Melasti No. 88, Banjar Kelod, Ungasan',
    addressLocality: 'Uluwatu',
    addressRegion: 'Bali',
    postalCode: '80364',
    addressCountry: 'ID',
  },
  areaServed: ['Uluwatu', 'Canggu', 'Ubud', 'Bali'],
  sameAs: ['https://www.instagram.com', 'https://www.facebook.com'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bellefair&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
        />
      </head>
      <body>
        {GA_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_ID}');`}
            </Script>
          </>
        ) : null}
        <SmoothScrollProvider>
          <IconMicroInteractions />
          <Header />

          <main>
            <PageTransition>
              {children}
            </PageTransition>
          </main>

          <Footer />
          <NewsletterModalPopup />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
