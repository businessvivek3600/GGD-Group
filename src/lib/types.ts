export type ProjectCategory =
  | "Residential Construction"
  | "Commercial Construction"
  | "Building Construction"
  | "Renovation & Remodeling"
  | "Interior & Exterior Work"
  | "Civil Engineering"
  | "Architecture & Planning"
  | "General Contracting";

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  summary: string;
  description: string;
  scope: string[];
  featured: boolean;
  imageUrl: string;
  gallery: string[];
  beforeImageUrl?: string;
  afterImageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  deliverables: string[];
  icon: string;
  imageUrl: string;
  order: number;
  active: boolean;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string;
  projectType: string;
  quote: string;
  published: boolean;
  createdAt: string;
}

export type EnquiryType = "contact" | "estimate";
export type EnquiryStatus = "new" | "in_review" | "quoted" | "closed";

export interface Enquiry {
  id: string;
  type: EnquiryType;
  name: string;
  phone: string;
  email: string;
  service: string;
  location?: string;
  budgetRange?: string;
  timeline?: string;
  message: string;
  status: EnquiryStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SiteContent {
  companyName: string;
  legalName: string;
  tagline: string;
  heroEyebrow: string;
  heroHeadlineLine1: string;
  heroHeadlineLine2: string;
  heroHeadlineAccent: string;
  heroIntro: string;
  heroImage: string;
  aboutHeading: string;
  aboutLead: string;
  aboutBody: string;
  mission: string;
  vision: string;
  safetyCommitment: string;
  qualityCommitment: string;
  aboutImage: string;
  address: string;
  suburbStatePostcode: string;
  country: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string; // E.164 digits without + e.g. 61400000000
  email: string;
  businessHours: string;
  mapEmbedUrl: string;
  abnNote: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  updatedAt: string;
}

export interface DatabaseSchema {
  siteContent: SiteContent;
  services: Service[];
  projects: Project[];
  testimonials: Testimonial[];
  enquiries: Enquiry[];
  adminUsers: AdminUser[];
}
