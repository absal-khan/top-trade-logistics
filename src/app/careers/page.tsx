import { Metadata } from 'next';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { Briefcase, MapPin, Clock, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Careers | TOP TRADE LOGISTICS LTD',
  description: 'Join TOP TRADE LOGISTICS LTD and build your career in a dynamic, high-growth environment aligned with Saudi Vision 2030.',
  alternates: {
    canonical: 'https://toptradelogistics.com/careers',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  'name': 'Careers - TOP TRADE LOGISTICS LTD',
  'description': 'Join TOP TRADE LOGISTICS LTD and build your career in a dynamic, high-growth environment aligned with Saudi Vision 2030.',
  'publisher': {
    '@type': 'Organization',
    'name': 'TOP TRADE LOGISTICS LTD',
    'logo': 'https://toptradelogistics.com/logo-placeholder.png'
  }
};

const jobOpenings = [
  {
    id: '1',
    title: 'Senior Logistics Coordinator',
    department: 'Logistics Division',
    location: 'Jeddah',
    type: 'Full-time',
    description: 'Lead supply chain coordination, dispatching systems, and client logistics operations at our expanded Jeddah hub.',
  },
  {
    id: '2',
    title: 'Site Engineering Manager',
    department: 'Real Estate / Topview',
    location: 'Riyadh',
    type: 'Full-time',
    description: 'Supervise on-site engineering, safety compliance, and sub-contractor scheduling for mixed-use commercial developments.',
  },
  {
    id: '3',
    title: 'Senior Cloud Security Architect',
    department: 'IT Solutions',
    location: 'Riyadh',
    type: 'Full-time',
    description: 'Design and audit enterprise cloud systems, zero-trust network infrastructure, and cybersecurity operations.',
  },
  {
    id: '4',
    title: 'Environmental Compliance Inspector',
    department: 'Mining / Basalt',
    location: 'Dammam',
    type: 'Full-time',
    description: 'Monitor mineral extraction fields to ensure full compliance with Saudi Ministry guidelines and sustainable operations.',
  }
];

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <PageHero
        title="Join Our Team"
        subtitle="Empowering Saudi talent and international experts to shape tomorrow's industrial landscape."
      />

      <section className="section-padding bg-gray-50">
        <div className="container-padding mx-auto max-w-7xl">
          <SectionHeader
            badge="Careers"
            title="Work With"
            gradientTitle="Excellence"
            description="We invest in human capital, technical excellence, and leadership training. Explore our current career opportunities."
          />

          <div className="grid md:grid-cols-2 gap-6">
            {jobOpenings.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-primary/5 text-primary text-xs font-semibold">
                      {job.department}
                    </span>
                  </div>
                  <h3 className="text-heading-sm text-primary font-bold">
                    {job.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {job.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-gray-50 mt-6 pt-4 text-xs text-gray-400">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-secondary" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-secondary" />
                      {job.type}
                    </span>
                  </div>

                  <button className="inline-flex items-center gap-1 text-secondary font-semibold hover:underline group/btn">
                    Apply Now
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* HR Callout banner */}
          <div className="mt-16 bg-[#022650] rounded-3xl p-8 md:p-12 text-white relative overflow-hidden text-center md:text-left flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="absolute inset-0 opacity-10 bg-dots-pattern" />
            <div className="relative z-10 max-w-xl space-y-4">
              <h3 className="text-heading-lg text-white">
                Spontaneous Application
              </h3>
              <p className="text-white/70 text-sm">
                Don&apos;t see an opening matching your skill set? Submit your curriculum vitae directly to our human capital registry.
              </p>
            </div>
            <div className="relative z-10 flex-shrink-0">
              <a href="mailto:careers@toptradelogistics.com" className="btn-secondary whitespace-nowrap inline-flex">
                <Briefcase className="w-5 h-5" />
                Submit CV / Resume
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
