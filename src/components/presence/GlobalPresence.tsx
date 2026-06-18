'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { MapPin, Globe, Shield, Activity, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Hub {
  city: string;
  country: string;
  type: string;
  coordinates: { x: number; y: number };
  details: string;
  isHQ?: boolean;
}

const globalHubs: Hub[] = [
  {
    city: 'Riyadh',
    country: 'Saudi Arabia',
    type: 'Global Headquarters',
    coordinates: { x: 57, y: 52 },
    details: 'TTL Headquarters. Central logistics intelligence center, maritime monitoring operations, and executive leadership.',
    isHQ: true,
  },
  {
    city: 'Dubai',
    country: 'United Arab Emirates',
    type: 'GCC Regional Hub',
    coordinates: { x: 61, y: 53 },
    details: 'Primary GCC distribution complex and multi-modal transit coordination offices.',
    isHQ: false,
  },
  {
    city: 'Cairo',
    country: 'Egypt',
    type: 'North Africa Hub',
    coordinates: { x: 50, y: 49 },
    details: 'Trade liaison office, connecting Middle Eastern hubs with North African supply corridors.',
    isHQ: false,
  },
  {
    city: 'Rotterdam',
    country: 'Netherlands',
    type: 'European Gateway',
    coordinates: { x: 44, y: 32 },
    details: 'Import-export freight handling, EU customs brokerage, and maritime shipment routing.',
    isHQ: false,
  },
  {
    city: 'Shanghai',
    country: 'China',
    type: 'Asia-Pacific Office',
    coordinates: { x: 80, y: 50 },
    details: 'Procurement coordination, Asia-Pacific cargo brokerage, and manufacturing trade logistics.',
    isHQ: false,
  },
  {
    city: 'New York',
    country: 'United States',
    type: 'Americas Hub',
    coordinates: { x: 26, y: 38 },
    details: 'Transatlantic logistics auditing, strategic corporate accounts, and North American trade gateway.',
    isHQ: false,
  }
];

const presenceStats = [
  { label: 'Countries Served', value: '15+', icon: Globe },
  { label: 'Global Offices', value: '6 Hubs', icon: MapPin },
  { label: 'Active Trade Lanes', value: '50+', icon: Activity },
  { label: 'Strategic Partners', value: '100+', icon: Users },
];

