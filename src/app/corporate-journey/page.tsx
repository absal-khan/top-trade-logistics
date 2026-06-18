import { Metadata } from 'next';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { CorporateTimeline as CorporateTimelineSection } from '@/components/about/CorporateTimeline';

export const metadata: Metadata = {
  title: "Corporate Journey | TOP TRADE LOGISTICS LTD",
  description: "Explore our corporate timeline and milestones since 1998, detailing our growth, regional expansion, and alignment with Saudi Vision 2030.",
  alternates: {
    canonical: 'https://toptradelogistics.com/corporate-journey',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  'name': "Corporate Journey - TOP TRADE LOGISTICS LTD",
  'description': 'Explore our corporate timeline and milestones since 1998, detailing our growth, regional expansion, and alignment with Saudi Vision 2030.',
  'publisher': {
    '@type': 'Organization',
    'name': 'TOP TRADE LOGISTICS LTD',
    'logo': 'https://toptradelogistics.com/logo-placeholder.png'
  }
};

export default function CorporateJourneyPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <PageHero
        title="Corporate Journey"
        subtitle="Our historic milestones, strategic growth path, and future outlook as a diversified industrial partner."
      />
      <CorporateTimelineSection />
      <Footer />
    </main>
  );
}
