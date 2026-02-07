import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import App from "@/App";

describe("App", () => {
  it("renders without crashing", async () => {
    render(<App />);
    
    // Wait for lazy-loaded content
    await waitFor(() => {
      expect(document.querySelector(".min-h-screen")).toBeInTheDocument();
    });
  });

  it("renders the main navigation", async () => {
    render(<App />);
    
    await waitFor(() => {
      expect(screen.getByText("SK")).toBeInTheDocument();
    });
  });

  it("has the correct document structure", async () => {
    render(<App />);
    
    await waitFor(() => {
      expect(document.querySelector("nav")).toBeInTheDocument();
    });
  });
});
