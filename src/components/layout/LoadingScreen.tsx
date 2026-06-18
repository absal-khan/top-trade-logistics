'use client';

import { motion } from 'framer-motion';

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#022650] overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-[0.03] bg-grid-pattern pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#F26C13]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#022650]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative flex flex-col items-center gap-8 z-10 select-none">
        
        {/* Animated Brand Logo Container */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-24 h-24 flex items-center justify-center"
        >
          {/* Glowing spinning border */}
          <motion.div
            className="absolute inset-0 rounded-2xl border-2 border-transparent border-t-[#F26C13] border-r-[#F26C13]/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          />

          {/* Inner Logo Card with subtle glow */}
          <div className="w-20 h-20 rounded-2xl bg-[#022650] border border-white/15 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(242,108,19,0.15)] relative">
            <motion.span 
              initial={{ letterSpacing: '0.2em', opacity: 0 }}
              animate={{ letterSpacing: '0.05em', opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-2xl font-black text-white tracking-wider"
            >
              TTL
            </motion.span>
            <div className="absolute bottom-2 w-6 h-[2px] bg-[#F26C13] rounded-full" />
          </div>
        </motion.div>

        {/* Text Area */}
        <div className="text-center space-y-2">
          {/* Corporate Title */}
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-white text-sm font-extrabold tracking-[0.25em] uppercase"
          >
            Top Trade Logistics
          </motion.h2>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-white/60 text-xs tracking-wider font-medium italic"
          >
            &ldquo;Driving Excellence Across Industries&rdquo;
          </motion.p>
        </div>

        {/* Loading status bar */}
        <div className="w-40 h-[2px] bg-white/10 rounded-full overflow-hidden relative">
          <motion.div
            className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-[#F26C13] to-[#ff8c42] rounded-full"
            initial={{ left: '-100%', right: '100%' }}
            animate={{
              left: ['-100%', '100%'],
              right: ['100%', '-100%']
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        </div>

      </div>
    </div>
  );
}
