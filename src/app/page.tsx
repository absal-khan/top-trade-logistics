'use client';

import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/home/Hero';
import { About } from '@/components/home/Stats';
import { Sectors } from '@/components/sectors/SectorsGrid';
import { Subsidiaries } from '@/components/group-companies/SubsidiariesGrid';
import { Projects } from '@/components/projects/ProjectsGrid';
import { GlobalPresence } from '@/components/presence/GlobalPresence';
import { ChairmanMessage } from '@/components/about/ChairmanMessage';
import { CorporateTimeline } from '@/components/about/CorporateTimeline';
import { AwardsCertifications } from '@/components/about/AwardsCertifications';
import { StrategicPartners } from '@/components/about/StrategicPartners';
import { ClientTestimonials } from '@/components/about/ClientTestimonials';
import { Leadership } from '@/components/about/Leadership';
import { Contact } from '@/components/contact/ContactForm';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Sectors />
      <Subsidiaries />
      <Projects />
      <GlobalPresence />
      <ChairmanMessage />
      <CorporateTimeline />
      <AwardsCertifications />
      <StrategicPartners />
      <ClientTestimonials />
      <Leadership />
      <Contact />
      <Footer />
    </main>
  );
}
