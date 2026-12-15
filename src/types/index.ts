export interface MeInfo {
  name: string;
  role: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  resume: string;
  headline: string;
  intro: string;
  avatar?: string;
  whatsapp?: string;
  whatsappNumber?: string;
  phone?: string;
}

export interface ExpertiseArea {
  area: string;
  icon?: string;
  description?: string;
  highlight?: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  org: string;
  when: string;
  location?: string;
  type?: string;
  companyUrl?: string;
  skills?: string[];
  points: string[];
}

export interface ProjectItem {
  tag: string;
  title: string;
  stat: string;
  statLabel: string;
  problem: string;
  decision: string;
  why: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  liveUrl?: string;
  githubUrl?: string;
  metricsSummary?: string;
  status?: string;
  statusVariant?: "industrial" | "developing";
  lldPatterns?: string[];
  performance?: string[];
  security?: string[];
  cloudAndInfra?: string[];
}

export interface ApproachItem {
  title: string;
  body: string;
  icon?: string;
  kicker?: string;
  rule?: string;
}

export interface EducationItem {
  name: string;
  org: string;
  when: string;
  website?: string;
  degree?: string;
  details?: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  when: string;
  badgeUrl?: string;
  credentialUrl?: string;
  certificateUrl?: string;
  badgeText?: string;
  skills?: string[];
}

export type NavLink = [label: string, sectionId: string];
