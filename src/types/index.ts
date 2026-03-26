export interface ProjectFeature {
  icon: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  target: string;
  features: ProjectFeature[];
  tags: string[];
  url: string;
  urlLabel: string;
  accentColor: string;
  featured?: boolean;
  hasFreeCalculator?: boolean;
  freeCalculatorUrl?: string;
  freeCalculatorText?: string;
  pricingPlans?: { name: string; price: string; highlight?: boolean }[];
}

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface TechItem {
  name: string;
  highlight: boolean;
}
