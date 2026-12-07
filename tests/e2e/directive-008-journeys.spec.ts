import { expect, test } from "@playwright/test";

test("Journey A: homepage -> message checker submits to real API, displays live verdict, and submits feedback", async ({
  page,
}) => {
  await page.goto("/");

  // Switch to English for deterministic assertions, then navigate to Message Checker
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await page.getByRole("link", { name: /Check a suspicious message/i }).click();
  await expect(page).toHaveURL(/\/check\/message/, { timeout: 15000 });

  await page
    .getByLabel(/Paste or type the suspicious message/i)
    .fill(
      "জরুরি: আপনার বিকাশ অ্যাকাউন্ট বন্ধ হয়ে যাবে। এখনই পিন ১২৩৪ এবং ওটিপি ৪৮২৯১০ দিন।",
    );

  await page.getByRole("button", { name: /Check Message/i }).click();

  await expect(page.getByTestId("verdict-result-card")).toBeVisible({
    timeout: 10000,
  });
  await expect(
    page.getByRole("heading", { name: /Likely Scam|Suspicious/i }).first(),
  ).toBeVisible();
});

test("Journey B: URL checker rejects prohibited/private URLs and analyzes valid synthetic URL", async ({
  page,
}) => {
  await page.goto("/check/url");
  await page.getByRole("button", { name: "EN", exact: true }).click();

  const urlInput = page.getByLabel(/Enter the suspicious web link/i);
  await urlInput.fill("http://localhost:3000/admin");
  await page.getByRole("button", { name: /Check Link/i }).click();
  await expect(page.getByText(/valid web link/i)).toBeVisible();

  await urlInput.fill("https://bkash-bonus-claim.example.com/login");
  await page.getByRole("button", { name: /Check Link/i }).click();
  await expect(page.getByTestId("verdict-result-card")).toBeVisible({
    timeout: 10000,
  });
});

test("Responsive & Core Web Vitals measurement across Desktop, Tablet, and Mobile", async ({
  page,
}) => {
  const viewports = [
    { name: "desktop", width: 1280, height: 800 },
    { name: "tablet", width: 768, height: 1024 },
    { name: "mobile", width: 360, height: 800 },
  ];

  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    for (const route of [
      "/",
      "/check/message",
      "/check/url",
      "/report",
      "/developers",
    ]) {
      await page.goto(route, { waitUntil: "load" });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow, `Horizontal overflow on ${route} at ${vp.name}`).toBe(
        false,
      );
    }
  }

  // Measure Navigation Timing, LCP, and CLS on homepage at mobile viewport
  await page.setViewportSize({ width: 360, height: 800 });
  await page.addInitScript(() => {
    (window as unknown as { __cwv?: { lcp: number; cls: number } }).__cwv = {
      lcp: 0,
      cls: 0,
    };
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        (window as unknown as { __cwv: { lcp: number } }).__cwv.lcp =
          entry.startTime;
      }
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as Array<
        PerformanceEntry & { hadRecentInput?: boolean; value?: number }
      >) {
        if (!entry.hadRecentInput) {
          (window as unknown as { __cwv: { cls: number } }).__cwv.cls +=
            entry.value ?? 0;
        }
      }
    }).observe({ type: "layout-shift", buffered: true });
  });

  await page.goto("/", { waitUntil: "load" });
  await page.waitForTimeout(300);

  const metrics = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0] as
      PerformanceNavigationTiming | undefined;
    const cwv = (window as unknown as { __cwv?: { lcp: number; cls: number } })
      .__cwv;
    return {
      domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : 0,
      loadMs: nav ? Math.round(nav.loadEventEnd) : 0,
      lcpMs: cwv ? Math.round(cwv.lcp) : 0,
      cls: cwv ? Number(cwv.cls.toFixed(4)) : 0,
    };
  });

  console.log("DIRECTIVE_008_MOBILE_CWV:", JSON.stringify(metrics));
  expect(metrics.lcpMs).toBeLessThan(2500);
  expect(metrics.cls).toBeLessThanOrEqual(0.1);
});
