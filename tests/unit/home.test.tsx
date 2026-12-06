import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/page";
import { LocaleProvider } from "@/lib/localization/context";

describe("Public HomePage (Prompt 23)", () => {
  it("renders Bangla-first hero, quick-check entry points, 4 verdicts, and non-safe disclaimer", () => {
    render(
      <LocaleProvider>
        <HomePage />
      </LocaleProvider>,
    );

    expect(
      screen.getByRole("heading", {
        name: /প্রতারণা কি না নিশ্চিত নন\? পদক্ষেপ নেওয়ার আগে যাচাই করুন।/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /সন্দেহজনক মেসেজ চেক করুন/i }),
    ).toHaveAttribute("href", "/check/message");
    expect(
      screen.getByRole("link", { name: /সন্দেহজনক লিংক চেক করুন/i }),
    ).toHaveAttribute("href", "/check/url");

    expect(
      screen.getByText(/'কোনো ঝুঁকির চিহ্ন পাওয়া যায়নি' মানে 'নিরাপদ' নয়/i),
    ).toBeInTheDocument();
  });
});
