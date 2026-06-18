'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight, Globe, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { COMPANY } from '@/constants';
import { sectors, sectorIcons } from '@/data/sectors';

const navItems = [
  { name: 'Home', href: '/', hasDropdown: false },
  { name: 'About Us', href: '/about', hasDropdown: false },
  { name: 'Business Sectors', href: '/business-sectors', hasDropdown: true, items: sectors },
  { name: 'Group Companies', href: '/group-companies', hasDropdown: false },
  { name: 'Projects', href: '/projects', hasDropdown: false },
  { name: 'Global Presence', href: '/global-presence', hasDropdown: false },
  { name: 'Awards & Certifications', href: '/awards-certifications', hasDropdown: false },
  { name: 'Strategic Partners', href: '/strategic-partners', hasDropdown: false },
  { name: 'Testimonials', href: '/testimonials', hasDropdown: false },
  { name: 'Contact Us', href: '/contact', hasDropdown: false },
];

const globalOffices = [
  { city: 'Riyadh', country: 'Saudi Arabia', type: 'HQ', icon: '🏢' },
  { city: 'Jeddah', country: 'Saudi Arabia', type: 'Regional', icon: '🏛️' },
  { city: 'Dubai', country: 'UAE', type: 'Regional', icon: '🏙️' },
  { city: 'Cairo', country: 'Egypt', type: 'Regional', icon: '🏛️' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Main Navigation */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'bg-[#022650]/98 backdrop-blur-xl shadow-2xl shadow-black/20 py-3'
            : 'bg-transparent py-5'
        )}
      >
        {/* Top Bar - Only visible when scrolled */}
        <AnimatePresence>
          {isScrolled && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="hidden lg:block border-b border-white/10"
            >
              <div className="container-padding mx-auto max-w-7xl flex items-center justify-between py-2">
                <div className="flex items-center gap-6 text-xs text-white/70">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-[#F26C13]" />
                    Riyadh, Saudi Arabia
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-3 h-3 text-[#F26C13]" />
                    +966 11 123 4567
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-white/70" />
                  <span className="text-xs text-white/70">Vision 2030 Partner</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Nav */}
        <nav className="container-padding mx-auto max-w-7xl">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" passHref legacyBehavior>
              <motion.a
                className="flex items-center gap-3 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="relative w-14 h-14 flex items-center justify-center">
                  <div className={cn(
                    "absolute inset-0 rounded-xl transition-all duration-500",
                    isScrolled ? "bg-[#F26C13]" : "bg-white/10"
                  )} />
                  <motion.div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{
                      background: 'linear-gradient(135deg, rgba(242, 108, 19, 0.3) 0%, transparent 100%)'
                    }}
                  />
                  <span className="relative text-2xl font-bold text-white tracking-tight">
                    TTL
                  </span>
                </div>
                <div className="hidden sm:block">
                  <span className={cn(
                    "block text-lg font-bold tracking-tight transition-colors duration-500",
                    "text-white"
                  )}>
                    TOP TRADE LOGISTICS
                  </span>
                  <div className="text-xs tracking-[0.2em] uppercase text-[#F26C13] font-medium">
                    Excellence Since 1995
                  </div>
                </div>
              </motion.a>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link href={item.href} passHref legacyBehavior>
                    <motion.a
                      className={cn(
                        "flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold transition-all duration-300 rounded-xl",
                        "text-white/90 hover:text-white",
                        isScrolled
                          ? "hover:bg-white/10"
                          : "hover:bg-white/5",
                        activeDropdown === item.name && "bg-white/10 text-white"
                      )}
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {item.name}
                      {item.hasDropdown && (
                        <ChevronDown className={cn(
                          "w-4 h-4 transition-transform duration-300",
                          activeDropdown === item.name && "rotate-180"
                        )} />
                      )}
                    </motion.a>
                  </Link>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {item.hasDropdown && activeDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-full left-0 mt-2 w-[420px] bg-white rounded-2xl shadow-2xl shadow-black/20 border border-gray-100 overflow-hidden"
                      >
                        <div className="p-2">
                          {item.items?.map((sector, i) => {
                            const IconComponent = sectorIcons[sector.icon];
                            return (
                              <Link key={sector.id} href={`/business-sectors#${sector.id}`} passHref legacyBehavior>
                                <motion.a
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: i * 0.05, duration: 0.3 }}
                                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-[#022650]/5 transition-all group"
                                >
                                  <div className="w-12 h-12 rounded-xl bg-[#022650]/5 flex items-center justify-center group-hover:bg-[#F26C13]/10 transition-colors">
                                    <IconComponent className="w-6 h-6 text-[#022650] group-hover:text-[#F26C13] transition-colors" />
                                  </div>
                                  <div className="flex-1">
                                    <div className="font-bold text-[#022650] text-sm">{sector.name}</div>
                                    <div className="text-xs text-gray-500 mt-0.5">{sector.description}</div>
                                  </div>
                                  <div className="text-right">
                                    <div className="text-sm font-bold text-[#F26C13]">{sector.stats.value}</div>
                                    <div className="text-[10px] text-gray-400 uppercase tracking-wider">{sector.stats.label}</div>
                                  </div>
                                </motion.a>
                              </Link>
                            );
                          })}
                        </div>
                        <div className="bg-[#022650]/5 p-4 border-t border-gray-100">
                          <Link href="/business-sectors" passHref legacyBehavior>
                            <a className="flex items-center justify-center gap-2 text-sm font-semibold text-[#022650] hover:text-[#F26C13] transition-colors">
                              View All Sectors
                              <ArrowRight className="w-4 h-4" />
                            </a>
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <Link href="/contact" passHref legacyBehavior>
                <motion.a
                  className="group relative inline-flex items-center gap-2 px-6 py-3 bg-[#F26C13] text-white text-sm font-bold rounded-full overflow-hidden shadow-lg shadow-[#F26C13]/30"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-[#F26C13] to-[#ff8c42] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="relative">Get in Touch</span>
                  <ArrowRight className="relative w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.a>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden relative w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center transition-colors hover:bg-white/20"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6 text-white" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Slide Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Slide Menu */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-[#022650] z-50 lg:hidden overflow-hidden"
            >
              {/* Menu Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#F26C13] flex items-center justify-center">
                    <span className="text-xl font-bold text-white">TTL</span>
                  </div>
                  <div>
                    <div className="font-bold text-white">TOP TRADE</div>
                    <div className="text-xs text-[#F26C13]">LOGISTICS</div>
                  </div>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Menu Items */}
              <div className="p-4 overflow-y-auto h-[calc(100%-180px)]">
                <div className="space-y-1">
                  {navItems.map((item, index) => (
                    <div key={item.name}>
                      {item.hasDropdown ? (
                        <div>
                          <button
                            onClick={() => setExpandedMobileItem(
                              expandedMobileItem === item.name ? null : item.name
                            )}
                            className={cn(
                              "w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-left transition-all duration-300",
                              expandedMobileItem === item.name
                                ? "bg-[#F26C13]/20 text-[#F26C13]"
                                : "text-white/90 hover:bg-white/10"
                            )}
                          >
                            <span className="font-semibold">{item.name}</span>
                            <motion.div
                              animate={{ rotate: expandedMobileItem === item.name ? 180 : 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <ChevronDown className="w-5 h-5" />
                            </motion.div>
                          </button>
                          <AnimatePresence>
                            {expandedMobileItem === item.name && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden ml-4"
                              >
                                <div className="py-2 space-y-1">
                                  {item.items?.map((sector, i) => {
                                    const IconComponent = sectorIcons[sector.icon];
                                    return (
                                      <Link key={sector.id} href={`/business-sectors#${sector.id}`} passHref legacyBehavior>
                                        <motion.a
                                          initial={{ opacity: 0, x: -20 }}
                                          animate={{ opacity: 1, x: 0 }}
                                          transition={{ delay: i * 0.05 }}
                                          onClick={() => setIsMobileMenuOpen(false)}
                                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-colors"
                                        >
                                          <IconComponent className="w-5 h-5 text-[#F26C13]" />
                                          <span className="text-white/80 text-sm">{sector.name}</span>
                                        </motion.a>
                                      </Link>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link href={item.href} passHref legacyBehavior>
                          <motion.a
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.03 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block px-4 py-3.5 rounded-xl text-white/90 font-semibold hover:bg-white/10 transition-colors"
                          >
                            {item.name}
                          </motion.a>
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Menu Footer */}
              <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/10 bg-[#022650]">
                <Link href="/contact" passHref legacyBehavior>
                  <a
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#F26C13] text-white font-bold rounded-xl shadow-lg"
                  >
                    Get in Touch
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </Link>
                <div className="flex items-center justify-center gap-2 mt-4 text-xs text-white/50">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Vision 2030 Partner</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
