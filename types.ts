
export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  deliverables: string[];
  tools: string[];
  process?: { title: string; desc: string }[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  // Added 'Marketing' and 'Illustration' to cover all 8 service categories
  category: 'Logo' | 'Branding' | 'Social' | 'Web' | 'Motion' | 'Packaging' | 'Marketing' | 'Illustration';
  image: string;
  problem: string;
  solution: string;
  result: string;
}

export interface PricingPackage {
  title: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

export enum AppSection {
  HOME = 'home',
  SERVICES = 'services',
  PORTFOLIO = 'portfolio',
  PROCESS = 'process',
  TOOLS = 'tools',
  PRICING = 'pricing',
  ABOUT = 'about',
  CONTACT = 'contact',
  AI_LAB = 'ai_lab'
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  image?: string;
}
