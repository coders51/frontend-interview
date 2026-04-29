import { test, expect } from "@playwright/test";

test("homepage has correct title", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/React Router/);
});

test("homepage renders welcome content", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("What's next?")).toBeVisible();
  await expect(page.getByText("React Router Docs")).toBeVisible();
  await expect(page.getByText("Join Discord")).toBeVisible();
});
