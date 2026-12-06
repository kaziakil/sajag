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

test("public checking flows, language switch, and health endpoint", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /সন্দেহজনক মেসেজ বা লিংক\?/i }),
  ).toBeVisible();

  await runAxe(page);

  // Switch Bangla -> English while preserving draft
  await page.getByLabel(/সন্দেহজনক মেসেজ লিখুন/i).fill("Test draft text preserved");
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: /Suspicious message or link\?/i }),
  ).toBeVisible();
  await expect(page.getByLabel(/Paste or type the suspicious message/i)).toHaveValue(
    "Test draft text preserved",
  );

  // Run synthetic Likely Scam message check
  await page.getByRole("button", { name: /Fake bKash SMS/i }).click();
  await page.getByRole("button", { name: /Check Message/i }).click();
  await expect(
    page.getByRole("heading", { name: /Likely scam/i }),
  ).toBeVisible();

  // Switch to URL tab and run synthetic reserved domain check
  await page.getByRole("tab", { name: /Check Link \/ URL/i }).click();
  await page.getByRole("button", { name: /Reserved Example Domain/i }).click();
  await page.getByRole("button", { name: /Check Link/i }).click();
  await expect(
    page.getByRole("heading", { name: /No red flags found/i }),
  ).toBeVisible();

  // Health endpoint still passes
  const res = await request.get("/api/v1/health");
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.ok).toBe(true);
});

test("report, awareness, about, privacy, and admin prototype routes pass axe-core", async ({
  page,
}) => {
  for (const route of ["/report", "/learn", "/about", "/privacy", "/admin"]) {
    await page.goto(route);
    await expect(page.locator("h1, h2").first()).toBeVisible();
    await runAxe(page);
  }
});

test("mobile 360x800 layout has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasOverflow).toBe(false);
});

test("unknown route renders accessible not-found page", async ({ page }) => {
  await page.goto("/non-existent-route-check");
  await expect(
    page.getByRole("heading", { name: /পৃষ্ঠাটি পাওয়া যায়নি|Page not found/i }),
  ).toBeVisible();
  await runAxe(page);
});
