const { test, expect } = require("@playwright/test");

test("starts and renders the app without browser errors", async ({ page }) => {
  const browserErrors = [];

  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") {
      browserErrors.push(message.text());
    }
  });

  const response = await page.goto("/");

  expect(response).not.toBeNull();
  expect(response.status()).toBe(200);
  await expect(page).toHaveTitle("AKC");
  await expect(page.locator("#root")).toContainText("CULTIVATE YOUR BEING");
  await expect(page.locator("#root")).toContainText("INSTRUCTORS");
  expect(browserErrors).toEqual([]);
});