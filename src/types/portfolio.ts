export interface SocialLinks {
  github?: string;
  instagram?: string;
  linkedin?: string;
  email?: string;
  phone?: string;
  website?: string;
  twitter?: string;
  [key: string]: string | undefined;
}

export interface Profile {
  name: string;
  shortName: string;
  tagline: string;
  role: string;
  specialization: string;
  location: string;
  yearsOfExperience: number | string;
  bio: string;
  avatarSvg?: string;
  avatarImage?: string;
  availabilityStatus?: string;
  social: SocialLinks;
}

export interface SkillCategory {
  name: string;
  items: string[];
}

export interface SkillsData {
  categories: SkillCategory[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  role: string;
  year: string;
  link: string;
  github?: string;
  image: string;
  highlight: boolean;
  metrics?: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location?: string;
  score?: string;
  details?: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company?: string;
  avatarColor?: string;
}

export interface PortfolioData {
  profile: Profile;
  skills: SkillsData;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  testimonials: TestimonialItem[];
}
