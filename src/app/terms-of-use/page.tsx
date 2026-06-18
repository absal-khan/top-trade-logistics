import { Metadata } from 'next';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { SectionHeader } from '@/components/layout/SectionHeader';

export const metadata: Metadata = {
  title: 'Terms of Use | TOP TRADE LOGISTICS LTD',
  description: 'Read the Terms of Use and corporate legal conditions governing the use of TOP TRADE LOGISTICS LTD web portals.',
  alternates: {
    canonical: 'https://toptradelogistics.com/terms-of-use',
  },
};

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <PageHero
        title="Terms of Use"
        subtitle="Review the legal framework and terms governing the use of our corporate portals."
      />

      <section className="section-padding bg-gray-50">
        <div className="container-padding mx-auto max-w-4xl bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm">
          <SectionHeader
            badge="Legal"
            title="Terms &"
            gradientTitle="Conditions"
            description="Last Updated: June 17, 2026"
            className="mb-12"
            centered={false}
          />

          <div className="prose prose-blue max-w-none text-gray-600 space-y-6 text-sm leading-relaxed">
            <h3 className="text-primary font-bold text-lg pt-4 border-b border-gray-100 pb-2">1. Agreement to Terms</h3>
            <p>
              By accessing or using the website of TOP TRADE LOGISTICS LTD (&quot;TTL&quot;), including all subsidiary portals for Basalt, Topview, and Gas Express, you agree to be bound by these Terms of Use and comply with all applicable local regulations and laws of the Kingdom of Saudi Arabia.
            </p>

            <h3 className="text-primary font-bold text-lg pt-4 border-b border-gray-100 pb-2">2. Intellectual Property Rights</h3>
            <p>
              All materials, design patterns, layouts, trade names, logo structures (TTL, Basalt, Topview, Gas Express), text, photographic representations, and structural code displayed on our portals are the exclusive intellectual property of TOP TRADE LOGISTICS LTD. Unauthorized reproduction, modification, distribution, or copying is strictly prohibited.
            </p>

            <h3 className="text-primary font-bold text-lg pt-4 border-b border-gray-100 pb-2">3. User Conduct</h3>
            <p>
              Users are prohibited from using our corporate websites to:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Upload malicious code, security vulnerabilities, or carry out denial-of-service (DoS) attempts on database nodes.</li>
              <li>Impersonate corporate executives, personnel, or submit falsified procurement request forms.</li>
              <li>Extract database entries, directories, or job postings using automated scraper scripts.</li>
            </ul>

            <h3 className="text-primary font-bold text-lg pt-4 border-b border-gray-100 pb-2">4. Disclaimers & Limitation of Liability</h3>
            <p>
              The materials on our portals are provided &quot;as is&quot;. While we endeavor to maintain accurate data across all seven sectors, TTL makes no warranties regarding the accuracy, completeness, or reliability of portal contents. TTL shall not be liable for any digital system interruptions, loss of business data, or downtime failures.
            </p>

            <h3 className="text-primary font-bold text-lg pt-4 border-b border-gray-100 pb-2">5. Governing Law</h3>
            <p>
              Any claims or legal disputes arising from the use of TOP TRADE LOGISTICS LTD digital portals shall be governed and resolved exclusively under the jurisdiction of the courts of Riyadh, Kingdom of Saudi Arabia.
            </p>

            <h3 className="text-primary font-bold text-lg pt-4 border-b border-gray-100 pb-2">6. Modifications</h3>
            <p>
              We reserve the right to revise these terms of use at any time without prior notice. By continuing to access the websites, you agree to be bound by the then-current version of these Terms of Use.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
