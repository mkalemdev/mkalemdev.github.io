export type ProjectCategoryType =
  | "Backend & API Development"
  | "Python Automation"
  | "Web Scraping & Data Systems"
  | "Full-Time / Remote Role"
  | "Agency Partnership";

export interface SocialLink {
  platform: string;
  url: string;
}

export interface ProfileResponse {
  name: string;
  brand: string;
  tagline: string;
  headline: string;
  subheadline: string;
  primary_role: string;
  positioning_tags: string[];
  location: string;
  availability: string;
  email: string;
  socials: SocialLink[];
  about_heading: string;
  about_paragraphs: string[];
  fiverr_rating_reported: string;
  fiverr_review_count_status: string;
}

export interface ServicePillar {
  id: string;
  title: string;
  summary: string;
  capabilities: string[];
}

export interface ExpertiseGroup {
  category: string;
  skills: string[];
}

export interface ProjectCase {
  id: string;
  title: string;
  category: string;
  summary: string;
  problem_statement: string;
  solution: string;
  technologies: string[];
  key_features: string[];
  pipeline_stages: string[];
  github_url: string | null;
  live_demo_url: string | null;
  verification_status: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  mode: string;
  period_status: string;
  description: string;
}

export interface TestimonialItem {
  client_handle: string;
  country: string;
  excerpt: string;
  role_or_context?: string | null;
  source_url?: string | null;
  verification_note?: string | null;
}

export interface PortfolioData {
  profile: ProfileResponse;
  services: ServicePillar[];
  expertise: ExpertiseGroup[];
  projects: ProjectCase[];
  experience: ExperienceItem[];
  testimonials: TestimonialItem[];
  source: "backend" | "fallback";
}

export interface ContactPayload {
  name: string;
  email: string;
  project_type: ProjectCategoryType;
  budget_range?: string;
  message: string;
  website?: string;
}

export type DeliveryMode = "smtp_sent" | "mailto_fallback_required";

export interface ContactInquiryResponse {
  accepted: boolean;
  delivery_mode: DeliveryMode;
  detail: string;
  mailto_url: string;
}

export interface ContactSubmitResult {
  ok: boolean;
  message: string;
  mailtoUrl: string;
  deliveryMode?: DeliveryMode;
}
