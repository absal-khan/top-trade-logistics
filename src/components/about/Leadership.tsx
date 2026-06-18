'use client';

import { motion } from 'framer-motion';
import { Linkedin, Mail } from 'lucide-react';
import Image from 'next/image';

const leadership = [
  {
    name: 'Mohammed Al-Rashid',
    role: 'Chief Executive Officer',
    bio: 'Over 30 years of experience in diversified business operations across the Middle East.',
    image: 'https://images.pexels.com/photo-2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Ahmed Al-Fahad',
    role: 'Chief Operations Officer',
    bio: 'Leading operational excellence across all seven business sectors since 2010.',
    image: 'https://images.pexels.com/photo-2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Fatima Al-Hassan',
    role: 'Chief Financial Officer',
    bio: 'International finance expertise driving sustainable growth and profitability.',
    image: 'https://images.pexels.com/photo-774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Khalid Al-Saud',
    role: 'Chief Strategy Officer',
    bio: 'Architecting Vision 2030 alignment and strategic partnerships.',
    image: 'https://images.pexels.com/photo-1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

const partners = [
  { name: 'Aramco', logo: 'Aramco' },
  { name: 'SABIC', logo: 'SABIC' },
  { name: 'SAMA', logo: 'SAMA' },
  { name: 'Zain', logo: 'Zain' },
  { name: 'STC', logo: 'STC' },
  { name: 'Almarai', logo: 'Almarai' },
];

export function Leadership() {
  return (
    <section id="leadership" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-gray-50 to-transparent" />

      <div className="container-padding mx-auto max-w-7xl relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-badge mb-6">Leadership</span>
          <h2 className="text-primary mb-6">
            Visionary Leaders
            <span className="text-gradient block mt-2">Driving Excellence</span>
          </h2>
          <p className="text-body-lg text-gray-600">
            Meet the exceptional leadership team guiding TOP TRADE LOGISTICS
            towards continued growth and innovation.
          </p>
        </motion.div>

        {/* Leadership Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {leadership.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />

                {/* Social Links */}
                <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-secondary transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-secondary transition-colors">
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-heading-sm text-primary mb-1">{member.name}</h3>
                <div className="text-secondary text-sm font-medium mb-3">{member.role}</div>
                <p className="text-gray-500 text-sm">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h3 className="text-heading-lg text-primary mb-4">Trusted Partners & Clients</h3>
          <p className="text-gray-500 mb-10">Proud to serve industry leaders across Saudi Arabia</p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="h-20 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100 hover:border-secondary/30 hover:shadow-lg hover:bg-white transition-all duration-300 group"
              >
                <span className="text-body-lg font-bold text-gray-300 group-hover:text-primary transition-colors">
                  {partner.logo}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
