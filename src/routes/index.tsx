import { createFileRoute, useHydrated } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Award,
  BookOpen,
  Code2,
  ExternalLink,
  Flag,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Network,
  Shield,
  Terminal,
  X,
} from "lucide-react";
import {
  certifications,
  contactHref,
  education,
  profile,
  projects,
  skills,
  type Certification,
  type EducationEntry,
  type PortfolioProject,
  type Profile,
  type Skill,
} from "../lib/portfolio";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: `${profile.name} | ${profile.program} Student` },
      {
        name: "description",
        content: `${profile.semester} ${profile.program} student at ${profile.institution}. An honest portfolio of learning and practice.`,
      },
      { property: "og:title", content: `${profile.name} | ${profile.program} Student` },
      {
        property: "og:description",
        content: `${profile.semester} ${profile.program} student at ${profile.institution}. Learning the foundations and building with purpose.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const sections = [
  "Home",
  "About",
  "Education",
  "Skills",
  "Projects",
  ...(certifications.length ? ["Certifications"] : []),
  "Contact",
];

const skillIcons = {
  terminal: Terminal,
  flag: Flag,
  code: Code2,
  network: Network,
};

// Subtle pointer tilt on cards; skipped for reduced motion and touch.
function useTilt() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(hover: hover)").matches) return;
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".tilt"));
    const move = (event: PointerEvent) => {
      const element = event.currentTarget as HTMLElement;
      const bounds = element.getBoundingClientRect();
      element.style.setProperty("--ry", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 8}deg`);
      element.style.setProperty("--rx", `${-((event.clientY - bounds.top) / bounds.height - 0.5) * 8}deg`);
    };
    const leave = (event: PointerEvent) => {
      const element = event.currentTarget as HTMLElement;
      element.style.setProperty("--rx", "0deg");
      element.style.setProperty("--ry", "0deg");
    };
    cards.forEach((card) => {
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
    });
    return () => cards.forEach((card) => {
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", leave);
    });
  }, []);
}

function SectionTitle({ number, label, title, titleId, children }: { number: string; label: string; title: string; titleId?: string; children?: ReactNode }) {
  return (
    <div className="section-heading">
      <p className="eyebrow"><span>{number}</span> {label}</p>
      <h2 id={titleId}>{title}</h2>
      {children && <p className="section-description">{children}</p>}
    </div>
  );
}

function SecurityVisual() {
  return (
    <div className="security-visual tilt" tabIndex={0}>
      <div className="visual-topline"><span>THE FOUNDATION OF SECURITY</span><span aria-hidden="true">01 / 01</span></div>
      <svg viewBox="0 0 420 350" role="img" aria-labelledby="security-title" className="security-svg">
        <title id="security-title">A shield and padlock connected to a network, representing the foundations of cyber security</title>
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <circle className="orbit" cx="210" cy="170" r="130" strokeDasharray="3 8" opacity=".35" />
          <circle cx="210" cy="170" r="101" opacity=".2" />
          <path d="M45 86h61l35 36M45 254h60l42-40M375 86h-59l-35 36M375 254h-59l-42-40M210 21v41M210 278v44" opacity=".55" />
          <path className="shield-3d" d="M210 78c30 23 60 30 81 34v66c0 51-45 78-81 96-36-18-81-45-81-96v-66c21-4 51-11 81-34Z" fill="var(--secondary)" strokeWidth="2" />
          <path d="M210 94c23 17 47 25 65 29v54c0 40-34 64-65 80-31-16-65-40-65-80v-54c18-4 42-12 65-29Z" opacity=".4" />
          <rect x="182" y="157" width="56" height="47" rx="6" fill="var(--background)" strokeWidth="2" />
          <path d="M193 157v-13a17 17 0 0 1 34 0v13" strokeWidth="3" />
          <circle cx="210" cy="177" r="4" fill="currentColor" /><path d="M210 181v8" strokeWidth="3" />
          {[[45, 86], [45, 254], [375, 86], [375, 254], [210, 21], [210, 322]].map(([x, y], index) => (
            <g key={index}><rect x={(x ?? 0) - 8} y={(y ?? 0) - 8} width="16" height="16" rx="3" fill="var(--background)" /><circle cx={x} cy={y} r="2" fill="currentColor" /></g>
          ))}
        </g>
      </svg>
      <div className="visual-bottomline"><span><span className="small-dot" /> CURIOUS MIND. SECURE FUTURE.</span><Terminal size={15} aria-hidden="true" /></div>
    </div>
  );
}

