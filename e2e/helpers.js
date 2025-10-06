// helpers.js

export async function login(page, username, password) {
  // Wait for login box to appear, retrying up to 10 times with reloads
  for (let attempt = 0; attempt < 10; attempt++) {
    try {
      await page.waitForSelector('input[type="text"].email_or_username', {
        timeout: 1000,
      });
      break; // Success
    } catch {
      if (attempt === 0) {
        await page.reload();
      } else {
        throw new Error("Item still not found after reload");
      }
    }
  }

  await page.locator('input[type="text"].email_or_username').click();
  await page.locator('input[type="text"].email_or_username').fill(username);
  await page.locator('input[type="text"].email_or_username').press("Tab");
  await page.locator('input[type="password"].password').fill(password);
  await page.getByRole("button", { name: "Log In" }).click();
}
