import { expect, test } from "@playwright/test";
import axe from "axe-core";

async function runAxe(page: import("@playwright/test").Page) {
  await page.addScriptTag({ content: axe.source });
  const results = await page.evaluate(async () => {
    return await (window as unknown as { axe: typeof axe }).axe.run({
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag22aa"],
      },
    });
  });
  expect(results.violations).toEqual([]);
}

test("public homepage, navigation, language switch, and health endpoint", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: /প্রতারণা কি না নিশ্চিত নন\? পদক্ষেপ নেওয়ার আগে যাচাই করুন।/i,
    }),
  ).toBeVisible();

  await runAxe(page);

  // Switch Bangla -> English
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(
    page.getByRole("heading", {
      name: /Not sure if it's a scam\? Check before you act\./i,
    }),
  ).toBeVisible();

  // Navigate to message check & url check honest entry points
  await page.getByRole("link", { name: /Check a suspicious message/i }).click();
  await expect(page).toHaveURL(/\/check\/message/, { timeout: 15000 });
  await expect(
    page.getByRole("heading", { name: /Check a Suspicious Message/i }),
  ).toBeVisible();
  await runAxe(page);

  // Validate empty message error
  await page.getByRole("button", { name: /Check Message/i }).click();
  await expect(
    page.getByText(/Please enter at least 10 characters/i),
  ).toBeVisible();

  // Trigger sensitive PII warning and verify structured verdict result card
  await page
    .getByLabel(/Paste or type the suspicious message/i)
    .fill("My PIN is 4589 and urgent message needs checking.");
  await expect(page.getByText(/may contain a personal PIN/i)).toBeVisible();
  await page.getByRole("button", { name: /Check Message/i }).click();
  await expect(page.getByTestId("verdict-result-card")).toBeVisible();

  await page.goto("/check/url");
  await expect(
    page.getByRole("heading", { name: /Check a Suspicious Link/i }),
  ).toBeVisible();
  await runAxe(page);

  await page
    .getByLabel(/Enter the suspicious web link/i)
    .fill("https://example.com/login?token=abc123");
  await expect(
    page.getByText(/may contain personal or token query parameters/i),
  ).toBeVisible();
  await page.getByRole("button", { name: /Check Link/i }).click();
  await expect(page.getByTestId("verdict-result-card")).toBeVisible();

  await page.goto("/results/550e8400-e29b-41d4-a716-446655440000");
  await expect(
    page.getByRole("heading", {
      name: /Analysis Result Unavailable|যাচাইয়ের ফলাফল পাওয়া যায়নি/i,
    }),
  ).toBeVisible();
  await runAxe(page);

  const res = await request.get("/api/v1/health");
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.ok).toBe(true);

  const readyRes = await request.get("/api/v1/health/ready");
  expect([200, 503]).toContain(readyRes.status());
  const readyBody = await readyRes.json();
  expect(typeof readyBody.ok).toBe("boolean");
});

test("report, learn, about, privacy routes pass axe-core", async ({ page }) => {
  for (const route of [
    "/report",
    "/learn",
    "/learn/what-to-do",
    "/learn/quizzes",
    "/learn/glossary",
    "/learn/faq",
    "/about",
    "/privacy",
    "/intelligence",
    "/intelligence/intel-mfs-otp-001",
    "/intelligence/correction",
  ]) {
    await page.goto(route);
    await expect(page.locator("h1").first()).toBeVisible();
    await runAxe(page);
  }
});

test("mobile 360x800 navigation drawer opens, closes, and has no overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");

  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasOverflow).toBe(false);

  await page
    .getByRole("button", { name: /মেনু খুলুন|Open navigation menu/i })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("unknown route renders accessible not-found page", async ({ page }) => {
  await page.goto("/non-existent-route-check");
  await expect(
    page.getByRole("heading", { name: /পৃষ্ঠাটি পাওয়া যায়নি|Page not found/i }),
  ).toBeVisible();
  await runAxe(page);
});

test("unauthenticated /admin redirects to accessible staff login", async ({
  page,
  request,
}) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);
  await expect(
    page.getByRole("heading", {
      name: /SAJAG স্টাফ পোর্টাল লগইন|SAJAG Staff Portal Sign-In/i,
    }),
  ).toBeVisible();
  await runAxe(page);

  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/admin\/login/);

  const authRes = await request.get("/api/auth/get-session");
  expect([200, 401, 503]).toContain(authRes.status());
});

test("Journey A & B: anonymous message and URL checks render accessible interfaces and return valid verdicts", async ({
  page,
  request,
}) => {
  await page.goto("/check/message");
  await expect(page.locator("textarea")).toBeVisible();
  await runAxe(page);

  await page.goto("/check/url");
  await expect(page.locator("input")).toBeVisible();
  await runAxe(page);

  const msgRes = await request.post("/api/v1/analyze/message", {
    data: { text: "আপনার বিকাশ অ্যাকাউন্ট আজই বন্ধ হবে, পিন ও OTP দিন।" },
  });
  expect(msgRes.status()).toBe(200);
  const msgJson = await msgRes.json();
  expect(msgJson.ok).toBe(true);
  expect(["likely_scam", "suspicious"]).toContain(msgJson.data.verdict);

  const urlRes = await request.post("/api/v1/analyze/url", {
    data: { url: "https://verify-bkash.example.com/login" },
  });
  expect(urlRes.status()).toBe(200);
  const urlJson = await urlRes.json();
  expect(urlJson.ok).toBe(true);
  expect([
    "likely_scam",
    "suspicious",
    "no_red_flags_found",
    "cant_tell",
  ]).toContain(urlJson.data.verdict);
});
