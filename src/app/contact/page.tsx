import { Metadata } from 'next';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { Contact as ContactSection } from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us | TOP TRADE LOGISTICS LTD',
  description: 'Get in touch with TOP TRADE LOGISTICS LTD headquarters in Riyadh or regional offices in Jeddah and Dammam.',
  alternates: {
    canonical: 'https://toptradelogistics.com/contact',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  'name': 'Contact Us - TOP TRADE LOGISTICS LTD',
  'description': 'Get in touch with TOP TRADE LOGISTICS LTD headquarters in Riyadh or regional offices in Jeddah and Dammam.',
  'publisher': {
    '@type': 'Organization',
    'name': 'TOP TRADE LOGISTICS LTD',
    'logo': 'https://toptradelogistics.com/logo-placeholder.png'
  }
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <PageHero
        title="Contact Us"
        subtitle="Connect with our global headquarters in Riyadh or regional offices across the Kingdom."
      />
      <ContactSection />
      <Footer />
    </main>
  );
}
