'use client';

import { motion } from 'framer-motion';
import { Breadcrumbs } from './Breadcrumbs';

interface PageHeroProps {
  title: string;
  subtitle?: string;
}

export function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="relative pt-32 pb-16 bg-primary overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10 bg-grid-pattern" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-radial from-secondary/10 to-transparent opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-radial from-white/5 to-transparent opacity-30 pointer-events-none" />

      {/* Decorative colored bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary" />

      <div className="container-padding mx-auto max-w-7xl relative z-10">
        <div className="space-y-4">
          {/* Breadcrumbs */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Breadcrumbs />
          </motion.div>

          {/* Title and Subtitle */}
          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-white text-display-sm md:text-display-md tracking-tight"
            >
              {title}
            </motion.h1>
            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-white/80 text-body-lg max-w-2xl font-medium"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
