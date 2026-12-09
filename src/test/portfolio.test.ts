import { describe, expect, it } from "vitest";
import { contactHref, portfolio } from "../lib/portfolio";

describe("Honest portfolio content", () => {
  it("does not turn unfilled contact placeholders into fake links", () => {
    expect(contactHref("[YOUR EMAIL]", "email")).toBeNull();
    expect(contactHref("[YOUR LINKEDIN URL]", "url")).toBeNull();
    expect(contactHref("[YOUR GITHUB URL]", "url")).toBeNull();
  });
  it("allows supplied email and web addresses only", () => {
    expect(contactHref("student@example.com", "email")).toBe("mailto:student@example.com");
    expect(contactHref("https://github.com/student", "url")).toBe("https://github.com/student");
    expect(contactHref("javascript:alert(1)", "url")).toBeNull();
    expect(contactHref("not an email", "email")).toBeNull();
  });
  it("uses only the supplied projects, skills and contact details", () => {
    expect(portfolio.projects.map(p => p.title)).toEqual(["Cyphra: 3D Linux Learning Game", "Phishing City: 3D Cyber Security Game"]);
    expect(portfolio.projects.every(p => !p.url)).toBe(true);
    expect(portfolio.certifications).toEqual([]);
    expect(portfolio.skills).toEqual(["Linux Basics", "CTF Player", "C++ Basics", "Wireshark Basics"]);
    expect(contactHref(portfolio.email, "email")).toBe("mailto:2603654@students.au.edu.pk");
    expect(contactHref(portfolio.github, "url")).toBe("https://github.com/Maryam245-wq");
  });
});
