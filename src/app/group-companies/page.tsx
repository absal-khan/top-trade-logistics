import { Metadata } from 'next';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { Subsidiaries as GroupCompaniesSection } from '@/components/group-companies/SubsidiariesGrid';

export const metadata: Metadata = {
  title: 'Group Companies | TOP TRADE LOGISTICS LTD',
  description: 'Learn about our specialized subsidiaries, Basalt, Topview, and Gas Express, driving development across Saudi Arabia.',
  alternates: {
    canonical: 'https://toptradelogistics.com/group-companies',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemPage',
  'name': 'Group Companies - TOP TRADE LOGISTICS LTD',
  'description': 'Learn about our specialized subsidiaries, Basalt, Topview, and Gas Express, driving development across Saudi Arabia.',
  'publisher': {
    '@type': 'Organization',
    'name': 'TOP TRADE LOGISTICS LTD',
    'logo': 'https://toptradelogistics.com/logo-placeholder.png'
  }
};

export default function GroupCompaniesPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <PageHero
        title="Group Companies"
        subtitle="Diversified subsidiaries leadingaggrecate extraction, real estate, and energy distribution."
      />
      <GroupCompaniesSection />
      <Footer />
    </main>
  );
}
