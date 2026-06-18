'use client';

import { motion } from 'framer-motion';
import {
  Linkedin,
  Twitter,
  Youtube,
  Instagram,
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  ExternalLink,
} from 'lucide-react';
import { COMPANY, SOCIAL_LINKS } from '@/constants';
import Link from 'next/link';

const navigation = {
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Chairman\'s Message', href: '/chairman-message' },
    { name: 'Corporate Journey', href: '/corporate-journey' },
    { name: 'Awards & Certifications', href: '/awards-certifications' },
    { name: 'Strategic Partners', href: '/strategic-partners' },
    { name: 'Client Testimonials', href: '/testimonials' },
    { name: 'Leadership', href: '/about#leadership' },
    { name: 'Careers', href: '/careers' },
    { name: 'News & Media', href: '/news' },
  ],
  sectors: [
    { name: 'Trading', href: '/business-sectors#trading' },
    { name: 'Logistics', href: '/business-sectors#logistics' },
    { name: 'Real Estate', href: '/business-sectors#real-estate' },
    { name: 'Mining', href: '/business-sectors#mining' },
    { name: 'Manufacturing', href: '/business-sectors#manufacturing' },
    { name: 'Contracting', href: '/business-sectors#contracting' },
    { name: 'IT Solutions', href: '/business-sectors#it-solutions' },
  ],
  subsidiaries: [
    { name: 'Basalt', href: '/group-companies#basalt' },
    { name: 'Topview', href: '/group-companies#topview' },
    { name: 'Gas Express', href: '/group-companies#gas-express' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms-of-use' },
    { name: 'Cookie Policy', href: '/privacy-policy#cookies' },
    { name: 'Compliance', href: '/privacy-policy#compliance' },
  ],
};

const socialIcons = {
  linkedin: Linkedin,
  twitter: Twitter,
  youtube: Youtube,
  instagram: Instagram,
};

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-dots-pattern" />

      {/* Newsletter Section */}
      <div className="relative border-b border-white/10">
        <div className="container-padding mx-auto max-w-7xl py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:flex-row items-center justify-between gap-8"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Stay Updated
              </h3>
              <p className="text-white/60">
                Subscribe to our newsletter for the latest updates and insights.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-secondary focus:outline-none w-full sm:w-80"
              />
              <button className="btn-secondary flex items-center justify-center gap-2 whitespace-nowrap">
                Subscribe
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative container-padding mx-auto max-w-7xl py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center shadow-lg shadow-secondary/30">
                <span className="text-2xl font-bold text-white">{COMPANY.shortName}</span>
              </div>
              <div>
                <div className="text-white font-bold text-lg">{COMPANY.name}</div>
                <div className="text-secondary text-xs tracking-widest uppercase">{COMPANY.tagline}</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
              {COMPANY.description}
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-white/70">
                <MapPin className="w-4 h-4 text-secondary" />
                <span>{COMPANY.headquarters}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/70">
                <Phone className="w-4 h-4 text-secondary" />
                <span>{COMPANY.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/70">
                <Mail className="w-4 h-4 text-secondary" />
                <span>{COMPANY.email}</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} passHref legacyBehavior>
                    <a className="text-sm text-white/60 hover:text-secondary transition-colors">
                      {item.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sectors Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Sectors</h4>
            <ul className="space-y-3">
              {navigation.sectors.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} passHref legacyBehavior>
                    <a className="text-sm text-white/60 hover:text-secondary transition-colors">
                      {item.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Subsidiaries Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Group Companies</h4>
            <ul className="space-y-3">
              {navigation.subsidiaries.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} passHref legacyBehavior>
                    <a className="text-sm text-white/60 hover:text-secondary transition-colors">
                      {item.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} passHref legacyBehavior>
                    <a className="text-sm text-white/60 hover:text-secondary transition-colors">
                      {item.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/10">
        <div className="container-padding mx-auto max-w-7xl py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-white/50 text-center md:text-left">
              © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
            </div>

            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = socialIcons[social.icon as keyof typeof socialIcons];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-secondary flex items-center justify-center transition-colors"
                    aria-label={social.name}
                  >
                    {Icon && <Icon className="w-5 h-5 text-white" />}
                  </a>
                );
              })}
            </div>

            <motion.button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shadow-lg shadow-secondary/30 hover:shadow-xl hover:shadow-secondary/40 transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5 text-white" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
