import { Metadata } from 'next';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { SectionHeader } from '@/components/layout/SectionHeader';

export const metadata: Metadata = {
  title: 'Privacy Policy | TOP TRADE LOGISTICS LTD',
  description: 'Read the Privacy Policy and data protection statements of TOP TRADE LOGISTICS LTD.',
  alternates: {
    canonical: 'https://toptradelogistics.com/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <PageHero
        title="Privacy Policy"
        subtitle="We prioritize user confidentiality. Review how TOP TRADE LOGISTICS LTD manages and protects data."
      />

      <section className="section-padding bg-gray-50">
        <div className="container-padding mx-auto max-w-4xl bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm">
          <SectionHeader
            badge="Legal"
            title="Privacy & Data"
            gradientTitle="Compliance"
            description="Last Updated: June 17, 2026"
            className="mb-12"
            centered={false}
          />

          <div className="prose prose-blue max-w-none text-gray-600 space-y-6 text-sm leading-relaxed">
            <h3 className="text-primary font-bold text-lg pt-4 border-b border-gray-100 pb-2">1. Overview of Data Protection</h3>
            <p>
              TOP TRADE LOGISTICS LTD (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;, &quot;TTL&quot;) is committed to protecting the privacy and security of your personal data. This Privacy Policy details how we collect, store, and process personal data in compliance with the Personal Data Protection Law (PDPL) of Saudi Arabia and other applicable international privacy regulations.
            </p>

            <h3 className="text-primary font-bold text-lg pt-4 border-b border-gray-100 pb-2">2. Data We Collect</h3>
            <p>
              We may collect personal data when you interact with our websites, request logistics coordination, explore property rentals through Topview, order energy distribution supplies from Gas Express, or register in our human capital database. This data includes:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Contact details (e.g., name, business email address, phone numbers, corporate role).</li>
              <li>Operational details related to global trading manifests, warehousing, and transportation routes.</li>
              <li>Financial records related to invoicing, billing, contracting, and real estate leasing agreements.</li>
              <li>Technical records (e.g., IP addresses, device identifiers, referral URLs, cookielist information).</li>
            </ul>

            <h3 className="text-primary font-bold text-lg pt-4 border-b border-gray-100 pb-2">3. Processing Purposes</h3>
            <p>
              We process personal data only under valid legal bases and for specified organizational purposes, including:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Providing and managing trading solutions, supply chains, logistics, and IT configurations.</li>
              <li>Verifying compliance with national regulations (such as Ministry guidelines for quarry and mineral extraction under Basalt).</li>
              <li>Securing property transactions, contracting scopes, and personnel applications.</li>
              <li>Securing network safety, database configurations, and resolving technical system tickets.</li>
            </ul>

            <h3 className="text-primary font-bold text-lg pt-4 border-b border-gray-100 pb-2" id="cookies">4. Cookies and Web Analytics</h3>
            <p>
              Our website uses cookies to configure system settings, record navigation analytics, and improve user experiences. You can control cookie preferences in your browser settings. Declining cookies may limit certain digital services on our portals.
            </p>

            <h3 className="text-primary font-bold text-lg pt-4 border-b border-gray-100 pb-2" id="compliance">5. Regulatory Compliance & Data Sharing</h3>
            <p>
              Personal data is stored securely on servers located in Riyadh, Saudi Arabia. We do not sell or trade personal data to third parties. We may disclose data when required by law, regulatory audits, or judicial decrees from Saudi governmental ministries.
            </p>

            <h3 className="text-primary font-bold text-lg pt-4 border-b border-gray-100 pb-2">6. Contact for Privacy Inquiries</h3>
            <p>
              For any questions, requests to access or update your information, or details regarding your rights under the PDPL, please contact our Data Protection Office at:
            </p>
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 mt-2">
              <p className="font-semibold text-primary">TOP TRADE LOGISTICS LTD - Data Protection Office</p>
              <p>King Fahd Road, Al Olaya District, Riyadh, Saudi Arabia</p>
              <p>Email: <a href="mailto:privacy@toptradelogistics.com" className="text-secondary hover:underline">privacy@toptradelogistics.com</a></p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
