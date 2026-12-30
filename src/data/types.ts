export type Locale = "ko" | "en";

export interface LocalizedText {
  ko: string;
  en: string;
}

export type SolutionCategory =
  | "safety"
  | "smart-x"
  | "security"
  | "data-ai"
  | "network";

export type SolutionIconName =
  | "anchor"
  | "shield-alert"
  | "factory"
  | "lock"
  | "blocks"
  | "database"
  | "brain"
  | "network"
  | "cpu";

export interface ArchitectureNode {
  label: LocalizedText;
  sublabel?: LocalizedText;
  tone?: "blue" | "slate" | "red" | "cyan" | "emerald";
}

export interface ArchitectureLayer {
  title: LocalizedText;
  nodes: ArchitectureNode[];
}

export interface SolutionItem {
  slug: string;
  order: string;
  category: SolutionCategory;
  icon: SolutionIconName;
  title: LocalizedText;
  shortTitle: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  highlights: {
    title: LocalizedText;
    detail: LocalizedText;
  }[];
  applications: LocalizedText[];
  protocolsOrStack: string[];
  architecture: {
    caption: LocalizedText;
    flow: ArchitectureLayer[];
    sideNote?: LocalizedText;
  };
  relatedSlugs: string[];
}

export interface TimelineEvent {
  date: string;
  year: string;
  category: "company" | "rnd" | "partnership" | "milestone";
  title: LocalizedText;
  description: LocalizedText;
  organization?: LocalizedText;
  budget?: LocalizedText;
  period?: string;
}
