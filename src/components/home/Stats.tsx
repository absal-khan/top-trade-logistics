'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Globe } from 'lucide-react';
import Image from 'next/image';
import { companyStats, companyValues } from '@/data/company';

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [inView, value]);

  return (
    <span className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-bl from-secondary/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-gradient-to-tr from-primary/5 to-transparent" />

      <div className="container-padding mx-auto max-w-7xl relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="section-badge mb-6">About Us</span>
          <h2 className="text-primary mb-6">
            Building Saudi Arabia&apos;s
            <span className="text-gradient block mt-2">Future Today</span>
          </h2>
          <p className="text-body-lg text-gray-600">
            Since 1995, TOP TRADE LOGISTICS LTD has been at the forefront of Saudi Arabia&apos;s
            economic transformation, establishing ourselves as a pillar of diversified excellence
            across multiple industries.
          </p>
        </motion.div>

        {/* Story Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-primary">Our Journey of Excellence</h3>
            <p className="text-gray-600">
              Founded in Riyadh in 1995, TOP TRADE LOGISTICS LTD began as a trading company
              with a vision to diversify and expand. Today, we stand as one of Saudi Arabia&apos;s
              leading conglomerates, operating across seven distinct sectors with a portfolio
              of successful subsidiaries.
            </p>
            <p className="text-gray-600">
              Our growth has been guided by the Kingdom&apos;s Vision 2030, aligning our strategic
              objectives with national priorities. We have invested heavily in infrastructure,
              technology, and human capital to deliver world-class services across all our
              business verticals.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center">
                <Globe className="w-8 h-8 text-primary" />
              </div>
              <div>
                <div className="text-heading-lg text-primary">Vision 2030 Partner</div>
                <div className="text-sm text-gray-500">Committed to national development goals</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden">
              <Image
                src="https://images.pexels.com/photo-3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="TOP TRADE LOGISTICS Team"
                width={800}
                height={600}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="text-heading-xl text-white mb-2">500+ Expert Professionals</div>
                <p className="text-white/80">Driving innovation across all sectors</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-secondary/10 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-2xl -z-10" />
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {companyStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="stat-card group hover-lift"
            >
              <stat.icon className="w-10 h-10 text-secondary mb-4 group-hover:scale-110 transition-transform" />
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={isInView} />
              </div>
              <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {companyValues.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-2xl bg-gray-50 hover:bg-primary hover:shadow-xl transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-xl bg-secondary/10 group-hover:bg-secondary/20 flex items-center justify-center mb-4 transition-colors">
                <value.icon className="w-7 h-7 text-secondary" />
              </div>
              <h4 className="text-heading-sm text-primary group-hover:text-white mb-3 transition-colors">
                {value.title}
              </h4>
              <p className="text-sm text-gray-600 group-hover:text-white/80 transition-colors">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
