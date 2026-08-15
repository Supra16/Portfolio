export type ContactInfo = {
  email: string;
  linkedIn: string;
  github: string;
  resume: string;
  location: string;
};

export type ExperienceEntry = {
  employer: string;
  logo: string;
  role: string;
  location: string;
  dates: string;
  season: string;
  summary: string;
  achievements: string[];
  technologies: string[];
  featuredMetric: string;
};

export type ProjectEntry = {
  title: string;
  description: string;
  technologies: string[];
  highlights: string[];
  repositoryUrl?: string;
  demoUrl?: string;
};

export type SkillGroup = {
  name: "Languages" | "Frameworks" | "Tools";
  description: string;
  skills: string[];
};

export type EducationEntry = {
  institution: string;
  degree: string;
  graduation: string;
  gpa: string;
  coursework: string[];
};

export type LeadershipEntry = {
  organization: string;
  role: string;
  summary: string;
  achievements: string[];
  technologies: string[];
};
