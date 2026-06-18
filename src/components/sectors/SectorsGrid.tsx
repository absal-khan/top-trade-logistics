'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { sectors, sectorIcons } from '@/data/sectors';

export function Sectors() {
  return (
    <section id="sectors" className="section-padding bg-gray-50 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-30 bg-grid-pattern" />

      <div className="container-padding mx-auto max-w-7xl relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-badge mb-6">Business Sectors</span>
          <h2 className="text-primary mb-6">
            Diversified Portfolio of
            <span className="text-gradient block mt-2">Excellence</span>
          </h2>
          <p className="text-body-lg text-gray-600">
            Seven strategic business verticals, each a leader in its sector,
            united by our commitment to quality and innovation.
          </p>
        </motion.div>

        {/* Sectors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((sector, index) => {
            const IconComponent = sectorIcons[sector.icon];
            return (
              <motion.div
                key={sector.id}
                id={sector.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={sector.image}
                    alt={sector.name}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={cn(
                    "absolute inset-0 bg-gradient-to-t opacity-60",
                    sector.color
                  )} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  {/* Icon Badge */}
                  <div className="absolute top-4 left-4 w-14 h-14 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
                    <IconComponent className="w-7 h-7 text-primary" />
                  </div>

                  {/* Stats Badge */}
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg">
                    <div className="text-body-lg font-bold text-primary">{sector.stats.value}</div>
                    <div className="text-xs text-gray-500">{sector.stats.label}</div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-heading-sm text-primary mb-2">{sector.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{sector.description}</p>
                  <p className="text-gray-500 text-xs leading-relaxed mb-4">{sector.details}</p>

                  <button className="inline-flex items-center gap-2 text-secondary font-semibold text-sm group/btn">
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Hover gradient border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-secondary/20 transition-colors pointer-events-none" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
