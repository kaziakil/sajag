import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/page";
import { LocaleProvider } from "@/lib/localization/context";

function renderHome() {
  return render(
    <LocaleProvider>
      <HomePage />
    </LocaleProvider>,
  );
}

describe("HomePage interactive prototype", () => {
  it("renders Bangla-first hero, message/url tabs, and privacy notice", () => {
    renderHome();

    expect(
      screen.getByRole("heading", { name: /সন্দেহজনক মেসেজ বা লিংক\?/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /মেসেজ চেক করুন/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /লিংক \/ URL চেক করুন/i })).toBeInTheDocument();
    expect(
      screen.getByText(/আপনার ব্যক্তিগত PIN, OTP বা NID নম্বর এখানে দেবেন না/i),
    ).toBeInTheDocument();
  });

  it("validates empty submission and supports synthetic sample check", async () => {
    renderHome();

    fireEvent.click(screen.getByRole("button", { name: /মেসেজ যাচাই করুন/i }));
    expect(
      await screen.findByText(/অনুগ্রহ করে যাচাই করার জন্য অন্তত ১০ অক্ষরের মেসেজ দিন/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /ভুয়া বিকাশ এসএমএস/i }));
    fireEvent.click(screen.getByRole("button", { name: /মেসেজ যাচাই করুন/i }));

    await waitFor(
      () => {
        expect(
          screen.getByRole("heading", { name: /প্রতারণার উচ্চ ঝুঁকি/i }),
        ).toBeInTheDocument();
      },
      { timeout: 2000 },
    );
  });
});
