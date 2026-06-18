import { Metadata } from 'next';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { AwardsCertifications as AwardsCertificationsSection } from '@/components/about/AwardsCertifications';

export const metadata: Metadata = {
  title: 'Awards & Certifications | TOP TRADE LOGISTICS LTD',
  description: 'Explore the certifications, corporate awards, and compliance standards verified for TOP TRADE LOGISTICS LTD, including ISO 9001, ISO 14001, and ISO 45001.',
  alternates: {
    canonical: 'https://toptradelogistics.com/awards-certifications',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  'name': 'Awards & Certifications - TOP TRADE LOGISTICS LTD',
  'description': 'Explore the certifications, corporate awards, and compliance standards verified for TOP TRADE LOGISTICS LTD, including ISO 9001, ISO 14001, and ISO 45001.',
  'publisher': {
    '@type': 'Organization',
    'name': 'TOP TRADE LOGISTICS LTD',
    'logo': 'https://toptradelogistics.com/logo-placeholder.png'
  }
};

export default function AwardsCertificationsPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <PageHero
        title="Awards & Certifications"
        subtitle="Upholding international compliance, operational excellence, and environmental stewardship across the Kingdom."
      />
      <AwardsCertificationsSection />
      <Footer />
    </main>
  );
}
