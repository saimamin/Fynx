
import React from 'react';
import { ServiceItem, PortfolioItem, PricingPackage } from './types';
import { 
  PenTool, 
  Layers, 
  Instagram, 
  Megaphone, 
  Layout, 
  Package, 
  Video, 
  Brush 
} from 'lucide-react';

export interface ExtendedServiceItem extends ServiceItem {
  icon: React.ReactNode;
  accent: string;
  glow: string;
}

export const SERVICES: ExtendedServiceItem[] = [
  {
    id: 'logo',
    title: 'Identity Archetypes',
    accent: '#C5A059', 
    glow: 'rgba(197, 160, 89, 0.15)',
    description: 'Timeless, minimal, and memorable logos that define your brand essence.',
    longDescription: "Your logo is the silent ambassador of your brand. We distill your company's entire ethos into a singular, powerful mark through semiotic research and geometric precision.",
    deliverables: ['Primary Logomark', 'Wordmark & Lockups', 'App Icons (Favicons)', 'Monochrome Variants'],
    tools: ['Adobe Illustrator', 'Figma', 'Geometric Grid Systems'],
    icon: <PenTool className="w-6 h-6" />
  },
  {
    id: 'brand',
    title: 'Visual Ecosystems',
    accent: '#D4B982',
    glow: 'rgba(212, 185, 130, 0.15)',
    description: 'Complete visual systems that ensure consistency across every touchpoint.',
    longDescription: 'A true brand identity is a comprehensive visual language that dictates how your brand speaks, looks, and feels across every medium.',
    deliverables: ['Visual Identity Systems', 'Brand Guidelines', 'Typography Selection', 'Color Palette'],
    tools: ['Illustrator', 'InDesign', 'Figma'],
    icon: <Layers className="w-6 h-6" />
  },
  {
    id: 'web',
    title: 'Digital Experience',
    accent: '#A0814D',
    glow: 'rgba(160, 129, 77, 0.15)',
    description: 'User-centric digital experiences that blend aesthetics with functionality.',
    longDescription: 'Your website is your 24/7 flagship store. We design digital experiences that are immersive, intuitive, and conversion-optimized.',
    deliverables: ['Website UI Design', 'Landing Page Optimization', 'Mobile App Design'],
    tools: ['Figma', 'Webflow', 'Framer'],
    icon: <Layout className="w-6 h-6" />
  },
  {
    id: 'motion',
    title: 'Cinematic Motion',
    accent: '#E5E5E5',
    glow: 'rgba(229, 229, 229, 0.1)',
    description: 'Dynamic animation that brings static brands to life.',
    longDescription: 'Motion captures attention where static images fail. We bring your brand to life through kinetic typography and cinematic logo animation.',
    deliverables: ['Logo Animations', 'Explainer Videos', 'Lottie Interactions'],
    tools: ['After Effects', 'Premiere Pro', 'Blender'],
    icon: <Video className="w-6 h-6" />
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Zenith Architect',
    category: 'Logo',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=1000',
    problem: 'Old logo did not reflect the luxury status of the firm.',
    solution: 'Minimalist monogram inspired by brutalist architecture.',
    result: 'Successful re-launch targeting HNW clients.'
  },
  {
    id: 'p2',
    title: 'Nebula Tech',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1625662114997-158862569e2c?auto=format&fit=crop&q=80&w=1000',
    problem: 'Outdated corporate identity failing to attract talent.',
    solution: 'Futuristic, minimal identity system with dynamic gradients.',
    result: '40% increase in recruitment inquiries.'
  },
  {
    id: 'p3',
    title: 'Aero Coffee',
    category: 'Packaging',
    image: 'https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?auto=format&fit=crop&q=80&w=1000',
    problem: 'Generic packaging getting lost on supermarket shelves.',
    solution: 'Bold, high-contrast typography with sustainable finish.',
    result: 'Won Best Packaging 2024.'
  },
  {
    id: 'p4',
    title: 'Flow Finance',
    category: 'Web',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1000',
    problem: 'Complex interface causing high churn rates.',
    solution: 'Streamlined UI/UX with dark mode priority.',
    result: 'User retention increased by 25%.'
  }
];

export const PACKAGES: PricingPackage[] = [
  {
    title: 'Essential',
    price: '$3,500',
    features: ['Core Identity System', 'Visual Standards', 'Primary Collateral', 'Strategic Foundation']
  },
  {
    title: 'Professional',
    price: '$7,500',
    features: ['Comprehensive Ecosystem', 'Global Identity Guidelines', 'Digital Strategy', '15 Templates', 'Concierge Support'],
    isPopular: true
  },
  {
    title: 'Legacy',
    price: '$15,000+',
    features: ['Total Brand Overhaul', 'Executive Strategy Workshop', 'Full Digital Presence', 'Motion Design Library', 'AI Lab Integration']
  }
];
