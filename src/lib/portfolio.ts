// ============================================================================
// EDITABLE PORTFOLIO CONTENT
// Edit only this file to update the site. No markup changes are needed.
// Remove an entry by deleting its whole { ... } block; add one by copying the
// commented example beneath the relevant array. Empty arrays show a short note.
// ============================================================================

export interface Profile {
  name: string;
  program: string;
  semester: string;
  institution: string;
  interests: string;
  email: string;
  linkedin: string;
  github: string;
}

export interface EducationEntry {
  program: string;
  status: string;
  institution: string;
  details?: string;
}

export type SkillIconKey = "terminal" | "flag" | "code" | "network";

export interface Skill {
  name: string;
  note?: string;
  icon: SkillIconKey;
}

export interface PortfolioProject {
  title: string;
  description: string;
  technologies?: string[];
  url?: string;
}

export interface Certification {
  title: string;
  issuer?: string;
  year?: string;
}

// PROFILE: Change any value between the quotes to update it throughout the site.
// Example field edit: name: "[Name]". Every field works the same way.
export const profile: Profile = {
  name: "Maryam Sagheer",
  program: "BS Cyber Security",
  semester: "First Semester",
  institution: "Air University, Islamabad",
  interests: "Journaling, Computing",
  email: "maryamsagheer.426@gmail.com",
  linkedin: "https://www.linkedin.com/in/maryam-sagheer-0b4562445?utm_source=share_via&utm_content=profile&utm_medium=member",
  github: "https://github.com/Maryam245-wq",
};

// EDUCATION: Add another entry by copying the commented example into the array.
// The details field is optional and can be omitted.
// Example: { program: "[Program name]", status: "[Status]", institution: "[Institution]", details: "[Optional details]" },
export const education: EducationEntry[] = [
  {
    program: "BS Cyber Security",
    status: "First Semester",
    institution: "Air University, Islamabad",
    details: "Building a foundation in cyber security",
  },
];

// SKILLS: Available icon keys are "terminal", "flag", "code", and "network".
// The note field is optional; a general learning note is used when it is omitted.
// Example: { name: "[Skill name]", note: "[Optional short note]", icon: "code" },
export const skills: Skill[] = [
  { name: "Linux Basics", note: "Developing my understanding through coursework and hands-on practice.", icon: "terminal" },
  { name: "CTF Player", note: "Developing my understanding through coursework and hands-on practice.", icon: "flag" },
  { name: "C++ Basics", note: "Developing my understanding through coursework and hands-on practice.", icon: "code" },
  { name: "Wireshark Basics", note: "Developing my understanding through coursework and hands-on practice.", icon: "network" },
  { name: "Networking Fundamentals", note: "Exploring TCP/IP, DNS, HTTP/HTTPS, and packet flow.", icon: "network" },
];

// PROJECTS: technologies and url are optional. A project link appears only when
// a valid http or https URL is supplied. Leave url out when there is no real link.
// Example: { title: "[Project title]", description: "[Short description]", technologies: ["[Tool]"], url: "https://example.com" },
export const projects: PortfolioProject[] = [
  {
    title: "Cyphra: 3D Linux Learning Game",
    description: "A 3D game project built around learning Linux, created as part of my hands-on learning journey.",
    technologies: ["Game project", "Linux learning"],
  },
];

// CERTIFICATIONS: The navigation link appears only when this array has entries.
// Example: { title: "[Certification name]", issuer: "[Optional issuer]", year: "[Optional year]" },
export const certifications: Certification[] = [];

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
