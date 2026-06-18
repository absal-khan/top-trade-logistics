import { LucideIcon } from 'lucide-react';

// Icon name type for sector icons
export type IconName = 'Briefcase' | 'Truck' | 'Building2' | 'Mountain' | 'Factory' | 'HardHat' | 'Laptop';

// Navigation Types
export interface NavItem {
  name: string;
  href: string;
  children?: NavItem[];
}

// Sector Types
export interface Sector {
  id: string;
  name: string;
  icon: IconName;
  description: string;
  details: string;
  image: string;
  stats: {
    value: string;
    label: string;
  };
  color: string;
}

// Subsidiary Types
export interface Subsidiary {
  name: string;
  tagline: string;
  description: string;
  logo: string;
  image: string;
  stats: {
    value: string;
    label: string;
  }[];
  highlights: string[];
  color: string;
  accentColor: string;
}

// Team Member Types
export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

// Partner Types
export interface Partner {
  name: string;
  logo: string;
}

// Contact Types
export interface ContactInfo {
  icon: LucideIcon;
  title: string;
  details: string[];
}

// Office Types
export interface Office {
  city: string;
  type: string;
  address: string;
}

// Stats Types
export interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: LucideIcon;
}

// Value Types
export interface Value {
  icon: LucideIcon;
  title: string;
  description: string;
}
