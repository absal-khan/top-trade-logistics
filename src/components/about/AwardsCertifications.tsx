'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { ShieldCheck, Leaf, HeartPulse, Award, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AwardItem {
  title: string;
  category: string;
  subtitle: string;
  description: string;
  icon: any;
  glowColor: string;
}

const items: AwardItem[] = [
  {
    title: 'ISO 9001:2015',
    category: 'Quality Excellence',
    subtitle: 'Quality Management Systems',
    description: 'Certified international standard for our core trading, logistics infrastructure, and administrative systems across the Kingdom.',
    icon: ShieldCheck,
    glowColor: 'rgba(2, 38, 80, 0.15)', // Primary color glow
  },
  {
    title: 'ISO 14001:2015',
    category: 'Environmental Responsibility',
    subtitle: 'Environmental Management Systems',
    description: 'Certified compliance for mining aggregate fields under Basalt and production processes in our manufacturing plants.',
    icon: Leaf,
    glowColor: 'rgba(16, 185, 129, 0.15)', // Emerald green glow
  },
  {
    title: 'ISO 45001:2018',
    category: 'Occupational Health & Safety',
    subtitle: 'Workplace Safety Standards',
    description: 'Ensuring zero-harm safety practices on construction fields, contracting operations, and multi-modal transit networks.',
    icon: HeartPulse,
    glowColor: 'rgba(239, 68, 68, 0.15)', // Rose red glow
  },
  {
    title: 'Excellence in Operations Award',
    category: 'Industry Recognition',
    subtitle: 'Saudi Logistics Association Award',
    description: 'Awarded for optimized last-mile logistics integrations, cold chain integrity, and digital fleet tracking system deployment.',
    icon: Award,
    glowColor: 'rgba(242, 108, 19, 0.15)', // Secondary color glow
  },
  {
    title: 'Trusted Industry Partner',
    category: 'Strategic Partnership Recognition',
    subtitle: 'Authorized Economic Operator (AEO)',
    description: 'Officially recognized by government customs chambers as a secure, compliant partner driving GCC trading corridors.',
    icon: ShieldAlert,
    glowColor: 'rgba(139, 92, 246, 0.15)', // Purple glow
  }
];

export function AwardsCertifications() {
  return (
    <section id="awards" className="section-padding bg-[#fbfcfd] relative overflow-hidden">
      {/* Background elegant grid pattern and glowing gradients */}
      <div className="absolute inset-0 opacity-[0.03] bg-grid-pattern" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container-padding mx-auto max-w-7xl relative z-10">
        <SectionHeader
          badge="Awards & Certifications"
          title="Upholding Global"
          gradientTitle="Standards & Compliance"
          description="We maintain rigorous international certifications and industry benchmarks across our operations, ensuring safety, environmental care, and service excellence."
        />

        {/* Premium Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
                className={cn(
                  "group relative rounded-3xl p-8 border border-gray-200/60 bg-white/70 backdrop-blur-md",
                  "shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(2,38,80,0.1)]",
                  "transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between overflow-hidden cursor-pointer"
                )}
              >
                {/* Floating Glow Effect */}
                <div 
                  className="absolute -right-16 -top-16 w-36 h-36 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{ backgroundColor: item.glowColor }}
                />
                
                {/* Subtle border highlight on hover */}
                <div className="absolute inset-0 border border-transparent group-hover:border-secondary/20 rounded-3xl transition-colors duration-500 pointer-events-none" />

                <div className="space-y-6 relative z-10">
                  {/* Category Badge & Icon */}
                  <div className="flex items-start justify-between gap-4">
                    <span className="px-3 py-1 rounded-full bg-primary/5 text-primary text-[11px] font-bold tracking-wider uppercase">
                      {item.category}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center text-primary group-hover:from-secondary group-hover:to-secondary/90 group-hover:text-white group-hover:scale-110 shadow-sm transition-all duration-500">
                      <Icon className="w-5 h-5 transition-transform duration-500 group-hover:rotate-6" />
                    </div>
                  </div>

                  {/* Content Details */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-extrabold text-primary tracking-tight leading-snug group-hover:text-secondary transition-colors duration-300">
                      {item.title}
                    </h3>
                    <div className="text-secondary text-xs font-bold uppercase tracking-widest">
                      {item.subtitle}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed pt-1">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Footer Deco line */}
                <div className="relative mt-8 pt-4 border-t border-gray-100/80 flex items-center justify-between text-xs text-gray-400 group-hover:text-secondary transition-colors duration-300">
                  <span className="font-semibold tracking-wider uppercase">Verified Standard</span>
                  <div className="w-5 h-[2px] bg-gray-200 group-hover:bg-secondary group-hover:w-8 transition-all duration-500" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

