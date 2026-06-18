import { Metadata } from 'next';
import Image from 'next/image';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { Calendar, ArrowRight, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'News & Media | TOP TRADE LOGISTICS LTD',
  description: 'Stay updated with the latest press releases, company milestones, and industrial insights from TOP TRADE LOGISTICS LTD.',
  alternates: {
    canonical: 'https://toptradelogistics.com/news',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NewsArticle',
  'headline': 'News and Media - TOP TRADE LOGISTICS LTD',
  'description': 'Stay updated with the latest press releases, company milestones, and industrial insights from TOP TRADE LOGISTICS LTD.',
  'publisher': {
    '@type': 'Organization',
    'name': 'TOP TRADE LOGISTICS LTD',
    'logo': 'https://toptradelogistics.com/logo-placeholder.png'
  }
};

const newsArticles = [
  {
    id: '1',
    title: 'TOP TRADE LOGISTICS LTD Announces Expansion of Jeddah Logistics Hub',
    excerpt: 'To support the growing demand for supply chain operations, TTL has expanded its state-of-the-art warehousing capacity in Jeddah by 200,000 sq ft.',
    date: 'June 10, 2026',
    category: 'Logistics',
    image: 'https://images.pexels.com/photo-2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: '2',
    title: 'TTL Partners with Key National Entities for Vision 2030 Initiatives',
    excerpt: 'TTL has signed strategic MoUs to align mining extraction capabilities and digital IT infrastructure development with the national economic goals.',
    date: 'May 28, 2026',
    category: 'Corporate',
    image: 'https://images.pexels.com/photo-3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: '3',
    title: 'Basalt Subsidiary Launches Eco-Quarry Operations in Eastern Province',
    excerpt: 'Focusing on sustainable mineral extraction, Basalt quarries implement zero-emissions aggregate crushing and complete water recycling initiatives.',
    date: 'April 15, 2026',
    category: 'Mining',
    image: 'https://images.pexels.com/photo-273022/pexels-photo-273022.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: '4',
    title: 'Topview Real Estate Breaks Ground on Smart Business Center in Riyadh',
    excerpt: 'Topview initiates the construction of a LEED-certified 25-story office tower featuring IoT energy controls and automated logistics reception.',
    date: 'March 20, 2026',
    category: 'Real Estate',
    image: 'https://images.pexels.com/photo-323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600'
  }
];

export default function NewsPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <PageHero
        title="News & Media"
        subtitle="Stay updated with the latest press releases, company milestones, and insights from our industrial divisions."
      />
      
      <section className="section-padding bg-gray-50">
        <div className="container-padding mx-auto max-w-7xl">
          <SectionHeader
            badge="Corporate News"
            title="Press Releases &"
            gradientTitle="Announcements"
            description="The latest reports on industrial achievements, subsidiary progress, and corporate strategic alliances."
          />

          <div className="grid md:grid-cols-2 gap-8">
            {newsArticles.map((article) => (
              <div
                key={article.id}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 flex flex-col md:flex-row border border-gray-100"
              >
                {/* Image */}
                <div className="relative w-full md:w-48 h-48 md:h-auto overflow-hidden flex-shrink-0">
                  <Image
                    src={article.image}
                    alt={article.title}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-primary">
                    {article.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                      <Calendar className="w-3.5 h-3.5" />
                      {article.date}
                    </div>
                    <h3 className="text-heading-sm text-primary group-hover:text-secondary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-500 text-sm line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <button className="inline-flex items-center gap-2 text-secondary font-semibold text-sm mt-4 group/btn">
                    Read Article
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Featured Article callout */}
          <div className="mt-16 bg-[#022650] rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-dots-pattern" />
            <div className="relative z-10 max-w-2xl space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold">
                <BookOpen className="w-3.5 h-3.5 text-[#F26C13]" />
                Featured Publication
              </span>
              <h3 className="text-heading-xl text-white">
                Corporate Responsibility & Sustainability Report 2026
              </h3>
              <p className="text-white/70 text-body-md">
                Discover how TOP TRADE LOGISTICS LTD aligns quarry extraction, real estate construction practices, and logistic fleet carbon offsetting programs with the high standards of Saudi Arabia&apos;s Vision 2030.
              </p>
              <button className="btn-secondary">
                Download Report
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
