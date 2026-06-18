import './globals.css';
import type { Metadata } from 'next';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { GoogleAnalytics } from '@/components/layout/GoogleAnalytics';
import { MicrosoftClarity } from '@/components/layout/MicrosoftClarity';

export const metadata: Metadata = {
  metadataBase: new URL('https://toptradelogistics.com'),
  title: 'TOP TRADE LOGISTICS LTD | Trading, Logistics, Real Estate, Mining, Manufacturing, Contracting & IT Solutions',
  description: 'TOP TRADE LOGISTICS LTD delivers integrated solutions across Trading, Logistics, Real Estate, Mining, Manufacturing, Contracting, and IT Solutions while supporting sustainable growth and innovation.',
  keywords: [
    'TOP TRADE LOGISTICS LTD',
    'TTL',
    'Trading',
    'Logistics',
    'Real Estate',
    'Mining',
    'Manufacturing',
    'Contracting',
    'IT Solutions',
    'Saudi Arabia',
    'Riyadh',
    'Vision 2030',
    'Basalt',
    'Topview',
    'Gas Express'
  ],
  authors: [{ name: 'TOP TRADE LOGISTICS LTD', url: 'https://toptradelogistics.com' }],
  creator: 'TOP TRADE LOGISTICS LTD',
  publisher: 'TOP TRADE LOGISTICS LTD',
  alternates: {
    canonical: 'https://toptradelogistics.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://toptradelogistics.com',
    siteName: 'TOP TRADE LOGISTICS LTD',
    title: 'TOP TRADE LOGISTICS LTD | Trading, Logistics, Real Estate, Mining, Manufacturing, Contracting & IT Solutions',
    description: 'TOP TRADE LOGISTICS LTD delivers integrated solutions across Trading, Logistics, Real Estate, Mining, Manufacturing, Contracting, and IT Solutions while supporting sustainable growth and innovation.',
    images: [
      {
        url: 'https://images.pexels.com/photo-3184299/pexels-photo-3184299.jpeg?auto=compress&cs=tinysrgb&w=1200',
        width: 1200,
        height: 630,
        alt: 'TOP TRADE LOGISTICS LTD',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TOP TRADE LOGISTICS LTD | Trading, Logistics, Real Estate, Mining, Manufacturing, Contracting & IT Solutions',
    description: 'TOP TRADE LOGISTICS LTD delivers integrated solutions across Trading, Logistics, Real Estate, Mining, Manufacturing, Contracting, and IT Solutions while supporting sustainable growth and innovation.',
    images: ['https://images.pexels.com/photo-3184299/pexels-photo-3184299.jpeg?auto=compress&cs=tinysrgb&w=1200'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ],
  },
  manifest: '/site.webmanifest',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  'name': 'TOP TRADE LOGISTICS LTD',
  'alternateName': 'TTL',
  'url': 'https://toptradelogistics.com',
  'logo': 'https://toptradelogistics.com/logo-placeholder.png',
  'contactPoint': [
    {
      '@type': 'ContactPoint',
      'telephone': '+966 11 123 4567',
      'contactType': 'customer service',
      'areaServed': 'SA',
      'availableLanguage': ['Arabic', 'English']
    }
  ],
  'address': {
    '@type': 'PostalAddress',
    'streetAddress': 'King Fahd Road, Al Olaya District',
    'addressLocality': 'Riyadh',
    'addressRegion': 'Riyadh Province',
    'postalCode': '12211',
    'addressCountry': 'SA'
  },
  'sameAs': [
    'https://www.linkedin.com/company/top-trade-logistics-ltd-placeholder',
    'https://twitter.com/toptradelogistics-placeholder',
    'https://www.instagram.com/toptradelogistics-placeholder',
    'https://www.youtube.com/toptradelogistics-placeholder'
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased">
        <GoogleAnalytics />
        <MicrosoftClarity />
        <ScrollProgress />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
