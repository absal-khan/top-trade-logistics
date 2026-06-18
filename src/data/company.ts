import { Stat, Value, ContactInfo, Office } from '@/types';
import { Award, Users, Building, Globe, Target, Shield, TrendingUp, Leaf, Phone, Mail, MapPin, Clock } from 'lucide-react';

export const companyStats: Stat[] = [
  { value: 28, suffix: '+', label: 'Years of Excellence', icon: Award },
  { value: 500, suffix: '+', label: 'Expert Team Members', icon: Users },
  { value: 50, suffix: '+', label: 'Successful Projects', icon: Building },
  { value: 15, suffix: '+', label: 'Countries Served', icon: Globe },
];

export const companyValues: Value[] = [
  {
    icon: Target,
    title: 'Vision',
    description: 'To be the leading diversified conglomerate in the Middle East, driving innovation and sustainable growth across all sectors we operate in.',
  },
  {
    icon: Shield,
    title: 'Integrity',
    description: 'We maintain the highest standards of ethics, transparency, and accountability in all our business dealings and relationships.',
  },
  {
    icon: TrendingUp,
    title: 'Excellence',
    description: 'We continuously strive for operational excellence, delivering superior value to our stakeholders through innovation and efficiency.',
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'Committed to responsible business practices that create lasting positive impact on communities and the environment.',
  },
];

export const contactInfo: ContactInfo[] = [
  {
    icon: MapPin,
    title: 'Head Office',
    details: ['King Fahd Road, Al Olaya District', 'Riyadh, Saudi Arabia 12211'],
  },
  {
    icon: Phone,
    title: 'Phone',
    details: ['+966 11 123 4567', '+966 11 123 4568'],
  },
  {
    icon: Mail,
    title: 'Email',
    details: ['info@toptradelogistics.com', 'sales@toptradelogistics.com'],
  },
  {
    icon: Clock,
    title: 'Working Hours',
    details: ['Sunday - Thursday', '8:00 AM - 6:00 PM'],
  },
];

export const offices: Office[] = [
  { city: 'Riyadh', type: 'Headquarters', address: 'King Fahd Road, Al Olaya' },
  { city: 'Jeddah', type: 'Regional Office', address: 'Prince Mohammed Bin Abdulaziz St' },
  { city: 'Dammam', type: 'Regional Office', address: 'King Abdulaziz Street' },
];
