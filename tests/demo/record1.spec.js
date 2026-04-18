import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
;
  await page.goto("https://sproxil-survey-dev.netlify.app/");
  await page.locator("section").nth(2).click();
  await expect(
    page.getByRole("heading", { name: "Welcome to Sproxil Survey" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Get Started" }).click();
  await expect(page.getByText("Welcome Back")).toBeVisible();
  await page.getByText("Log in to your Sproxil Survey").click();
  await page.getByRole("textbox", { name: "Enter your email" }).click();
  await page
    .getByRole("textbox", { name: "Enter your email" })
    .press("CapsLock");
  await page
    .getByRole("textbox", { name: "Enter your email" })
    .fill("temitope.oduntan@sproxil.com");
  await page.getByRole("textbox", { name: "Enter your password" }).click();
  await page.getByRole("textbox", { name: "Enter your password" }).fill("a");
  await page
    .getByRole("textbox", { name: "Enter your password" })
    .press("CapsLock");
  await page
    .getByRole("textbox", { name: "Enter your password" })
    .fill("Abc1234$*");
  await page.getByTestId("login_loading_button").click();
  await expect(page.getByText("You have successfully logged")).toBeVisible();
  await page.waitForURL("https://sproxil-survey-dev.netlify.app/dashboard", {
    waitUntil: "domcontentloaded",
  });
  await expect(
    page.getByRole("heading", { name: "Welcome to Sproxil Survey" }),
  ).toBeVisible();
  await page.locator("#cell-7-8 > button").click();
  await page.getByRole("button", { name: "continue icon Continue" }).click();
  await page.waitForURL(
    "https://sproxil-survey-dev.netlify.app/survey/create?st=NQ==&ac=OA==&tsc=NQ==",
  );
  await expect(
    page.getByText(
      "Distribution SettingsConfigure how your survey will be distributed678",
    ),
  ).toBeVisible();
  await page
    .locator(
      "div:nth-child(5) > .MuiStepLabel-root > .MuiStepLabel-iconContainer > .w-7",
    )
    .click();
  await page.getByRole("button", { name: "T", exact: true }).click();
  await expect(page.getByRole("button", { name: "Log Out" })).toBeVisible();
  await page.getByRole("button", { name: "Log Out" }).click();
});
