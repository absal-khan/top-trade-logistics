export interface Project {
  id: string;
  name: string;
  sector: string;
  location: string;
  value: string;
  status: 'completed' | 'in-progress' | 'planned';
  image: string;
  description: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    id: '1',
    name: 'Al Olaya Business Tower',
    sector: 'Real Estate',
    location: 'Riyadh',
    value: '$180M',
    status: 'completed',
    image: 'https://images.pexels.com/photo-323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'A 45-story commercial tower in the heart of Riyadh\'s business district.',
    highlights: ['LEED Gold Certified', 'Smart Building Technology', 'Helipad Facility'],
  },
  {
    id: '2',
    name: 'Jeddah Logistics Hub',
    sector: 'Logistics',
    location: 'Jeddah',
    value: '$95M',
    status: 'completed',
    image: 'https://images.pexels.com/photo-2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'State-of-the-art warehousing and distribution center spanning 500,000 sq ft.',
    highlights: ['Automated Sortation', 'Cold Storage', 'Customs Integration'],
  },
  {
    id: '3',
    name: 'Eastern Province Mining Complex',
    sector: 'Mining',
    location: 'Dammam',
    value: '$250M',
    status: 'in-progress',
    image: 'https://images.pexels.com/photo-273022/pexels-photo-273022.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Integrated mining and processing facility for industrial minerals.',
    highlights: ['Sustainable Extraction', 'Solar Power Integration', 'Water Recycling'],
  },
  {
    id: '4',
    name: 'Digital Transformation Initiative',
    sector: 'IT Solutions',
    location: 'Kingdom-wide',
    value: '$45M',
    status: 'in-progress',
    image: 'https://images.pexels.com/photo-1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Enterprise-wide digital transformation for a major government entity.',
    highlights: ['Cloud Migration', 'AI Integration', 'Cybersecurity'],
  },
  {
    id: '5',
    name: 'Industrial Manufacturing Zone',
    sector: 'Manufacturing',
    location: 'Jubail',
    value: '$320M',
    status: 'planned',
    image: 'https://images.pexels.com/photo-221247/pexels-photo-221247.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'New manufacturing complex for construction materials and industrial goods.',
    highlights: ['Zero Emissions Target', 'Robotics Integration', 'Export Ready'],
  },
  {
    id: '6',
    name: 'Highway Infrastructure Project',
    sector: 'Contracting',
    location: 'Riyadh - Dammam',
    value: '$410M',
    status: 'in-progress',
    image: 'https://images.pexels.com/photo-1216586/pexels-photo-1216586.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Major highway expansion connecting Riyadh to the Eastern Province.',
    highlights: ['Smart Traffic Systems', 'EV Charging Stations', 'Sustainable Materials'],
  },
];

export const projectStats = {
  total: 150,
  completed: 98,
  inProgress: 32,
  planned: 20,
  totalValue: '$2.5B+',
};
