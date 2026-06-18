'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  badge: string;
  title: string;
  gradientTitle?: string;
  description?: string;
  className?: string;
  badgeClassName?: string;
  centered?: boolean;
}

export function SectionHeader({
  badge,
  title,
  gradientTitle,
  description,
  className,
  badgeClassName,
  centered = true,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn(
        "max-w-3xl mb-16",
        centered ? "text-center mx-auto" : "text-left",
        className
      )}
    >
      <span className={cn(
        "section-badge mb-6",
        badgeClassName
      )}>
        {badge}
      </span>
      <h2 className="text-primary mb-6">
        {title}
        {gradientTitle && (
          <span className="text-gradient block mt-2">{gradientTitle}</span>
        )}
      </h2>
      {description && (
        <p className="text-body-lg text-gray-600">
          {description}
        </p>
      )}
    </motion.div>
  );
}
