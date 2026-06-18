import { Metadata } from 'next';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { ChairmanMessage as ChairmanMessageSection } from '@/components/about/ChairmanMessage';

export const metadata: Metadata = {
  title: "Chairman's Message | TOP TRADE LOGISTICS LTD",
  description: "Read the official address and message from our Chairman, Dr. Abdulaziz Al-Rashid, detailing our strategic vision and alignment with Saudi Vision 2030.",
  alternates: {
    canonical: 'https://toptradelogistics.com/chairman-message',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  'name': "Chairman's Message - TOP TRADE LOGISTICS LTD",
  'description': 'Read the official address and message from our Chairman, Dr. Abdulaziz Al-Rashid, detailing our strategic vision and alignment with Saudi Vision 2030.',
  'publisher': {
    '@type': 'Organization',
    'name': 'TOP TRADE LOGISTICS LTD',
    'logo': 'https://toptradelogistics.com/logo-placeholder.png'
  }
};

export default function ChairmanMessagePage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <PageHero
        title="Chairman's Message"
        subtitle="Addressing our partners, shareholders, and team members with strategic guidance for the years ahead."
      />
      <ChairmanMessageSection />
      <Footer />
    </main>
  );
}
