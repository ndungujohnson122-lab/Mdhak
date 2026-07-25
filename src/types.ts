export interface Project {
  id: string;
  title: string;
  slug: string;
  category: 'commercial' | 'residential' | 'civil' | 'renovation' | 'industrial';
  status: 'completed' | 'ongoing' | 'planning';
  location: string;
  client: string;
  completionYear: string;
  sizeSqFt: number;
  contractValue: string;
  image: string;
  galleryImages: string[];
  description: string;
  features: string[];
  architect: string;
  structuralEngineer: string;
  durationMonths: number;
  sustainabilityRating?: string;
  testimonial?: {
    quote: string;
    author: string;
    title: string;
  };
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image: string;
  keyFeatures: string[];
  typicalTimeline: string;
  standardMaterials: string[];
  capabilities: string[];
}

export interface TimelineMilestone {
  id: string;
  year: string;
  title: string;
  category: 'founding' | 'project' | 'certification' | 'expansion' | 'award';
  description: string;
  impactMetric: string;
  image?: string;
  isCustom?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: 'engineering' | 'sustainability' | 'market-trends' | 'safety' | 'design';
  excerpt: string;
  content: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  readTime: string;
  image: string;
  featured?: boolean;
  tags: string[];
  commentsCount: number;
  isCustom?: boolean;
}

export interface InquiryRequest {
  id: string;
  createdAt: string;
  fullName: string;
  companyName?: string;
  email: string;
  phone: string;
  serviceType: string;
  projectType: string;
  location: string;
  estimatedBudget: string;
  estimatedAreaSqFt: number;
  finishLevel: string;
  preferredStartDate: string;
  details: string;
  status: 'Submitted' | 'Under Review' | 'Consultation Scheduled';
  calculatedCostRange?: { min: number; max: number };
  calculatedMonths?: number;
}

export interface CostEstimateInput {
  projectType: 'residential' | 'commercial' | 'industrial' | 'renovation' | 'civil';
  areaSqFt: number;
  floors: number;
  finishQuality: 'standard' | 'premium' | 'luxury';
  includesInteriorFitout: boolean;
  includesLandscape: boolean;
  locationAccess: 'urban' | 'suburban' | 'remote';
}
