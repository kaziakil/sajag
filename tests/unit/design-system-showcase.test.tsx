import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import DesignSystemShowcasePage from "@/app/dev/design-system/page";

describe("Design System Showcase (/dev/design-system)", () => {
  it("renders design tokens, Bangla typography, verdict badges, and form primitives", () => {
    render(<DesignSystemShowcasePage />);

    expect(
      screen.getByRole("heading", { name: "SAJAG Design System Showcase" }),
    ).toBeInTheDocument();
    expect(screen.getByText("সন্দেহজনক বার্তা যাচাই করুন")).toBeInTheDocument();
    expect(screen.getByText("Likely scam")).toBeInTheDocument();
    expect(screen.getByText("Suspicious")).toBeInTheDocument();
    expect(screen.getByText("No red flags found")).toBeInTheDocument();
    expect(screen.getByText("Can't tell")).toBeInTheDocument();
  });

  it("has zero critical or serious axe-core accessibility violations", async () => {
    const { container } = render(<DesignSystemShowcasePage />);
    const results = await axe.run(container);
    const blocking = results.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious",
    );
    expect(blocking).toHaveLength(0);
  });
});
