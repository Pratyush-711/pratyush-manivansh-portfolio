export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  techStack: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  category: 'Full Stack' | 'Java' | 'Frontend' | 'All';
  demoMock?: {
    type: 'terminal' | 'chat' | 'dashboard' | 'widget';
    data: any;
  };
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  bullets: string[];
  certificateUrl?: string;
  skillsAcquired: string[];
}

export interface SkillCategory {
  id: string;
  icon: string;
  title: string;
  skills: { name: string; level: number; info?: string }[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  badgeColor: string;
  iconName: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  metric?: string;
  iconName: string;
}

export interface GithubStat {
  totalCommits: number;
  prCount: number;
  issuesClosed: number;
  starsGained: number;
  languages: { name: string; percentage: number; color: string }[];
  activeRepos: { name: string; description: string; stars: number; forks: number; language: string; url: string }[];
}
