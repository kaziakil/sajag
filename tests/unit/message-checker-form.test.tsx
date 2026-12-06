import { fireEvent, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import CheckMessagePage from "@/app/check/message/page";
import { LocaleProvider } from "@/lib/localization/context";

describe("MessageCheckerForm & /check/message UI", () => {
  it("renders /check/message, rejects empty submission without API call, and warns on OTP/PIN", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    render(
      <LocaleProvider>
        <CheckMessagePage />
      </LocaleProvider>,
    );

    const submitBtn = screen.getByRole("button", {
      name: /যাচাই|Check|Analyze/i,
    });
    fireEvent.click(submitBtn);
    expect(fetchSpy).not.toHaveBeenCalled();

    const textarea = screen.getByRole("textbox");
    fireEvent.change(textarea, {
      target: { value: "আমার পিন 4589 এবং ওটিপি 123456 শেয়ার করছি" },
    });
    expect(screen.getByRole("alert")).toHaveTextContent(/PIN\/OTP|সতর্কতা/i);

    fetchSpy.mockRestore();
  });

  it("passes axe-core accessibility check with zero critical/serious violations", async () => {
    const { container } = render(
      <LocaleProvider>
        <main>
          <CheckMessagePage />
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
