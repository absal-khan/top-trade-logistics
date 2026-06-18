'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F26C13] to-[#ff8c42] z-[9999] origin-left shadow-[0_0_8px_rgba(242,108,19,0.6)] pointer-events-none"
      style={{ scaleX }}
    />
  );
}
