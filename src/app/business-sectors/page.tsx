import { Metadata } from 'next';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { Sectors as SectorsSection } from '@/components/sectors/SectorsGrid';

export const metadata: Metadata = {
  title: 'Business Sectors | TOP TRADE LOGISTICS LTD',
  description: 'Discover our seven strategic business verticals operating across Trading, Logistics, Real Estate, Mining, Manufacturing, Contracting, and IT Solutions.',
  alternates: {
    canonical: 'https://toptradelogistics.com/business-sectors',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemPage',
  'name': 'Business Sectors - TOP TRADE LOGISTICS LTD',
  'description': 'Discover our seven strategic business verticals operating across Trading, Logistics, Real Estate, Mining, Manufacturing, Contracting, and IT Solutions.',
  'publisher': {
    '@type': 'Organization',
    'name': 'TOP TRADE LOGISTICS LTD',
    'logo': 'https://toptradelogistics.com/logo-placeholder.png'
  }
};

export default function BusinessSectorsPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <PageHero
        title="Business Sectors"
        subtitle="Seven strategic verticals united by our commitment to operational excellence and national development."
      />
      <SectorsSection />
      <Footer />
    </main>
  );
}