export function GlobalPresence() {
  const [selectedHub, setSelectedHub] = useState<Hub>(globalHubs[0]);

  // Coordinates of Riyadh (HQ) to draw connection lines
  const hqCoords = globalHubs.find(h => h.isHQ)!.coordinates;

  return (
    <section id="presence" className="section-padding bg-[#022650] relative overflow-hidden text-white">
      {/* Background patterns & glows */}
      <div className="absolute inset-0 opacity-10 bg-grid-pattern" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#F26C13]/15 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl" />

      <div className="container-padding mx-auto max-w-7xl relative z-10">
        {/* Reusing SectionHeader */}
        <SectionHeader
          badge="Global Presence"
          title="Connecting Saudi Arabia"
          gradientTitle="With The World"
          description="Aligned with Saudi Vision 2030, we operate strategic hubs across three continents to orchestrate global supply chains, trading networks, and developmental operations."
          badgeClassName="bg-white/10 text-white border border-white/20"
        />

        {/* Connection Map & Stats Column */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Animated connection Map */}
          <div className="lg:col-span-8 bg-[#01142a]/60 border border-white/10 rounded-3xl p-6 relative overflow-hidden shadow-2xl backdrop-blur-xl">
            <div className="absolute top-4 left-6">
              <span className="text-xs font-semibold text-[#F26C13] uppercase tracking-widest">Global Logistics Connection Map</span>
              <p className="text-[10px] text-white/50">Click on any hub to view regional details</p>
            </div>

            {/* Stylized Dotted World Map Base */}
            <div className="relative aspect-[16/9] w-full min-h-[300px] select-none bg-dots-pattern rounded-2xl border border-white/5 bg-[#011020]/40 overflow-hidden">
              <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                {/* Connection lines from HQ to other hubs */}
                {globalHubs.map((hub) => {
                  if (hub.isHQ) return null;
                  return (
                    <g key={`line-${hub.city}`}>
                      {/* Glow line */}
                      <motion.line
                        x1={`${hqCoords.x}%`}
                        y1={`${hqCoords.y}%`}
                        x2={`${hub.coordinates.x}%`}
                        y2={`${hub.coordinates.y}%`}
                        stroke="url(#lineGradient)"
                        strokeWidth="1.5"
                        strokeOpacity="0.4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.5, ease: 'easeInOut' }}
                      />
                      {/* Animated dashed line */}
                      <motion.line
                        x1={`${hqCoords.x}%`}
                        y1={`${hqCoords.y}%`}
                        x2={`${hub.coordinates.x}%`}
                        y2={`${hub.coordinates.y}%`}
                        stroke="#F26C13"
                        strokeWidth="1.5"
                        strokeDasharray="4 6"
                        strokeOpacity="0.8"
                        initial={{ strokeDashoffset: 100 }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
                      />
                    </g>
                  );
                })}
                
                {/* Gradients */}
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F26C13" />
                    <stop offset="100%" stopColor="#0250a0" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Hub Dots Placement */}
              {globalHubs.map((hub) => {
                const isSelected = selectedHub.city === hub.city;
                return (
                  <button
                    key={hub.city}
                    onClick={() => setSelectedHub(hub)}
                    style={{ left: `${hub.coordinates.x}%`, top: `${hub.coordinates.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group outline-none"
                  >
                    {/* Ring Pulse */}
                    <span className={cn(
                      "absolute -inset-3 rounded-full opacity-0 scale-50 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300",
                      hub.isHQ ? "bg-white/10" : "bg-[#F26C13]/10"
                    )} />
                    
                    {/* Pulsing Core */}
                    <motion.span
                      animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: hub.isHQ ? 2 : 2.5, repeat: Infinity, ease: 'easeInOut' }}
                      className={cn(
                        "block rounded-full shadow-lg shadow-black/40",
                        hub.isHQ 
                          ? isSelected ? "w-4 h-4 bg-white border-2 border-[#F26C13]" : "w-3.5 h-3.5 bg-white border-2 border-white/30"
                          : isSelected ? "w-3.5 h-3.5 bg-[#F26C13] border-2 border-white" : "w-3 h-3 bg-[#F26C13]/85"
                      )}
                    />

                    {/* Tooltip Label */}
                    <span className={cn(
                      "absolute top-6 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded text-[9px] font-bold tracking-wider uppercase border whitespace-nowrap transition-all duration-300 pointer-events-none shadow-md",
                      isSelected
                        ? "bg-white text-[#022650] border-white scale-100 opacity-100"
                        : "bg-[#01142a]/90 text-white/70 border-white/10 scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-100"
                    )}>
                      {hub.city} {hub.isHQ && '(HQ)'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hub Details Sidebar (Luxurious display) */}
          <div className="lg:col-span-4 space-y-6">
            <motion.div
              key={selectedHub.city}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 relative overflow-hidden backdrop-blur-md shadow-xl"
            >
              {/* Top border decor */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F26C13] to-orange-500" />
              
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-bold text-[#F26C13] tracking-widest uppercase">{selectedHub.type}</span>
                  <h3 className="text-2xl font-bold text-white mt-1">{selectedHub.city}</h3>
                  <p className="text-sm text-white/50">{selectedHub.country}</p>
                </div>
                
                <p className="text-sm text-white/80 leading-relaxed min-h-[80px]">
                  {selectedHub.details}
                </p>

                {selectedHub.isHQ && (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs text-white/90">
                    <Shield className="w-4 h-4 text-[#F26C13]" />
                    Vision 2030 Integrated Command
                  </div>
                )}
              </div>
            </motion.div>

            {/* Micro stats banner */}
            <div className="bg-[#01142a]/40 border border-white/5 rounded-2xl p-4 flex items-center gap-4 text-xs text-white/60">
              <Activity className="w-5 h-5 text-[#F26C13] flex-shrink-0 animate-pulse" />
              <span>Real-time logistics coordination is monitored 24/7/365 from our command center in Riyadh.</span>
            </div>
          </div>
        </div>

        {/* Global Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {presenceStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-colors shadow-lg"
            >
              <stat.icon className="w-8 h-8 text-[#F26C13] mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-white/55 font-medium uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Regional Hub Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#01142a]/70 border border-white/10 rounded-2xl p-8 hover:border-[#F26C13]/30 transition-colors"
          >
            <h4 className="text-lg font-bold text-white mb-3">Middle East (GCC)</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F26C13]" />
                Riyadh, SA (Global Headquarters)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F26C13]" />
                Jeddah, SA (Western Regional Office)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F26C13]" />
                Dammam, SA (Eastern Regional Office)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F26C13]" />
                Dubai, UAE (GCC Distribution Hub)
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-[#01142a]/70 border border-white/10 rounded-2xl p-8 hover:border-[#F26C13]/30 transition-colors"
          >
            <h4 className="text-lg font-bold text-white mb-3">Europe & Americas</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F26C13]" />
                Rotterdam, NL (European Gateway Office)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F26C13]" />
                New York, USA (North American Trade Office)
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#01142a]/70 border border-white/10 rounded-2xl p-8 hover:border-[#F26C13]/30 transition-colors"
          >
            <h4 className="text-lg font-bold text-white mb-3">Asia & North Africa</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F26C13]" />
                Shanghai, CN (Asia-Pacific Logistics Core)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F26C13]" />
                Cairo, EG (North Africa Liaison Office)
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
