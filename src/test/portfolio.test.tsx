import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  CertificationsContent,
  EducationCards,
  ProfileIntroduction,
  ProjectsContent,
  SkillsContent,
} from "../routes/index";
import {
  certifications,
  contactHref,
  education,
  profile,
  projects,
  skills,
  type Profile,
} from "../lib/portfolio";

describe("Honest portfolio content", () => {
  it("does not turn unfilled contact placeholders into fake links", () => {
    expect(contactHref("[YOUR EMAIL]", "email")).toBeNull();
    expect(contactHref("[YOUR LINKEDIN URL]", "url")).toBeNull();
    expect(contactHref("[YOUR GITHUB URL]", "url")).toBeNull();
  });

  it("allows supplied email and safe web addresses only", () => {
    expect(contactHref("student@example.com", "email")).toBe("mailto:student@example.com");
    expect(contactHref("https://github.com/student", "url")).toBe("https://github.com/student");
    expect(contactHref("javascript:alert(1)", "url")).toBeNull();
    expect(contactHref("not an email", "email")).toBeNull();
  });

  it("uses the updated email and contains only the Cyphra project", () => {
    expect(profile.email).toBe("maryamsagheer.426@gmail.com");
    expect(projects.map((project) => project.title)).toEqual(["Cyphra: 3D Linux Learning Game"]);
    expect(projects.every((project) => !project.url)).toBe(true);
  });

  it("keeps certifications empty and supplies exactly the four stated skills", () => {
    expect(certifications).toEqual([]);
    expect(skills.map((skill) => skill.name)).toEqual(["Linux Basics", "CTF Player", "C++ Basics", "Wireshark Basics"]);
  });
});

describe("Data-driven portfolio sections", () => {
  it("renders changed profile details in the introduction", () => {
    const changedProfile: Profile = { ...profile, name: "Changed Name", semester: "Changed Semester" };
    render(<ProfileIntroduction details={changedProfile} />);
    expect(screen.getByRole("heading", { level: 1, name: "Changed Name" })).toBeInTheDocument();
    expect(screen.getByText("Changed Semester", { exact: false })).toBeInTheDocument();
  });

  it("renders a second education entry and removes it when the data changes", () => {
    const entries = [
      ...education,
      { program: "Second Program", status: "Example Status", institution: "Example Institution" },
    ];
    const { rerender } = render(<EducationCards entries={entries} />);
    expect(screen.getByRole("heading", { name: "Second Program" })).toBeInTheDocument();
    expect(screen.getByText("Example Institution")).toBeInTheDocument();
    rerender(<EducationCards entries={[education[0]!, { ...entries[1]!, program: "Edited Program" }]} />);
    expect(screen.getByRole("heading", { name: "Edited Program" })).toBeInTheDocument();
    rerender(<EducationCards entries={education} />);
    expect(screen.queryByRole("heading", { name: "Edited Program" })).not.toBeInTheDocument();
  });

  it("renders added, edited, and removed skills with their selected icons", () => {
    const entries = [
      { name: "Added Skill", note: "Added note", icon: "network" as const },
      { name: "Second Skill", icon: "code" as const },
    ];
    const { rerender } = render(<SkillsContent entries={entries} />);
    expect(screen.getByRole("heading", { name: "Added Skill" })).toBeInTheDocument();
    expect(screen.getByText("Added note")).toBeInTheDocument();
    expect(document.querySelector(".skill-icon svg")).toBeInTheDocument();
    rerender(<SkillsContent entries={[{ ...entries[0]!, name: "Edited Skill" }]} />);
    expect(screen.getByRole("heading", { name: "Edited Skill" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Second Skill" })).not.toBeInTheDocument();
    rerender(<SkillsContent entries={[]} />);
    expect(screen.queryByRole("heading", { name: "Edited Skill" })).not.toBeInTheDocument();
  });

  it("renders added projects uniformly and omits links when no URL is supplied", () => {
    const entries = [
      { title: "First Example", description: "Example description", technologies: ["Example tool"] },
      { title: "Second Example", description: "Example description", url: "https://example.com/project" },
    ];
    const { rerender } = render(<ProjectsContent entries={entries} />);
    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(screen.getAllByRole("link", { name: "View project" })).toHaveLength(1);
    expect(screen.getByRole("link", { name: "View project" })).toHaveAttribute("href", "https://example.com/project");
    rerender(<ProjectsContent entries={[{ ...entries[0]!, title: "Edited Project" }]} />);
    expect(screen.getByRole("heading", { name: "Edited Project" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Second Example" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "View project" })).not.toBeInTheDocument();
    rerender(<ProjectsContent entries={[]} />);
    expect(screen.queryByRole("heading", { name: "Edited Project" })).not.toBeInTheDocument();
  });

  it("switches certifications from the empty note to data-driven cards", () => {
    const { rerender } = render(<CertificationsContent entries={[]} />);
    expect(screen.queryAllByRole("article")).toHaveLength(0);
    rerender(<CertificationsContent entries={[{ title: "Example Certification", issuer: "Example Issuer", year: "Example Year" }]} />);
    expect(screen.getByRole("heading", { name: "Example Certification" })).toBeInTheDocument();
    expect(screen.getByText("Example Issuer")).toBeInTheDocument();
    rerender(<CertificationsContent entries={[{ title: "Edited Certification" }]} />);
    expect(screen.getByRole("heading", { name: "Edited Certification" })).toBeInTheDocument();
    rerender(<CertificationsContent entries={[]} />);
    expect(screen.queryByRole("heading", { name: "Edited Certification" })).not.toBeInTheDocument();
  });
});
