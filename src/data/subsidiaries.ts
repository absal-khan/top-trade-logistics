import { Subsidiary } from '@/types';

export const subsidiaries: Subsidiary[] = [
  {
    name: 'Basalt',
    tagline: 'Rock-Solid Foundations',
    description: 'Leading the way in mining and construction materials, Basalt specializes in aggregate production, crushed stone, and industrial minerals. Our quarries across Saudi Arabia supply premium materials for infrastructure and construction projects.',
    logo: 'B',
    image: 'https://images.pexels.com/photo-273022/pexels-photo-273022.jpeg?auto=compress&cs=tinysrgb&w=800',
    stats: [
      { value: '4', label: 'Quarry Operations' },
      { value: '18', label: 'Years Operating' },
      { value: '300+', label: 'Projects Supplied' },
    ],
    highlights: ['Aggregate production', 'Crushed stone', 'Industrial minerals', 'Sustainable extraction'],
    color: 'from-slate-700 to-slate-900',
    accentColor: 'bg-slate-100 text-slate-800',
  },
  {
    name: 'Topview',
    tagline: 'Elevating Real Estate',
    description: 'A premier real estate development company creating iconic residential and commercial properties. Topview transforms skylines with innovative designs, sustainable construction, and premium amenities that redefine modern living.',
    logo: 'TV',
    image: 'https://images.pexels.com/photo-323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
    stats: [
      { value: '2M+', label: 'Sq ft Developed' },
      { value: '15', label: 'Completed Projects' },
      { value: '8', label: 'Active Developments' },
    ],
    highlights: ['Residential towers', 'Commercial spaces', 'Mixed-use developments', 'Smart buildings'],
    color: 'from-primary to-primary/80',
    accentColor: 'bg-primary/10 text-primary',
  },
  {
    name: 'Gas Express',
    tagline: 'Powering Progress',
    description: 'A leading distributor of petroleum products and industrial gases, Gas Express ensures reliable fuel delivery and gas supply across the Kingdom. Our modern fleet and storage facilities guarantee uninterrupted operations for businesses.',
    logo: 'GE',
    image: 'https://images.pexels.com/photo-257700/pexels-photo-257700.jpeg?auto=compress&cs=tinysrgb&w=800',
    stats: [
      { value: '500+', label: 'Business Clients' },
      { value: '150+', label: 'Delivery Fleet' },
      { value: '24/7', label: 'Operations' },
    ],
    highlights: ['Petroleum distribution', 'Industrial gases', 'Fleet management', 'Storage facilities'],
    color: 'from-secondary to-orange-600',
    accentColor: 'bg-secondary/10 text-secondary',
  },
];
