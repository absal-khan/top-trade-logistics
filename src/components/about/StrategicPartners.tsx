'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { Shield, Cpu, Factory, Truck, HardHat, ExternalLink, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Partner {
  name: string;
  type: string;
  cooperation: string;
  description: string;
  icon: any;
  accentColor: string;
  glowColor: string;
}

const categories = [
  { id: 'strategic', name: 'Strategic Partners', icon: Shield },
  { id: 'technology', name: 'Technology Partners', icon: Cpu },
  { id: 'industrial', name: 'Industrial Partners', icon: Factory },
  { id: 'logistics', name: 'Logistics Partners', icon: Truck },
  { id: 'engineering', name: 'Engineering Partners', icon: HardHat },
];

const partnersData: Record<string, Partner[]> = {
  strategic: [
    {
      name: 'Saudi Aramco',
      type: 'National Energy Partner',
      cooperation: 'Fuels Distribution & Energy Infrastructure',
      description: 'Collaborating on downstream oil and gas logistics supply chains and regional energy transport infrastructure routing.',
      icon: Activity,
      accentColor: '#00a3e0',
      glowColor: 'rgba(0, 163, 224, 0.15)',
    },
    {
      name: 'SABIC',
      type: 'Industrial Petrochemical Partner',
      cooperation: 'Global Chemical Logistics Integration',
      description: 'Providing heavy logistics integration, polymer exports shipping coordination, and manufacturing warehouse storage management.',
      icon: Shield,
      accentColor: '#0066b2',
      glowColor: 'rgba(0, 102, 178, 0.15)',
    },
    {
      name: 'ACWA Power',
      type: 'Utility & Desalination Partner',
      cooperation: 'Renewables Supply Chain Management',
      description: 'Logistics transport planning for massive solar panel arrays, wind turbines, and desalination machinery components.',
      icon: Activity,
      accentColor: '#0284c7',
      glowColor: 'rgba(2, 132, 199, 0.15)',
    },
    {
      name: 'Red Sea Global',
      type: 'Visionary Tourism Developer',
      cooperation: 'Sustainable Logistics & Supply Delivery',
      description: 'Powering zero-emission supply runs and eco-compliant contracting projects within the Red Sea gigaproject boundaries.',
      icon: Shield,
      accentColor: '#0d9488',
      glowColor: 'rgba(13, 148, 136, 0.15)',
    },
    {
      name: 'NEOM',
      type: 'Future Infrastructure Partner',
      cooperation: 'Smart City Smart Logistics System',
      description: 'Pioneering underground freight distribution mechanisms and zero-carbon building aggregate logistics.',
      icon: Activity,
      accentColor: '#c084fc',
      glowColor: 'rgba(192, 132, 252, 0.15)',
    }
  ],
  technology: [
    {
      name: 'Microsoft',
      type: 'Cloud & AI Platform Partner',
      cooperation: 'Azure Cloud Supply Chain Systems',
      description: 'Deploying AI-driven predictive logistics routing and warehousing allocation modeling on the Microsoft Azure Cloud.',
      icon: Cpu,
      accentColor: '#f25022',
      glowColor: 'rgba(242, 80, 34, 0.15)',
    },
    {
      name: 'SAP',
      type: 'Enterprise Systems ERP Partner',
      cooperation: 'Global Supply Chain ERP',
      description: 'Upholding global inventory status dashboards, trade tracking modules, and fleet accounting ledger integrations.',
      icon: Cpu,
      accentColor: '#008fd3',
      glowColor: 'rgba(0, 143, 211, 0.15)',
    },
    {
      name: 'Oracle',
      type: 'Database & Supply Automation',
      cooperation: 'SCM Automation Infrastructure',
      description: 'Implementing autonomous database architectures for container inventory registries and real-time custom clearances.',
      icon: Cpu,
      accentColor: '#f80000',
      glowColor: 'rgba(248, 0, 0, 0.15)',
    },
    {
      name: 'Cisco Systems',
      type: 'Secure Network Infrastructure',
      cooperation: 'Industrial IoT Networks',
      description: 'Deploying Cisco IoT mesh networks across automated warehouse terminals for real-time item tracking sensors.',
      icon: Cpu,
      accentColor: '#00b4d8',
      glowColor: 'rgba(0, 180, 216, 0.15)',
    },
    {
      name: 'Siemens AG',
      type: 'Industrial Automation Systems',
      cooperation: 'Automated Sorting Systems',
      description: 'Integrating PLC industrial controllers and belt sorting automation in our central logistics sorting yards.',
      icon: Cpu,
      accentColor: '#009999',
      glowColor: 'rgba(0, 153, 153, 0.15)',
    }
  ],
  industrial: [
    {
      name: "Ma'aden",
      type: 'Mining & Mineral extraction Partner',
      cooperation: 'Heavy Mining Logistics Routing',
      description: 'Orchestrating the transit of phosphate, copper, and bauxite shipments from remote mining sites to export ports.',
      icon: Factory,
      accentColor: '#9a3412',
      glowColor: 'rgba(154, 52, 18, 0.15)',
    },
    {
      name: 'Basalt JV',
      type: 'Advanced Manufacturing Partner',
      cooperation: 'Aggregate Volcanic fiber distribution',
      description: 'Serving as the sole distributor for basalt volcanic rebar used in highly durable, green infrastructure concrete grids.',
      icon: Factory,
      accentColor: '#4b5563',
      glowColor: 'rgba(75, 85, 99, 0.15)',
    },
    {
      name: 'Gas Express Co.',
      type: 'Liquefied Gas Distribution Partner',
      cooperation: 'Fleet transit safety compliance',
      description: 'Managing secure hazardous logistics transit corridors for liquefied petroleum gas across the Kingdom.',
      icon: Factory,
      accentColor: '#eab308',
      glowColor: 'rgba(234, 179, 8, 0.15)',
    },
    {
      name: 'Saudi Cement',
      type: 'Heavy Materials Industry Partner',
      cooperation: 'Bulk Dry Powder Transport',
      description: 'Upholding heavy logistics dry bulk vehicles supply lanes, supporting local contracting and building projects.',
      icon: Factory,
      accentColor: '#ea580c',
      glowColor: 'rgba(234, 88, 12, 0.15)',
    },
    {
      name: 'Tasnee',
      type: 'Advanced Metallurgy & Petrochemical',
      cooperation: 'Titanium Sponge Logistics',
      description: 'Coordinating high-security air and sea logistics channels for titanium sponge transport from Yanbu plants.',
      icon: Factory,
      accentColor: '#2563eb',
      glowColor: 'rgba(37, 99, 235, 0.15)',
    }
  ],
  logistics: [
    {
      name: 'Mawani Ports',
      type: 'National Maritime Authority',
      cooperation: 'Marine Terminal Clearance Systems',
      description: 'Direct EDI integrations mapping custom records with Saudi ports to execute quick container release clearances.',
      icon: Truck,
      accentColor: '#0284c7',
      glowColor: 'rgba(2, 132, 199, 0.15)',
    },
    {
      name: 'Saudi Post (SPL)',
      type: 'National Courier Infrastructure',
      cooperation: 'Last-Mile Address Mapping',
      description: 'Utilizing national address API feeds to route last-mile parcel logistics drop-offs to commercial doorsteps.',
      icon: Truck,
      accentColor: '#16a34a',
      glowColor: 'rgba(22, 163, 74, 0.15)',
    },
    {
      name: 'DP World',
      type: 'Global Marine Ports Operator',
      cooperation: 'Jeddah Port Transit Operations',
      description: 'Accelerating intermodal container distribution networks linking Islamic Port transshipments with GCC inland terminals.',
      icon: Truck,
      accentColor: '#2563eb',
      glowColor: 'rgba(37, 99, 235, 0.15)',
    },
    {
      name: 'DHL Forwarding',
      type: 'Global Freight Forwarding Partner',
      cooperation: 'Cold Chain Airfreight corridors',
      description: 'Cooperating on multi-temperature vaccine and pharmaceutical air freight corridors at Riyadh Airport.',
      icon: Truck,
      accentColor: '#eab308',
      glowColor: 'rgba(234, 179, 8, 0.15)',
    },
    {
      name: 'Maersk Line',
      type: 'Intercontinental Container Fleet',
      cooperation: 'Maritime Freight Allocations',
      description: 'Securing block-space cargo container vessel allocations on primary trade routes to European & Asian ports.',
      icon: Truck,
      accentColor: '#0ea5e9',
      glowColor: 'rgba(14, 165, 233, 0.15)',
    }
  ],
  engineering: [
    {
      name: 'Bechtel Corp.',
      type: 'Global EPC Contracting Giant',
      cooperation: 'Mining Aggregates Railway design',
      description: 'Designing high-capacity freight railway load structures for aggregates transport from Basalt mines.',
      icon: HardHat,
      accentColor: '#0066b2',
      glowColor: 'rgba(0, 102, 178, 0.15)',
    },
    {
      name: 'Parsons Corp.',
      type: 'Infrastructure Project Management',
      cooperation: 'Smart Logistics Hub Master planning',
      description: 'Project supervision and site planning for the expansion of Riyadh central automated logistics parks.',
      icon: HardHat,
      accentColor: '#ea580c',
      glowColor: 'rgba(234, 88, 12, 0.15)',
    },
    {
      name: 'Jacobs Engineering',
      type: 'Mining & Environment Consultants',
      cooperation: 'Aggregates site feasibility studies',
      description: 'Providing geological structure mapping and water preservation engineering checks at new basalt quarries.',
      icon: HardHat,
      accentColor: '#3b82f6',
      glowColor: 'rgba(59, 130, 246, 0.15)',
    },
    {
      name: 'AECOM',
      type: 'Urban Construction Design',
      cooperation: 'Green Building Logistics design',
      description: 'Coordinating sustainable urban supply-chain layout metrics for smart real estate contractions.',
      icon: HardHat,
      accentColor: '#8b5cf6',
      glowColor: 'rgba(139, 92, 246, 0.15)',
    },
    {
      name: 'Dar Al-Handasah',
      type: 'Regional Design Consultants',
      cooperation: 'Transit depot architecture design',
      description: 'Developing civil blueprints for temperature-controlled warehousing hubs in the Eastern Province.',
      icon: HardHat,
      accentColor: '#10b981',
      glowColor: 'rgba(16, 185, 129, 0.15)',
    }
  ]
};

