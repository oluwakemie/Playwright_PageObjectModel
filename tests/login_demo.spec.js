import { test, expect } from "@playwright/test";

test("Demo Login Test", async ({ page }) => {
  await page.goto("https://demo.applitools.com/");
  await page.pause();
  await page
    .getByRole("textbox", { name: "Enter your username" })
    .fill("kemmy");
  await page
    .getByRole("textbox", { name: "Enter your password" })
    .fill("12345");
  await page.waitForSelector("#log-in", { timeout: 4000 });
  await page.getByRole("link", { name: "Sign in" }).click();
});

test("Demo Login Test 2", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
    {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    },
  );

  await page.getByRole("textbox", { name: "Username" }).fill("Admin");
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");

  await page.getByRole("button", { name: "Login" }).click();

  // ✅ Correct assertion
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();

  // ✅ Correct dropdown click
  await page.locator(".oxd-userdropdown-tab").click();

  // Logout
  await page.getByRole("menuitem", { name: "Logout" }).click();
});

test.only("Demo Login Test 3", async ({ page }) => {
  //await page.pause()
  await page.goto("https://www.saucedemo.com/");
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill("standard_user");
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill("secret_sauce");
  await page.locator('[data-test="login-button"]').click();
  await expect(page.getByText("Swag Labs")).toBeVisible();
  await page.getByRole("button", { name: "Open Menu" }).click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
  await page.waitForURL('https://www.saucedemo.com/')
  await page.close()
});
