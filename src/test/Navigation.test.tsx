import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Navigation from "@/components/Navigation";

const renderNavigation = () => {
  return render(
    <BrowserRouter>
      <Navigation />
    </BrowserRouter>
  );
};

describe("Navigation", () => {
  it("renders the logo", () => {
    renderNavigation();
    expect(screen.getByText("SK")).toBeInTheDocument();
  });

  it("renders all navigation items on desktop", () => {
    renderNavigation();
    expect(screen.getByText("🏠 Home")).toBeInTheDocument();
    expect(screen.getByText("💼 Experience")).toBeInTheDocument();
    expect(screen.getByText("🏆 Certs")).toBeInTheDocument();
    expect(screen.getByText("🚀 Projects")).toBeInTheDocument();
    expect(screen.getByText("📝 Blog")).toBeInTheDocument();
    expect(screen.getByText("🛠️ Services")).toBeInTheDocument();
    expect(screen.getByText("👤 About")).toBeInTheDocument();
    expect(screen.getByText("📬 Contact")).toBeInTheDocument();
  });

  it("renders Book a Call button", () => {
    renderNavigation();
    const bookCallButtons = screen.getAllByText("Book a Call");
    expect(bookCallButtons.length).toBeGreaterThan(0);
  });

  it("has correct cal.com link", () => {
    renderNavigation();
    const bookLinks = screen.getAllByRole("link", { name: /book a call/i });
    bookLinks.forEach(link => {
      expect(link).toHaveAttribute("href", "https://cal.com/semir-kahvedzic-kmfakz");
    });
  });

  it("toggles mobile menu when hamburger is clicked", () => {
    renderNavigation();
    const menuButton = screen.getByLabelText("Open menu");
    fireEvent.click(menuButton);
    
    // After clicking, the close button should be visible
    expect(screen.getByLabelText("Close menu")).toBeInTheDocument();
  });
});
