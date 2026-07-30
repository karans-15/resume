export type Metric = {
  value: string;
  label: string;
  context: string;
  storyId?: string;
};

export type Story = {
  id: string;
  title: string;
  company: string;
  period: string;
  theme: "AI" | "Systems" | "Platform" | "Research" | "Leadership";
  hook: string;
  problem: string;
  approach: string[];
  outcome: string;
  metrics: { value: string; label: string }[];
  stack: string[];
};

export type TimelineEvent = {
  id: string;
  year: string;
  title: string;
  detail: string;
  /** Firm / org — same key → same timeline color */
  org:
    | "bits"
    | "william"
    | "infosys"
    | "gfactors"
    | "jar"
    | "uber"
    | "atlassian";
};

export type Project = {
  slug: string;
  title: string;
  period: string;
  summary: string;
  bullets: string[];
  tags: string[];
  status?: "live" | "archive" | "coming-soon";
  stack?: string[];
};

export type Experience = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  highlights: string[];
  tags?: string[];
  featured?: boolean;
  storyIds?: string[];
};

export type SkillCategory = {
  name: string;
  items: string[];
};

export type Award = {
  org: string;
  title: string;
  date: string;
  href?: string;
};

export type Education = {
  school: string;
  degree: string;
  location: string;
  start: string;
  end: string;
  details?: string;
};

export type Profile = {
  name: string;
  tagline: string;
  bio: string;
  lastUpdated: string;
  /** Public path under /public, e.g. /profile.jpg */
  avatar: string;
  links: { label: string; href: string }[];
  repoUrl: string;
};
