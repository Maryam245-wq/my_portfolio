// Replace these values with your real information. Unfilled contacts stay plain text.
export const portfolio = {
  name: "[YOUR NAME]",
  institution: "[YOUR INSTITUTION NAME]",
  interests: "[YOUR INTERESTS]",
  skills: ["[YOUR CURRENT SKILLS]"],
  projectsPlaceholder: "[YOUR REAL PROJECTS]",
  projects: [] as PortfolioProject[],
  certifications: [] as string[],
  email: "[YOUR EMAIL]",
  linkedin: "[YOUR LINKEDIN URL]",
  github: "[YOUR GITHUB URL]",
};

export interface PortfolioProject {
  title: string;
  description: string;
  tools: string[];
  url?: string;
}

export function contactHref(value: string, kind: "email" | "url"): string | null {
  if (!value || value.includes("[YOUR ")) return null;
  if (kind === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? `mailto:${value}` : null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? value : null;
  } catch {
    return null;
  }
}