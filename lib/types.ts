export interface Metric {
  label: string;
  value: string;
  change?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  tagline: string;
  problem: string;
  approach: string;
  techStack: {
    frontend: string[];
    backend: string[];
    ai: string[];
    infra: string[];
  };
  challenges: string[];
  results: string[];
  lessonsLearned: string[];
  metrics: Metric[];
  links: {
    github?: string;
    liveDemo?: string;
    paper?: string;
  };
  featured: boolean;
  accentColor?: string;
  year: string;
}

export interface AIStackItem {
  name: string;
  role: string;
  details: string;
  proficiency: "Expert" | "Production" | "Architect";
  codeSnippet?: string;
  highlight?: boolean;
}

export interface AIStackCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  items: AIStackItem[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  category: "Prompt Engineering" | "System Design" | "AI Articles" | "Career & Vision";
  date: string;
  readTime: string;
  content: string;
  tags: string[];
}

export interface TimelineItem {
  id: string;
  type: "education" | "hackathon" | "project" | "internship" | "certification" | "milestone";
  title: string;
  organization: string;
  location?: string;
  period: string;
  description: string;
  highlights: string[];
  badge?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  triggerHint: string;
}

export interface ChatCitation {
  title: string;
  source: string;
  snippet?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  citations?: ChatCitation[];
  isStreaming?: boolean;
  attachedFile?: string;
}
