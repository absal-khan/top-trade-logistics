'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { Calendar, Award, Compass, Globe, BarChart, Activity, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Milestone {
  year: string;
  title: string;
  description: string;
  icon: any;
}

const milestones: Milestone[] = [
  {
    year: '1998',
    title: 'Corporate Foundation',
    description: 'TOP TRADE LOGISTICS LTD was established in Riyadh as a local trading enterprise with a vision to connect domestic markets.',
    icon: Calendar,
  },
  {
    year: '2005',
    title: 'Regional GCC Expansion',
    description: 'Expanded trading and freight forwarding routes by establishing regional branches in Jeddah, Dammam, and across GCC borders.',
    icon: Compass,
  },
  {
    year: '2012',
    title: 'Logistics Division Launch',
    description: 'Inaugurated our dedicated supply chain division, introducing automated warehousing and last-mile logistics fleets.',
    icon: BarChart,
  },
  {
    year: '2018',
    title: 'Mining & Manufacturing Core',
    description: 'Diversified operations by establishing Basalt for mineral quarry extraction and building industrial construction factories.',
    icon: Activity,
  },
  {
    year: '2023',
    title: 'Subsidiaries Consolidation',
    description: 'Restructured the conglomerate under specialized sub-brands, launching Topview for real estate and Gas Express for energy systems.',
    icon: Award,
  },
  {
    year: '2030',
    title: 'Vision 2030 Alignment',
    description: 'Fully integrated operations with Saudi Vision 2030, leveraging smart warehousing, green fleets, and enterprise IT platforms.',
    icon: ShieldCheck,
  },
  {
    year: 'Future',
    title: 'Global Growth & Innovation',
    description: 'Expanding trade routes to European, Asian, and American gateways while pioneering automated logistics technology.',
    icon: Globe,
  }
];

export function CorporateTimeline() {
  return (
    <section id="timeline" className="section-padding bg-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 bg-dots-pattern" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container-padding mx-auto max-w-7xl relative z-10">
        <SectionHeader
          badge="Corporate Journey"
          title="Decades of"
          gradientTitle="Milestones & Excellence"
          description="Explore the evolution of TOP TRADE LOGISTICS LTD, from our local foundation in 1998 to a diversified conglomerate leading the path toward Saudi Arabia's Vision 2030."
        />

        {/* Timeline Container */}
        <div className="relative mt-20">
          {/* Central Connecting Line (Desktop) / Left Line (Mobile) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2">
            {/* Animated glowing line wrapper */}
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="w-full bg-gradient-to-b from-primary via-[#F26C13] to-primary-500 origin-top"
              style={{
                boxShadow: '0 0 8px rgba(242, 108, 19, 0.4)'
              }}
            />
          </div>

          {/* Timeline Nodes */}
          <div className="space-y-16">
            {milestones.map((milestone, index) => {
              const IconComponent = milestone.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={milestone.year}
                  className={cn(
                    "relative flex flex-col md:flex-row items-start md:items-center",
                    isEven ? "md:flex-row-reverse" : ""
                  )}
                >
                  {/* Central Node Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className={cn(
                        "w-9 h-9 rounded-full flex items-center justify-center shadow-lg border-2 border-white",
                        milestone.year === '2030' || milestone.year === 'Future'
                          ? "bg-[#F26C13]"
                          : "bg-primary"
                      )}
                    >
                      <IconComponent className="w-4 h-4 text-white" />
                    </motion.div>
                  </div>

                  {/* Spacer Column for Desktop */}
                  <div className="hidden md:block w-1/2" />

                  {/* Card Content Column */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="w-full md:w-[calc(50%-2rem)] ml-12 md:ml-0 relative group"
                  >
                    {/* Hover glow borders */}
                    <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-[#F26C13]/30 transition-all pointer-events-none" />

                    <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-md group-hover:shadow-xl transition-all duration-500">
                      {/* Accent Header */}
                      <div className="flex items-baseline justify-between mb-4">
                        <span className={cn(
                          "text-display-sm font-bold tracking-tight block",
                          milestone.year === '2030' || milestone.year === 'Future'
                            ? "text-[#F26C13]"
                            : "text-primary"
                        )}>
                          {milestone.year}
                        </span>
                        
                        <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                          Milestone
                        </span>
                      </div>

                      {/* Detail Text */}
                      <h4 className="text-heading-sm text-primary mb-3">{milestone.title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
