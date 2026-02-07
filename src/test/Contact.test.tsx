import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Contact from "@/components/Contact";

describe("Contact", () => {
  it("renders the Contact section heading", () => {
    render(<Contact />);
    expect(screen.getByText("📬 Let's Connect")).toBeInTheDocument();
  });

  it("renders email contact link", () => {
    render(<Contact />);
    const emailLink = screen.getByRole("link", { name: /hello@semirkahvedzic.com/i });
    expect(emailLink).toBeInTheDocument();
    expect(emailLink).toHaveAttribute("href", "mailto:hello@semirkahvedzic.com");
  });

  it("renders LinkedIn link", () => {
    render(<Contact />);
    const linkedinLink = screen.getByRole("link", { name: /linkedin/i });
    expect(linkedinLink).toBeInTheDocument();
    expect(linkedinLink).toHaveAttribute("href", expect.stringContaining("linkedin.com"));
  });

  it("renders GitHub link", () => {
    render(<Contact />);
    const githubLink = screen.getByRole("link", { name: /github/i });
    expect(githubLink).toBeInTheDocument();
    expect(githubLink).toHaveAttribute("href", expect.stringContaining("github.com"));
  });

  it("renders Book a Call button", () => {
    render(<Contact />);
    const bookCallLink = screen.getByRole("link", { name: /book a call/i });
    expect(bookCallLink).toBeInTheDocument();
    expect(bookCallLink).toHaveAttribute("href", expect.stringContaining("cal.com"));
  });
});
