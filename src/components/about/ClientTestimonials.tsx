'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { Star, Quote, ChevronLeft, ChevronRight, UserCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  initials: string;
  avatarBg: string;
}

const featuredTestimonial: Testimonial = {
  id: 0,
  name: 'Dr. Faisal Al-Shammari',
  role: 'VP of Supply Chain',
  company: 'Al-Madaen Energy Group',
  quote: "TOP TRADE LOGISTICS LTD has redefined heavy-haul logistics across the Kingdom. During our refinery expansion project, their automated routing systems and flawless coordination of volcanic basalt aggregates reduced shipping delays by 22%. Their team's dedication to quality safety standards makes them an indispensable national asset.",
  rating: 5,
  initials: 'FA',
  avatarBg: 'bg-[#00a3e0]',
};

const carouselTestimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Al-Otaibi',
    role: 'Logistics Director',
    company: 'Al-Waha Petrochemicals',
    quote: "Orchestrating our polymer export logistics pipelines requires high-volume compliance. TTL's temperature-controlled warehousing yards and direct port authority clearances have made them our most trusted logistics advisor in the GCC.",
    rating: 5,
    initials: 'SO',
    avatarBg: 'bg-[#0066b2]',
  },
  {
    id: 2,
    name: 'Marcus Vance',
    role: 'Director of Infrastructure',
    company: 'Horizon Green Developments',
    quote: "Sustainable development is the heart of our tourism projects. TTL's implementation of zero-emission logistics corridors and carbon-neutral cargo handling aligned perfectly with our ecological charter.",
    rating: 5,
    initials: 'MV',
    avatarBg: 'bg-[#0d9488]',
  },
  {
    id: 3,
    name: 'Eng. Khaled Al-Ghamdi',
    role: 'Head of Logistics Development',
    company: 'Desert Power Renewables',
    quote: "Transporting heavy wind turbine towers and solar array components across rough terrain demands meticulous engineering. TTL's execution was zero-harm, highly professional, and strictly on schedule.",
    rating: 5,
    initials: 'KG',
    avatarBg: 'bg-[#0284c7]',
  },
  {
    id: 4,
    name: 'Al-Jauhara Al-Sudairy',
    role: 'General Manager',
    company: 'Express Gas Logistics',
    quote: "Fleet safety is paramount when moving liquefied gas aggregate payloads. TOP TRADE LOGISTICS maintains rigorous standards, offering us unparalleled security and real-time tracking across all Saudi highways.",
    rating: 5,
    initials: 'AS',
    avatarBg: 'bg-[#ea580c]',
  }
];

export function ClientTestimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoplayTimer = useRef<NodeJS.Timeout | null>(null);

  const totalSlides = carouselTestimonials.length;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Autoplay Logic
  useEffect(() => {
    if (!isPaused) {
      autoplayTimer.current = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => {
      if (autoplayTimer.current) {
        clearInterval(autoplayTimer.current);
      }
    };
  }, [isPaused, nextSlide]);

  return (
    <section id="testimonials" className="section-padding bg-[#fafbfd] relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.03] bg-grid-pattern pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Floating glow particle */}
      <div className="absolute top-12 right-12 w-2.5 h-2.5 bg-[#F26C13]/25 rounded-full animate-ping pointer-events-none" />
      <div className="absolute bottom-12 left-12 w-3 h-3 bg-[#022650]/15 rounded-full animate-pulse pointer-events-none" />

      <div className="container-padding mx-auto max-w-7xl relative z-10">
        <SectionHeader
          badge="Client Testimonials"
          title="Endorsed by Saudi Arabia's"
          gradientTitle="Industrial Leaders"
          description="We are privileged to manage supply chains, infrastructure logistics, and corporate services for the Kingdom's flagship industrial operations."
        />

        {/* Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* 1. Featured Testimonial (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between p-8 md:p-10 rounded-3xl border border-gray-200 bg-white shadow-xl relative overflow-hidden"
          >
            {/* Soft Gradient Accent Glow */}
            <div className="absolute -right-12 -top-12 w-36 h-36 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <Quote className="w-10 h-10 text-secondary" />
                <div className="flex gap-1 text-amber-400">
                  {[...Array(featuredTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </div>

              <blockquote className="text-[#022650] text-lg font-bold leading-relaxed tracking-tight">
                &ldquo;{featuredTestimonial.quote}&rdquo;
              </blockquote>
            </div>

            {/* Client Signature & Avatar row */}
            <div className="relative z-10 mt-8 pt-6 border-t border-gray-100 flex items-center gap-4">
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white font-extrabold text-lg shadow-md", featuredTestimonial.avatarBg)}>
                {featuredTestimonial.initials}
              </div>
              <div>
                <div className="font-extrabold text-[#022650] text-base leading-tight">
                  {featuredTestimonial.name}
                </div>
                <div className="text-secondary text-xs font-bold uppercase tracking-wider mt-0.5">
                  {featuredTestimonial.role}
                </div>
                <div className="text-gray-400 text-xs mt-0.5">
                  {featuredTestimonial.company}
                </div>
              </div>
            </div>
            
            {/* Signature Accent bar */}
            <div className="absolute left-0 bottom-0 right-0 h-[3px] bg-gradient-to-r from-primary via-secondary to-primary" />
          </motion.div>

          {/* 2. Interactive Auto-playing Carousel (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-between p-8 md:p-10 rounded-3xl border border-gray-200/50 bg-white/40 backdrop-blur-md shadow-lg relative overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Decorative colored glow blob */}
            <div className="absolute -left-12 -bottom-12 w-36 h-36 bg-secondary/5 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 flex-1 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                      <UserCheck className="w-5 h-5" />
                    </div>
                    <div className="flex gap-1 text-amber-400">
                      {[...Array(carouselTestimonials[currentSlide].rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p className="text-gray-600 text-base md:text-lg leading-relaxed italic">
                    &ldquo;{carouselTestimonials[currentSlide].quote}&rdquo;
                  </p>

                  <div className="pt-6 border-t border-gray-100/60 flex items-center gap-4">
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-white font-extrabold shadow-sm", carouselTestimonials[currentSlide].avatarBg)}>
                      {carouselTestimonials[currentSlide].initials}
                    </div>
                    <div>
                      <div className="font-extrabold text-[#022650] text-sm md:text-base leading-tight">
                        {carouselTestimonials[currentSlide].name}
                      </div>
                      <div className="text-secondary text-[11px] md:text-xs font-bold uppercase tracking-wider mt-0.5">
                        {carouselTestimonials[currentSlide].role}
                      </div>
                      <div className="text-gray-400 text-xs mt-0.5">
                        {carouselTestimonials[currentSlide].company}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Navigation Row */}
            <div className="relative z-10 flex items-center justify-between mt-8 pt-6 border-t border-gray-100/60">
              
              {/* Pagination Dots */}
              <div className="flex gap-2">
                {carouselTestimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all duration-300",
                      currentSlide === index ? "bg-secondary w-6" : "bg-gray-200"
                    )}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Navigation Arrows */}
              <div className="flex gap-2">
                <button
                  onClick={prevSlide}
                  className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-secondary hover:border-secondary/30 hover:scale-105 active:scale-95 transition-all shadow-sm"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-secondary hover:border-secondary/30 hover:scale-105 active:scale-95 transition-all shadow-sm"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
