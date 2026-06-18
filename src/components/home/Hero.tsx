'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Play, Sparkles } from 'lucide-react';
import { COMPANY } from '@/constants';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.pexels.com/photo-3184299/pexels-photo-3184299.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/90" />

        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(242, 108, 19, 0.15) 0%, transparent 50%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.4, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-secondary/40 rounded-full"
            initial={{
              x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1920,
              y: typeof window !== 'undefined' ? Math.random() * window.innerHeight : Math.random() * 1080,
            }}
            animate={{
              y: [null, Math.random() * -500 - 200],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Decorative shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="container-padding mx-auto max-w-7xl relative z-10 pt-32 pb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
            >
              <Sparkles className="w-4 h-4 text-secondary" />
              <span className="text-sm text-white/90 font-medium">Saudi Arabia&apos;s Premier Conglomerate</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-white"
            >
              Excellence Through
              <span className="block mt-2 text-gradient">Innovation</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-body-lg text-white/80 max-w-xl"
            >
              Building tomorrow&apos;s industries today. A diversified powerhouse
              operating across seven strategic sectors driving Saudi Arabia&apos;s Vision 2030.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <a href="#about" className="btn-secondary">
                Discover Our Story
                <ArrowDown className="w-5 h-5" />
              </a>
              <button className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-all hover:-translate-y-1">
                <Play className="w-5 h-5" />
                Watch Video
              </button>
            </motion.div>

            {/* Stats Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10"
            >
              <div>
                <div className="text-4xl md:text-5xl font-bold text-white">28+</div>
                <div className="text-sm text-white/60 mt-1">Years of Excellence</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-white">7</div>
                <div className="text-sm text-white/60 mt-1">Business Sectors</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-white">3</div>
                <div className="text-sm text-white/60 mt-1">Group Companies</div>
              </div>
            </motion.div>
          </div>

          {/* Right Content - Decorative Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hidden lg:block relative"
          >
            <div className="relative">
              <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-secondary/20 rounded-full blur-2xl" />

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center shadow-lg shadow-secondary/30">
                      <span className="text-2xl font-bold text-white">{COMPANY.shortName}</span>
                    </div>
                    <div>
                      <h3 className="text-body-lg font-bold text-white">{COMPANY.name}</h3>
                      <p className="text-sm text-white/60">Established {COMPANY.founded}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {[
                      { label: 'Trading', value: 'Global Leader' },
                      { label: 'Logistics', value: 'Supply Chain Excellence' },
                      { label: 'Real Estate', value: 'Premium Developments' },
                      { label: 'Mining & Manufacturing', value: 'Industrial Pioneer' },
                    ].map((item, i) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1 + i * 0.1 }}
                        className="flex items-center justify-between p-3 rounded-xl bg-white/5"
                      >
                        <span className="text-white/80">{item.label}</span>
                        <span className="text-secondary text-sm font-medium">{item.value}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-white/10">
                    <div className="text-5xl font-bold text-white">
                      SAR <span className="text-gradient">5B+</span>
                    </div>
                    <div className="text-sm text-white/60 mt-1">Annual Revenue</div>
                  </div>
                </div>
              </div>

              {/* Floating decorative elements */}
              <motion.div
                className="absolute -bottom-8 -left-8 w-32 h-32 bg-secondary rounded-2xl flex items-center justify-center shadow-xl shadow-secondary/20"
                animate={{ rotate: [0, 5, 0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                <div className="text-center text-white">
                  <div className="text-3xl font-bold">{COMPANY.employees.replace('+', '')}</div>
                  <div className="text-xs opacity-80">Employees</div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -top-8 -right-8 w-24 h-24 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/20"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <div className="text-center">
                  <div className="text-body-lg font-bold text-white">ISO</div>
                  <div className="text-xs text-secondary">Certified</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-white/60 text-sm">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-secondary rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
