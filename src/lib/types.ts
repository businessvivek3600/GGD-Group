export type ProjectCategory =
  | "Residential Brickwork"
  | "Commercial Brickwork"
  | "Architectural Brickwork"
  | "Blockwork"
  | "Feature Walls"
  | "Repairs and Restoration";

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  status?: "Completed" | "In Progress" | "Showcase Study";
  materials?: string[];
  summary: string;
  description: string;
  scope: string[];
  featured: boolean;
  isPlaceholder?: boolean;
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
  applications?: string[];
  icon: string;
  imageUrl: string;
  order: number;
  active: boolean;
  note?: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string;
  projectType: string;
  quote: string;
  rating?: number;
  source?: string;
  reviewUrl?: string;
  published: boolean;
  createdAt: string;
}

export type EnquiryType = "contact" | "estimate";
export type EnquiryStatus =
  | "new"
  | "contacted"
  | "in_review"
  | "quoted"
  | "accepted"
  | "declined"
  | "completed"
  | "closed";

export interface Enquiry {
  id: string;
  referenceNumber?: string;
  type: EnquiryType;
  name: string;
  companyName?: string;
  phone: string;
  email: string;
  customerType?: string;
  service: string;
  projectType?: string;
  propertyCategory?: string;
  constructionStage?: string;
  location?: string;
  suburb?: string;
  postcode?: string;
  estimatedArea?: string;
  budgetRange?: string;
  timeline?: string;
  attachments?: string[];
  privacyConsent?: boolean;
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
  whatsappNumber: string;
  email: string;
  businessHours: string;
  mapEmbedUrl: string;
  googleMapsUrl: string;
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
