import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "@/components/ui/button";

describe("Button primitive", () => {
  it("renders accessible button text", () => {
    render(<Button type="button">Check Message</Button>);
    expect(
      screen.getByRole("button", { name: "Check Message" }),
    ).toBeInTheDocument();
  });

  it("supports asChild anchor rendering", () => {
    render(
      <Button asChild>
        <a href="/api/v1/health">Health</a>
      </Button>,
    );
    expect(screen.getByRole("link", { name: "Health" })).toHaveAttribute(
      "href",
      "/api/v1/health",
    );
  });
});