export function StrategicPartners() {
  const [activeTab, setActiveTab] = useState('strategic');
  const activePartners = partnersData[activeTab] || [];

  // Double partners list to support seamless infinite loop marquee
  const marqueePartners = [...activePartners, ...activePartners];

  return (
    <section id="partners" className="section-padding bg-[#fdfefe] relative overflow-hidden">
      {/* CSS infinite marquee rules */}
      <style>{`
        @keyframes partnersMarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .animate-partners-marquee {
          display: flex;
          width: max-content;
          animation: partnersMarquee 25s linear infinite;
        }
      `}</style>

      {/* Background elegant decoration */}
      <div className="absolute inset-0 opacity-[0.03] bg-grid-pattern pointer-events-none" />
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative animated particles */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-secondary/20 rounded-full animate-ping pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-3 h-3 bg-primary/20 rounded-full animate-pulse pointer-events-none" />

      <div className="container-padding mx-auto max-w-7xl relative z-10">
        <SectionHeader
          badge="Strategic Partners"
          title="Collaborating with"
          gradientTitle="Global Industry Leaders"
          description="We align with elite global partners and government conglomerates across energy, technology, mining, and logistics corridors to fuel Saudi Arabia's Vision 2030."
        />

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-12 max-w-4xl mx-auto">
          {categories.map((cat) => {
            const CatIcon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={cn(
                  "flex items-center gap-2.5 px-5 py-3 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider transition-all duration-300",
                  isActive
                    ? "bg-[#022650] text-white shadow-lg shadow-[#022650]/20 scale-105"
                    : "bg-white/80 text-gray-500 hover:text-[#022650] hover:bg-gray-100/80 border border-gray-200/50"
                )}
              >
                <CatIcon className={cn("w-4 h-4", isActive ? "text-[#F26C13]" : "text-gray-400")} />
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* 1. Infinite Marquee Slider with Fade Effects */}
        <div className="relative mb-16 py-6 border-y border-gray-200/40 bg-gray-50/30 overflow-hidden select-none">
          {/* Left/Right fading overlays */}
          <div className="absolute inset-y-0 left-0 w-20 md:w-36 bg-gradient-to-r from-[#fdfefe] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-20 md:w-36 bg-gradient-to-l from-[#fdfefe] to-transparent z-10 pointer-events-none" />

          {/* Marquee Row */}
          <div className="overflow-hidden">
            <div className="animate-partners-marquee hover:[animation-play-state:paused] flex gap-12 items-center">
              {marqueePartners.map((partner, index) => (
                <div
                  key={`${partner.name}-${index}`}
                  className="flex items-center gap-4 bg-white/70 backdrop-blur-sm px-8 py-4 rounded-2xl border border-gray-100/60 shadow-sm transition-all duration-300 hover:border-secondary/20 group cursor-pointer"
                >
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black"
                    style={{ backgroundColor: partner.accentColor }}
                  >
                    {partner.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-extrabold text-[#022650] tracking-tight group-hover:text-[#F26C13] transition-colors duration-300">
                      {partner.name}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mt-0.5">
                      {partner.type}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Glassmorphic detail cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
          >
            {activePartners.map((partner, index) => {
              const CardIcon = partner.icon;
              return (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className={cn(
                    "group relative rounded-3xl p-8 border border-gray-200/50 bg-white/40 backdrop-blur-md",
                    "shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_-10px_rgba(2,38,80,0.08)]",
                    "transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between overflow-hidden cursor-pointer"
                  )}
                >
                  {/* Accent glow on hover */}
                  <div
                    className="absolute -right-16 -top-16 w-36 h-36 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{ backgroundColor: partner.glowColor }}
                  />

                  <div className="space-y-6 relative z-10">
                    {/* Badge and Icon */}
                    <div className="flex items-center justify-between gap-4">
                      <span className="px-3 py-1 rounded-full bg-primary/5 text-primary text-[10px] font-bold tracking-wider uppercase">
                        {partner.type}
                      </span>
                      <div 
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white group-hover:scale-110 shadow-sm transition-transform duration-500"
                        style={{ backgroundColor: partner.accentColor }}
                      >
                        <CardIcon className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Content text */}
                    <div className="space-y-2">
                      <h3 className="text-xl font-black text-[#022650] tracking-tight leading-snug group-hover:text-[#F26C13] transition-colors">
                        {partner.name}
                      </h3>
                      <div className="text-secondary text-[11px] font-extrabold uppercase tracking-wider">
                        {partner.cooperation}
                      </div>
                      <p className="text-gray-500 text-sm leading-relaxed pt-2">
                        {partner.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom deco area */}
                  <div className="mt-8 pt-4 border-t border-gray-100/85 flex items-center justify-between text-xs text-gray-400 group-hover:text-[#F26C13] transition-colors duration-300">
                    <span className="font-bold tracking-wider uppercase">Joint Venture</span>
                    <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
