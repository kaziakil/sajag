import { expect, test } from "@playwright/test";

test("application shell renders and health endpoint responds", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /SAJAG \(সজাগ\)/i }),
  ).toBeVisible();

  const res = await request.get("/api/v1/health");
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.ok).toBe(true);
  expect(body.data.service).toBe("sajag-web");
});
