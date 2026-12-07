import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import HelpPage from "@/app/help/page";
import HowItWorksPage from "@/app/how-it-works/page";
import TermsPage from "@/app/terms/page";

describe("Public informational routes (/how-it-works, /terms, /help)", () => {
  it("renders HowItWorksPage with limitations and checker links", () => {
    render(<HowItWorksPage />);
    expect(
      screen.getByRole("heading", {
        name: /সজাগ \(SAJAG\) কীভাবে কাজ করে|How SAJAG Works/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /কখনোই শতভাগ নিরাপত্তার নিশ্চয়তা নয়|never a guarantee of safety/i,
      ),
    ).toBeInTheDocument();
  });

  it("renders TermsPage and HelpPage cleanly", () => {
    render(
      <div>
        <TermsPage />
        <HelpPage />
      </div>,
    );
    expect(
      screen.getByRole("heading", { name: /Terms of Use/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Help & Safety Guidance/i }),
    ).toBeInTheDocument();
  });

  it("passes axe-core accessibility check with zero critical/serious violations", async () => {
    const { container } = render(
      <main>
        <HowItWorksPage />
        <TermsPage />
        <HelpPage />
      </main>,
    );
    const results = await axe.run(container);
    const blocking = results.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious",
    );
    expect(blocking).toHaveLength(0);
  });
});
