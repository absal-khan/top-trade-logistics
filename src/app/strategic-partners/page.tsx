import { Metadata } from 'next';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { StrategicPartners as StrategicPartnersSection } from '@/components/about/StrategicPartners';

export const metadata: Metadata = {
  title: 'Strategic Partners | TOP TRADE LOGISTICS LTD',
  description: 'Collaborating with elite global partners and government conglomerates across energy, technology, mining, and logistics corridors to fuel Saudi Arabia\'s Vision 2030.',
  alternates: {
    canonical: 'https://toptradelogistics.com/strategic-partners',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  'name': 'Strategic Partners - TOP TRADE LOGISTICS LTD',
  'description': 'Collaborating with elite global partners and government conglomerates across energy, technology, mining, and logistics corridors to fuel Saudi Arabia\'s Vision 2030.',
  'publisher': {
    '@type': 'Organization',
    'name': 'TOP TRADE LOGISTICS LTD',
    'logo': 'https://toptradelogistics.com/logo-placeholder.png'
  }
};

export default function StrategicPartnersPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <PageHero
        title="Strategic Partners"
        subtitle="Driving innovation, reliability, and growth in partnership with world-class industry leaders."
      />
      <StrategicPartnersSection />
      <Footer />
    </main>
  );
}
