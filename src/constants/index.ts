// Brand Colors
export const COLORS = {
  primary: {
    DEFAULT: '#022650',
    50: '#e6eef6',
    100: '#ccdced',
    200: '#99b9db',
    300: '#6696c9',
    400: '#3373b7',
    500: '#0250a0',
    600: '#02407a',
    700: '#022650',
    800: '#021d3d',
    900: '#01142a',
  },
  secondary: {
    DEFAULT: '#F26C13',
    50: '#fef7ed',
    100: '#fdeedb',
    200: '#fcddb7',
    300: '#fbcc93',
    400: '#f9a34d',
    500: '#F26C13',
    600: '#c2570f',
    700: '#91420b',
    800: '#612c08',
    900: '#301704',
  },
} as const;

// Company Information
export const COMPANY = {
  name: 'TOP TRADE LOGISTICS LTD',
  shortName: 'TTL',
  tagline: 'Excellence Since 1995',
  founded: 1995,
  description: "Saudi Arabia's premier diversified conglomerate operating across Trading, Logistics, Real Estate, Mining, Manufacturing, Contracting, and IT Solutions.",
  headquarters: 'Riyadh, Saudi Arabia',
  employees: '500+',
  website: 'https://toptradelogistics.com',
  email: 'info@toptradelogistics.com',
  phone: '+966 11 123 4567',
} as const;

// Navigation Items
export const NAV_ITEMS = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#about' },
  { name: 'Sectors', href: '#sectors' },
  { name: 'Group Companies', href: '#subsidiaries' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
] as const;

// Working Hours
export const WORKING_HOURS = {
  days: 'Sunday - Thursday',
  hours: '8:00 AM - 6:00 PM',
} as const;

// Social Links
export const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: '#', icon: 'linkedin' },
  { name: 'Twitter', href: '#', icon: 'twitter' },
  { name: 'YouTube', href: '#', icon: 'youtube' },
  { name: 'Instagram', href: '#', icon: 'instagram' },
] as const;
