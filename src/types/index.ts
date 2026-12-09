export interface ProjectMetric {
  label: string;
  value: string;
  change?: string;
}

export interface PipelineStep {
  step: number;
  title: string;
  description: string;
  technicalDetail: string;
  badge?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category:
    | "Machine Learning"
    | "Computer Vision"
    | "NLP & Search"
    | "Intelligent Automation"
    | "Applied AI & RAG"
    | "AI Agents & Backend";
  description: string;
  problem: string;
  solution: string;
  metrics: ProjectMetric[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  pipeline: PipelineStep[];
  keyDecisions: string[];
}

export interface SkillItem {
  name: string;
  proficiency: "Core" | "Hands-on" | "Building With" | "Foundational";
  highlight?: boolean;
}

export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  skills: SkillItem[];
}

export interface StatItem {
  label: string;
  value: string;
  subtext: string;
}

export interface ProfileData {
  name: string;
  handle: string;
  title: string;
  statusText: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  summary: string;
  aboutParagraphs: string[];
  stats: StatItem[];
}
