import { Metadata } from 'next';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { About as AboutSection } from '@/components/home/Stats';
import { Leadership as LeadershipSection } from '@/components/about/Leadership';

export const metadata: Metadata = {
  title: 'About Us | TOP TRADE LOGISTICS LTD',
  description: 'Learn about our journey, visionary leadership, and values guiding TOP TRADE LOGISTICS LTD since 1995.',
  alternates: {
    canonical: 'https://toptradelogistics.com/about',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  'name': 'About Us - TOP TRADE LOGISTICS LTD',
  'description': 'Learn about our journey, visionary leadership, and values guiding TOP TRADE LOGISTICS LTD since 1995.',
  'publisher': {
    '@type': 'Organization',
    'name': 'TOP TRADE LOGISTICS LTD',
    'logo': 'https://toptradelogistics.com/logo-placeholder.png'
  }
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <PageHero
        title="About Us"
        subtitle="Since 1995, building tomorrow's industries today in alignment with Saudi Arabia's Vision 2030."
      />
      <AboutSection />
      <div id="leadership">
        <LeadershipSection />
      </div>
      <Footer />
    </main>
  );
}
