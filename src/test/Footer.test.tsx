import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Footer from "@/components/Footer";

const renderFooter = () => {
  return render(
    <BrowserRouter>
      <Footer />
    </BrowserRouter>
  );
};

describe("Footer", () => {
  it("renders the footer with author name", () => {
    renderFooter();
    expect(screen.getByText(/Semir Kahvedžić/)).toBeInTheDocument();
  });

  it("renders Privacy Policy link", () => {
    renderFooter();
    const privacyLink = screen.getByRole("link", { name: /privacy policy/i });
    expect(privacyLink).toBeInTheDocument();
    expect(privacyLink).toHaveAttribute("href", "/privacy-policy");
  });

  it("renders Cookie Policy link", () => {
    renderFooter();
    const cookieLink = screen.getByRole("link", { name: /cookie policy/i });
    expect(cookieLink).toBeInTheDocument();
    expect(cookieLink).toHaveAttribute("href", "/cookie-policy");
  });

  it("displays current year in copyright", () => {
    renderFooter();
    const currentYear = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(currentYear))).toBeInTheDocument();
  });
});