export function ProfileIntroduction({ details }: { details: Profile }) {
  return (
    <div className="hero-copy">
      <p className="student-label"><span className="small-dot" /> A STUDENT. A LEARNER. A WORK IN PROGRESS.</p>
      <p className="hello">Hello, I’m</p>
      <h1>{details.name}</h1>
      <p className="hero-subtitle">{details.program} Student <span>|</span> {details.semester}</p>
      <p className="hero-intro">Learning the foundations.<br />Building with purpose.</p>
      <p className="hero-description">I’m at the beginning of my cyber security journey — developing technical knowledge, asking questions, and learning one step at a time.</p>
      <div className="hero-actions">
        <a href="#projects" className="button button-primary">Explore My Work <ArrowRight size={17} /></a>
        <a href="#contact" className="button button-outline">Contact Me <Mail size={17} /></a>
      </div>
    </div>
  );
}

export function EducationCards({ entries }: { entries: EducationEntry[] }) {
  if (!entries.length) return <p className="empty-note">Education entries will be added here.</p>;
  return (
    <div className="education-list">
      {entries.map((entry, index) => {
        const titleId = `education-${index}`;
        return (
          <article className="education-card tilt" key={`${entry.program}-${entry.institution}-${index}`} tabIndex={0} aria-labelledby={titleId}>
            <div className="icon-tile" aria-hidden="true"><GraduationCap size={31} strokeWidth={1.5} /></div>
            <div className="education-main">
              <span className="card-kicker">EDUCATION ENTRY</span>
              <h3 id={titleId}>{entry.program}</h3>
              <p>{entry.institution}</p>
            </div>
            <div className="semester">
              <span>STATUS</span>
              <strong>{entry.status}</strong>
              {entry.details && <p>{entry.details}</p>}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function SkillsContent({ entries }: { entries: Skill[] }) {
  if (!entries.length) return <p className="empty-note">Skills will be added here as learning continues.</p>;
  return (
    <div className="skills-grid">
      {entries.map((skill, index) => {
        const Icon = skillIcons[skill.icon];
        const titleId = `skill-${index}`;
        return (
          <article className="skill-card tilt" key={`${skill.name}-${index}`} tabIndex={0} aria-labelledby={titleId}>
            <div className="skill-card-top">
              <span className="skill-icon" aria-hidden="true"><Icon size={25} strokeWidth={1.5} /></span>
              <span className="status-tag">Currently learning</span>
            </div>
            <h3 id={titleId}>{skill.name}</h3>
            <p>{skill.note ?? "Developing my understanding through coursework and hands-on practice."}</p>
            <div className="skill-card-bottom"><BookOpen size={15} aria-hidden="true" /> Learning & developing</div>
          </article>
        );
      })}
      <div className="skills-aside">
        <span className="card-kicker">MY APPROACH</span>
        <p>Understand the basics.<br />Put them into practice.<br />Keep asking questions.</p>
        <span>Progress over perfection.</span>
      </div>
    </div>
  );
}

export function ProjectsContent({ entries }: { entries: PortfolioProject[] }) {
  if (!entries.length) {
    return (
      <div className="empty-projects">
        <div className="icon-tile"><Terminal size={28} strokeWidth={1.5} /></div>
        <span className="card-kicker">THE NEXT CHAPTER</span>
        <h3>Good things take practice.</h3>
        <p>Projects coming soon — I am currently building my skills through coursework and practical exercises.</p>
      </div>
    );
  }
  return (
    <div className="projects-grid">
      {entries.map((project, index) => {
        const titleId = `project-${index}`;
        const href = project.url ? contactHref(project.url, "url") : null;
        return (
          <article key={`${project.title}-${index}`} className="project-card tilt" tabIndex={0} aria-labelledby={titleId}>
            <div className="project-visual" aria-hidden="true"><div className="cube"><span /><span /><span /></div></div>
            <h3 id={titleId}>{project.title}</h3>
            <p>{project.description}</p>
            {project.technologies?.length ? (
              <ul className="tool-list" aria-label="Project technologies">{project.technologies.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            ) : null}
            {href && <a href={href} target="_blank" rel="noopener noreferrer">View project <ExternalLink size={16} /></a>}
          </article>
        );
      })}
    </div>
  );
}

export function CertificationsContent({ entries }: { entries: Certification[] }) {
  if (!entries.length) {
    return <p className="cert-note"><GraduationCap size={20} aria-hidden="true" /> Certifications and achievements will be added here as I progress.</p>;
  }
  return (
    <div className="certification-grid">
      {entries.map((entry, index) => {
        const titleId = `certification-${index}`;
        return (
          <article className="certification-card tilt" key={`${entry.title}-${index}`} tabIndex={0} aria-labelledby={titleId}>
            <div className="certification-card-top">
              <span className="skill-icon" aria-hidden="true"><Award size={25} strokeWidth={1.5} /></span>
              {entry.year && <span className="status-tag">{entry.year}</span>}
            </div>
            <h3 id={titleId}>{entry.title}</h3>
            {entry.issuer && <p>{entry.issuer}</p>}
          </article>
        );
      })}
    </div>
  );
}

function Index() {
  const hydrated = useHydrated();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  useTilt();

  useEffect(() => {
    const pageSections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const updateActiveSection = () => {
      const readingLine = window.scrollY + window.innerHeight * 0.35;
      let current = "home";
      for (const section of pageSections) if (section.offsetTop <= readingLine) current = section.id;
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = "contact";
      setActive(current);
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const contactNumber = certifications.length ? "06" : "05";

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container navbar">
          <a href="#home" className="brand" aria-label="Portfolio home" onClick={closeMenu}><Shield size={25} strokeWidth={1.6} /><span>PORTFOLIO<span className="brand-dot">.</span></span></a>
          <button className="menu-toggle" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          <nav id="main-navigation" aria-label="Main navigation" className={menuOpen ? "navigation is-open" : "navigation"} onKeyDown={(event) => { if (event.key === "Escape") { closeMenu(); document.querySelector<HTMLButtonElement>(".menu-toggle")?.focus(); } }}>
            {sections.map((label) => <a key={label} href={`#${label.toLowerCase()}`} aria-current={active === label.toLowerCase() ? "location" : undefined} onClick={closeMenu}>{label}</a>)}
          </nav>
        </div>
      </header>
      <main id="main" aria-busy={!hydrated}>
        <section id="home" className="hero dark-surface">
          <div className="container hero-grid"><ProfileIntroduction details={profile} /><SecurityVisual /></div>
          <div className="container hero-foot"><span>Curiosity is where it begins.</span><a href="#about">GET TO KNOW ME <ArrowDown size={15} /></a></div>
        </section>

        <section id="about" className="section about-section">
          <div className="container about-grid">
            <SectionTitle number="01" label="ABOUT ME" title="A curious mind, a new beginning." />
            <div className="about-copy">
              <p>I’m a <strong>{profile.program} student</strong> in my {profile.semester.toLowerCase()} at {profile.institution}. I’m at the beginning of my academic and technical learning journey, interested in understanding how digital systems work and how we can help keep them secure.</p>
              <p>My interests include <span className="inline-placeholder">{profile.interests}</span>. Through my studies and practical exercises, I’m taking small, intentional steps to build a strong foundation.</p>
              <div className="learning-note"><BookOpen size={20} /><span>Not an expert. A committed learner.</span></div>
            </div>
          </div>
        </section>

        <section id="education" className="section tinted-section">
          <div className="container"><SectionTitle number="02" label="EDUCATION" title="Where my journey starts." /><EducationCards entries={education} /></div>
        </section>

        <section id="skills" className="section">
          <div className="container">
            <SectionTitle number="03" label="TECHNICAL SKILLS" title="Learning, one skill at a time.">These are skills I am currently learning or developing — not areas of professional expertise.</SectionTitle>
            <SkillsContent entries={skills} />
          </div>
        </section>

        <section id="projects" className="section tinted-section">
          <div className="container">
            <SectionTitle number="04" label="PROJECTS" title="Putting learning into practice.">A space for the work I create as my knowledge grows.</SectionTitle>
            <ProjectsContent entries={projects} />
          </div>
        </section>

        <section id="certifications" aria-labelledby="certifications-title" className="section">
          <div className="container">
            {certifications.length ? (
              <SectionTitle number="05" label="CERTIFICATIONS / ACHIEVEMENTS" title="Milestones along the way." titleId="certifications-title" />
            ) : <h2 id="certifications-title" className="sr-only">Certifications and achievements</h2>}
            <CertificationsContent entries={certifications} />
          </div>
        </section>

        <section id="contact" className="section dark-surface contact-section">
          <div className="container contact-grid">
            <div><SectionTitle number={contactNumber} label="CONTACT" title="Let’s connect.">A conversation can be the start of something worth learning. I’d be happy to connect with classmates, instructors, and others interested in cyber security.</SectionTitle></div>
            <div className="contact-list">
              {[
                { label: "Email", value: profile.email, kind: "email" as const, icon: Mail },
                { label: "LinkedIn", value: profile.linkedin, kind: "url" as const, icon: Linkedin },
                { label: "GitHub", value: profile.github, kind: "url" as const, icon: Github },
              ].map(({ label, value, kind, icon: Icon }) => {
                const href = contactHref(value, kind);
                const content = <><Icon size={22} strokeWidth={1.5} /><div><span>{label}</span><strong>{value}</strong></div>{href && <ArrowRight size={20} />}</>;
                return href ? <a className="contact-item" key={label} href={href} {...(kind === "url" ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{content}</a> : <div className="contact-item" key={label}>{content}</div>;
              })}
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer dark-surface"><div className="container footer-row"><p>© {profile.name} <span>·</span> Learning. Growing. Moving forward.</p><a className="back-to-top" href="#home">Back to top <ArrowUp size={17} /></a></div></footer>
    </>
  );
}
