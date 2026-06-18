'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Building, Users, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { subsidiaries } from '@/data/subsidiaries';

export function Subsidiaries() {
  return (
    <section id="subsidiaries" className="section-padding bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container-padding mx-auto max-w-7xl relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block px-4 py-1.5 bg-secondary/10 text-secondary text-sm font-semibold rounded-full mb-6">
            Group Companies
          </span>
          <h2 className="text-primary mb-6">
            Powering Growth Through
            <span className="text-gradient block mt-2">Specialized Excellence</span>
          </h2>
          <p className="text-body-lg text-gray-600">
            Three distinct subsidiaries, each a leader in its field, united under the
            TOP TRADE LOGISTICS umbrella to deliver comprehensive solutions.
          </p>
        </motion.div>

        {/* Subsidiaries Cards */}
        <div className="space-y-24">
          {subsidiaries.map((subsidiary, index) => (
            <motion.div
              key={subsidiary.name}
              id={subsidiary.name.toLowerCase().replace(/\s+/g, '-')}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={cn(
                "grid lg:grid-cols-2 gap-8 items-center",
                index % 2 === 1 && "lg:flex-row-reverse"
              )}
            >
              {/* Image Column */}
              <div className={cn(
                "relative",
                index % 2 === 1 && "lg:order-2"
              )}>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                  <div className="aspect-[4/3]">
                    <Image
                      src={subsidiary.image}
                      alt={subsidiary.name}
                      width={800}
                      height={600}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-70",
                    subsidiary.color
                  )} />

                  {/* Logo Badge */}
                  <div className="absolute top-6 left-6 w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center shadow-xl border border-white/30">
                    <span className="text-3xl font-bold text-white">{subsidiary.logo}</span>
                  </div>

                  {/* Stats Bar */}
                  <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-xl p-6 border-t border-white/20">
                    <div className="flex justify-around">
                      {subsidiary.stats.map((stat) => (
                        <div key={stat.label} className="text-center">
                          <div className="text-xl font-bold text-white">{stat.value}</div>
                          <div className="text-xs text-white/80">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className={cn(
                  "absolute -z-10 w-full h-full rounded-3xl",
                  subsidiary.accentColor,
                  index % 2 === 0 ? "-rotate-3" : "rotate-3"
                )} />
              </div>

              {/* Content Column */}
              <div className={cn(
                "space-y-6",
                index % 2 === 1 && "lg:order-1"
              )}>
                <div>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-sm font-semibold text-secondary">{subsidiary.tagline}</span>
                  </div>
                  <h3 className="text-primary">{subsidiary.name}</h3>
                </div>

                <p className="text-gray-600 text-body-lg">
                  {subsidiary.description}
                </p>

                {/* Highlights */}
                <div className="grid grid-cols-2 gap-3">
                  {subsidiary.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <div className={cn("w-2 h-2 rounded-full", subsidiary.accentColor.replace('text-', 'bg-'))} />
                      {highlight}
                    </div>
                  ))}
                </div>

                {/* Learn More Link */}
                <motion.a
                  href="#"
                  className="btn-primary inline-flex"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Visit {subsidiary.name}
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 text-center"
        >
          <div className="inline-flex items-center gap-4 p-2 bg-gray-100 rounded-full">
            <div className="flex items-center gap-2 px-4 py-2">
              <Building className="w-5 h-5 text-primary" />
              <span className="text-sm text-gray-600">3 Subsidiaries</span>
            </div>
            <div className="w-px h-6 bg-gray-300" />
            <div className="flex items-center gap-2 px-4 py-2">
              <Users className="w-5 h-5 text-primary" />
              <span className="text-sm text-gray-600">500+ Employees</span>
            </div>
            <div className="w-px h-6 bg-gray-300" />
            <div className="flex items-center gap-2 px-4 py-2">
              <TrendingUp className="w-5 h-5 text-secondary" />
              <span className="text-sm text-gray-600">Growing Together</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
