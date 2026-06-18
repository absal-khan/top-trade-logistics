'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { Quote, Shield, Award, Landmark } from 'lucide-react';

export function ChairmanMessage() {
  return (
    <section id="chairman" className="section-padding bg-gray-50 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-20 bg-grid-pattern" />
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/80 via-transparent to-white/80" />
      
      {/* Glowing accents */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container-padding mx-auto max-w-7xl relative z-10">
        <SectionHeader
          badge="Chairman's Message"
          title="Inspirational Leadership"
          gradientTitle="Guiding Our Journey"
          description="Since 1995, our strategic path has been guided by national pride, operational integrity, and an unyielding commitment to delivering value."
        />

        {/* Split Layout Container */}
        <div className="grid lg:grid-cols-12 gap-12 items-center bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-xl">
          {/* Left Column - Portrait Image */}
          <div className="lg:col-span-5 relative h-[400px] lg:h-[600px] w-full overflow-hidden group">
            <Image
              src="https://images.pexels.com/photo-2287252/pexels-photo-2287252.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Chairman Dr. Abdulaziz Al-Rashid"
              width={600}
              height={800}
              className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-700"
            />
            {/* Dark overlay & accent gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
            <div className="absolute inset-0 border-r border-white/10 hidden lg:block" />

            {/* Orange vertical accent line */}
            <div className="absolute right-0 top-0 bottom-0 w-1 bg-secondary hidden lg:block" />
            {/* Orange horizontal line for mobile */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-secondary lg:hidden" />

            {/* Overlay Info on Image */}
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white space-y-2">
              <div className="text-xs font-bold text-secondary uppercase tracking-widest">TOP TRADE LOGISTICS LTD</div>
              <h4 className="text-xl font-bold">Dr. Abdulaziz Al-Rashid</h4>
              <p className="text-xs text-white/70">Chairman of the Board of Directors</p>
            </div>
          </div>

          {/* Right Column - Chairman Message */}
          <div className="lg:col-span-7 p-8 md:p-12 lg:p-16 space-y-8 relative">
            {/* Floating Quote Icon */}
            <div className="absolute top-6 right-8 text-primary/5 select-none pointer-events-none">
              <Quote className="w-40 h-40 fill-current" />
            </div>

            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-3 text-secondary">
                <Quote className="w-8 h-8 fill-current rotate-180" />
                <span className="text-sm font-semibold tracking-wider uppercase">Message from the Chairman</span>
              </div>

              <h3 className="text-primary text-display-sm tracking-tight leading-tight">
                Pioneering growth in alignment with Saudi Arabia&apos;s
                <span className="text-gradient block mt-1">Vision 2030</span>
              </h3>

              <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
                <p>
                  For over three decades, TOP TRADE LOGISTICS LTD has stood as a pillar of Saudi Arabia&apos;s industrial transformation. What started in 1995 as a trading firm has evolved into a diversified conglomerate operating across seven vital sectors.
                </p>
                <p>
                  Today, our objectives are deeply integrated with the Kingdom&apos;s national strategy. Through our subsidiaries—Basalt in mining extraction, Topview in real estate, and Gas Express in energy systems—we are building local infrastructures that will serve future generations.
                </p>
                <p>
                  We are driven by a commitment to operational excellence, digital transformation, and sustainable practices. As we continue to serve national and global markets, we remain focused on creating shared value for our partners, our employees, and our country.
                </p>
              </div>

              {/* Core Values row */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100 text-center">
                <div className="space-y-1">
                  <Landmark className="w-5 h-5 text-secondary mx-auto" />
                  <div className="text-xs font-bold text-primary">Heritage</div>
                </div>
                <div className="space-y-1">
                  <Shield className="w-5 h-5 text-secondary mx-auto" />
                  <div className="text-xs font-bold text-primary">Integrity</div>
                </div>
                <div className="space-y-1">
                  <Award className="w-5 h-5 text-secondary mx-auto" />
                  <div className="text-xs font-bold text-primary">Excellence</div>
                </div>
              </div>

              {/* Signature Block */}
              <div className="pt-6 flex items-center justify-between flex-wrap gap-4 border-t border-gray-100">
                <div>
                  <div className="text-primary font-bold text-base">Dr. Abdulaziz Al-Rashid</div>
                  <div className="text-xs text-gray-400">Chairman, TOP TRADE LOGISTICS LTD</div>
                </div>
                
                {/* Stylized Handwriting Signature */}
                <div className="relative font-serif text-2xl text-secondary select-none italic tracking-wider pr-4 py-2 border-b border-secondary/20">
                  A. Al-Rashid
                  {/* Decorative line */}
                  <div className="absolute bottom-1 -left-2 right-0 h-px bg-secondary/30 -rotate-3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
