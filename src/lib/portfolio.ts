// Replace these values with your real information. Unfilled contacts stay plain text.
export const portfolio = {
  name: "Maryam Sagheer",
  institution: "Air University, Islamabad",
  interests: "Journaling and Computing",
  skills: ["Linux Basics", "CTF Player", "C++ Basics", "Wireshark Basics"],
  projectsPlaceholder: "",
  projects: [
    { title: "Cyphra: 3D Linux Learning Game", description: "A 3D game project built around learning Linux, created as part of my hands-on learning journey.", tools: ["Game project", "Linux learning"] },
    { title: "Phishing City: 3D Cyber Security Game", description: "A 3D game project themed around cyber security and recognising phishing, created while learning the fundamentals.", tools: ["Game project", "Cyber security awareness"] },
  ] as PortfolioProject[],
  certifications: [] as string[],
  email: "2603654@students.au.edu.pk",
  linkedin: "https://www.linkedin.com/in/maryam-sagheer-0b4562445?utm_source=share_via&utm_content=profile&utm_medium=member",
  github: "https://github.com/Maryam245-wq",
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