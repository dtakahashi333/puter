import { test, expect } from "@playwright/test";
import { login } from "./helpers";
import { fileURLToPath } from "url";
import path from "path";
import dotenv from "dotenv";

// Simulate __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, ".env") });

test.describe("Login and Logout Flow", () => {
  test("should log in and log out successfully", async ({ page }) => {
    const username = process.env.TEST_USERNAME;
    const password = process.env.TEST_PASSWORD;

    await page.goto("http://puter.localhost:4100/");

    // Ensure the desktop is not visible on the initial page load before authentication.
    await expect(page.locator("div.desktop")).not.toBeVisible();

    await login(page, username, password);

    // After user login, the desktop view should become visible.
    await expect(page.locator("div.desktop")).toBeVisible();

    await page.locator(".profile-image").click();

    for (let attempt = 0; attempt < 10; attempt++) {
      try {
        await page.waitForSelector("#context-menu-11", {
          timeout: 1000,
        });
      } catch {
        throw new Error("Item still not found after reload");
      }
    }

    await page.locator('li.context-menu-item[data-action="11"]').click();

    // Ensure desktop is no longer visible.
    await expect(page.locator("div.desktop")).not.toBeVisible();

    await page.close(); // Closes the page
  });
});
