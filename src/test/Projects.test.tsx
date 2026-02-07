import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Projects from "@/components/Projects";

describe("Projects", () => {
  it("renders the Projects section heading", () => {
    render(<Projects />);
    expect(screen.getByText("🚀 Projects")).toBeInTheDocument();
  });

  it("renders all project cards", () => {
    render(<Projects />);
    expect(screen.getByText("Roarington Platform")).toBeInTheDocument();
    expect(screen.getByText("Mi-i-La Rent a Car")).toBeInTheDocument();
    expect(screen.getByText("m2indesign - Interior Designer")).toBeInTheDocument();
    expect(screen.getByText("Auto Zürich Car Show")).toBeInTheDocument();
    expect(screen.getByText("Obsphera AI Platform")).toBeInTheDocument();
  });

  it("renders View Project buttons for all projects", () => {
    render(<Projects />);
    const viewProjectButtons = screen.getAllByText("View Project");
    expect(viewProjectButtons).toHaveLength(5);
  });

  it("has correct links for each project", () => {
    render(<Projects />);
    
    const links = screen.getAllByRole("link", { name: /view project/i });
    const expectedUrls = [
      "https://roarington.com/",
      "https://mi-i-la.ba/",
      "https://m2indesign.com/",
      "https://auto-zuerich.ch/",
      "https://www.obsphera.ai/"
    ];
    
    links.forEach((link, index) => {
      expect(link).toHaveAttribute("href", expectedUrls[index]);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  });

  it("displays company badges correctly", () => {
    render(<Projects />);
    expect(screen.getByText("Roarington")).toBeInTheDocument();
    expect(screen.getAllByText("Personal")).toHaveLength(2);
    expect(screen.getAllByText("OVRLAY")).toHaveLength(2);
  });

  it("renders project images with alt text", () => {
    render(<Projects />);
    expect(screen.getByAlt(/Roarington 3D digital showroom/i)).toBeInTheDocument();
    expect(screen.getByAlt(/Mi-i-La Rent a Car/i)).toBeInTheDocument();
    expect(screen.getByAlt(/m2indesign interior design/i)).toBeInTheDocument();
  });
});
