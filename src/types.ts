export interface FeatureType {
  id: string;
  badge: string;
  title: string;
  description: string;
  details: string[];
  metric: string;
  metricLabel: string;
}

export interface PlanType {
  id: string;
  name: string;
  description: string;
  priceMonthly: number;
  priceAnnual: number;
  features: string[];
  cta: string;
  badge?: string;
  popular?: boolean;
}

export interface TestimonialType {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  text: string;
  avatarLetter: string;
  avatarBg: string;
}

export interface FAQType {
  id: string;
  question: string;
  answer: string;
  category: string;
}
