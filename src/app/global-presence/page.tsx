import { Metadata } from 'next';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { GlobalPresence as GlobalPresenceSection } from '@/components/presence/GlobalPresence';

export const metadata: Metadata = {
  title: 'Global Presence | TOP TRADE LOGISTICS LTD',
  description: 'Explore TOP TRADE LOGISTICS LTD global operations and logistics network, with hubs in Riyadh, Dubai, Cairo, Shanghai, Rotterdam, and New York.',
  alternates: {
    canonical: 'https://toptradelogistics.com/global-presence',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemPage',
  'name': 'Global Presence - TOP TRADE LOGISTICS LTD',
  'description': 'Explore TOP TRADE LOGISTICS LTD global operations and logistics network, with hubs in Riyadh, Dubai, Cairo, Shanghai, Rotterdam, and New York.',
  'publisher': {
    '@type': 'Organization',
    'name': 'TOP TRADE LOGISTICS LTD',
    'logo': 'https://toptradelogistics.com/logo-placeholder.png'
  }
};

export default function GlobalPresencePage() {
  return (
    <main className="min-h-screen bg-[#022650]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <PageHero
        title="Global Presence"
        subtitle="Discover our interconnected network of regional logistics headquarters and international trade operations."
      />
      <GlobalPresenceSection />
      <Footer />
    </main>
  );
}
