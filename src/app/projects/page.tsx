import { Metadata } from 'next';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { Projects as ProjectsSection } from '@/components/projects/ProjectsGrid';

export const metadata: Metadata = {
  title: 'Landmark Projects | TOP TRADE LOGISTICS LTD',
  description: 'Explore our portfolio of key projects across Saudi Arabia, supporting urban infrastructure and digital transformation.',
  alternates: {
    canonical: 'https://toptradelogistics.com/projects',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  'name': 'Landmark Projects - TOP TRADE LOGISTICS LTD',
  'description': 'Explore our portfolio of key projects across Saudi Arabia, supporting urban infrastructure and digital transformation.',
  'publisher': {
    '@type': 'Organization',
    'name': 'TOP TRADE LOGISTICS LTD',
    'logo': 'https://toptradelogistics.com/logo-placeholder.png'
  }
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <PageHero
        title="Our Projects"
        subtitle="Landmark developments, logistics infrastructures, and digital initiatives completed across the Kingdom."
      />
      <ProjectsSection />
      <Footer />
    </main>
  );
}
