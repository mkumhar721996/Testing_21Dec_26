import { expect, test } from "@playwright/test";

test("home page shows the welcome heading", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Welcome to Defect Tracker" }),
  ).toBeVisible();
});
