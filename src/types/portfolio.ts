export interface SocialLinks {
  linkedin: string;
  github: string;
  email: string;
  phone: string;
  website: string;
}

export interface EducationDetails {
  degree: string;
  branch: string;
  university: string;
  location: string;
  status: string;
  graduationYear: string;
  notes: string;
}

export interface TechnicalSkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  status: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  thumbnail: string;
  features: string[];
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface InternshipExperience {
  title: string;
  organization: string;
  type: string;
  duration: string;
  highlights: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  dateLabel: string;
  description: string;
  fileDataUrl?: string;
  fileName?: string;
  fileType?: 'image' | 'pdf';
}

export interface AwardItem {
  id: string;
  title: string;
  period: string;
  featured: boolean;
  description: string;
  highlights: string[];
  fileDataUrl?: string;
  fileName?: string;
  fileType?: 'image' | 'pdf';
}

export interface AchievementHighlight {
  id: string;
  title: string;
  description: string;
}

export interface EventPhotoItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageUrl: string;
  isIllustrative?: boolean;
  objectPosition?: 'top' | 'center' | 'bottom';
}

export interface LeadershipPillar {
  id: string;
  title: string;
  description: string;
}

export interface ResumeFile {
  name: string;
  dataUrl: string;
  mimeType: string;
  updatedAt: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  tagline: string;
  location: string;
  availability: string;
  profilePhoto: string;
  animatedTitles: string[];
  aboutParagraphs: string[];
  careerObjective: string;
  social: SocialLinks;
  education: EducationDetails;
  technicalCategories: TechnicalSkillCategory[];
  softSkills: string[];
  projects: ProjectItem[];
  internship: InternshipExperience;
  certificates: CertificateItem[];
  awards: AwardItem[];
  achievementHighlights: AchievementHighlight[];
  leadershipSummary: string;
  leadershipPillars: LeadershipPillar[];
  eventGallery: EventPhotoItem[];
  resumeFile?: ResumeFile;
}
