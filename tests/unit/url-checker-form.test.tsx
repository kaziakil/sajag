import { fireEvent, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import CheckUrlPage from "@/app/check/url/page";
import { LocaleProvider } from "@/lib/localization/context";

describe("UrlCheckerForm & /check/url UI", () => {
  it("renders /check/url, rejects invalid URL without API call, and warns on sensitive params", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    render(
      <LocaleProvider>
        <CheckUrlPage />
      </LocaleProvider>,
    );

    const submitBtn = screen.getByRole("button", {
      name: /যাচাই|Check|Analyze/i,
    });
    fireEvent.click(submitBtn);
    expect(fetchSpy).not.toHaveBeenCalled();

    const input = screen.getByRole("textbox");
    fireEvent.change(input, {
      target: { value: "https://example.com/reset?token=secret123" },
    });
    expect(screen.getByRole("alert")).toHaveTextContent(/token|সতর্কতা/i);
    expect(fetchSpy).not.toHaveBeenCalled();

    fetchSpy.mockRestore();
  });

  it("passes axe-core accessibility check with zero critical/serious violations", async () => {
    const { container } = render(
      <LocaleProvider>
        <main>
          <CheckUrlPage />
        </main>
      </LocaleProvider>,
    );
    const results = await axe.run(container);
    const blocking = results.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious",
    );
    expect(blocking).toHaveLength(0);
  });
});
