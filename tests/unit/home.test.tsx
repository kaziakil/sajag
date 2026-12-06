import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/page";

describe("HomePage shell", () => {
  it("renders SAJAG branding, tagline, and Bangla copy", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { name: /SAJAG \(সজাগ\)/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Before you send money or share a code, check it here\./i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/টাকা পাঠানোর আগে বা কোনো কোড শেয়ার করার আগে/i),
    ).toBeInTheDocument();
  });

  it("keeps the placeholder scam checker button disabled", () => {
    render(<HomePage />);
    const placeholderBtn = screen.getByRole("button", {
      name: /Scam Checker/i,
    });
    expect(placeholderBtn).toBeDisabled();
  });
});
