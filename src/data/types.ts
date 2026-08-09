export type Project = {
  title: string;
  subtitle: string;
  summary: string;
  focus: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  status: string;
  year: string;
  metrics?: string[];
};

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  type: string;
  summary: string;
  featured: boolean;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type EducationItem = {
  program: string;
  institution: string;
  period: string;
};
