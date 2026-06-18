import { Metadata } from 'next';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { ClientTestimonials as ClientTestimonialsSection } from '@/components/about/ClientTestimonials';

export const metadata: Metadata = {
  title: 'Client Testimonials | TOP TRADE LOGISTICS LTD',
  description: 'Explore the endorsements and partnership testimonials verified for TOP TRADE LOGISTICS LTD by Saudi Arabia\'s flagship industrial and energy conglomerates.',
  alternates: {
    canonical: 'https://toptradelogistics.com/testimonials',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  'name': 'Client Testimonials - TOP TRADE LOGISTICS LTD',
  'description': 'Explore the endorsements and partnership testimonials verified for TOP TRADE LOGISTICS LTD by Saudi Arabia\'s flagship industrial and energy conglomerates.',
  'publisher': {
    '@type': 'Organization',
    'name': 'TOP TRADE LOGISTICS LTD',
    'logo': 'https://toptradelogistics.com/logo-placeholder.png'
  }
};

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <PageHero
        title="Client Testimonials"
        subtitle="Verbatim insights and operational feedback from our premium enterprise partners across the Kingdom."
      />
      <ClientTestimonialsSection />
      <Footer />
    </main>
  );
}
