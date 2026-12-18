export type ProjectIcon = "tasks" | "system" | "tracker" | "bot";

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  icon: ProjectIcon;
  accent: string;
  /** Скриншоты проекта для галереи (пути от /public). */
  images?: string[];
}

export interface Technology {
  name: string;
  /** simple-icons slug, or null when no official logo exists */
  slug: string | null;
  color: string;
  fallbackIcon?: string;
}

export interface TechCategory {
  title: string;
  items: Technology[];
}

export interface GitHubProfile {
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  followers: number;
  following: number;
  publicRepos: number;
  htmlUrl: string;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionMonth {
  label: string;
  index: number;
}

export interface GitHubActivityData {
  profile: GitHubProfile | null;
  contributions: ContributionDay[];
  totalContributions: number;
  months: ContributionMonth[];
  source: "graphql" | "public-page" | "unavailable";
}
