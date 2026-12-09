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
  it("has no invented projects or certifications", () => {
    expect(portfolio.projects).toEqual([]);
    expect(portfolio.certifications).toEqual([]);
    expect(portfolio.skills).toEqual(["[YOUR CURRENT SKILLS]"]);
  });
});