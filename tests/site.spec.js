import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("visitors can explore support, open questions, and reach the real contact route", async ({
  page,
}, testInfo) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const response = await page.goto("/");
  expect(response.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Room to grow.",
  );
  await expect(page.locator(".forest-image")).toHaveJSProperty(
    "naturalWidth",
    1500,
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  if (testInfo.project.name === "mobile") {
    const menu = page.getByRole("button", { name: "Menu" });
    await menu.click();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Areas of support" })
      .click();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
  } else {
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Areas of support" })
      .click();
  }
  await expect(page).toHaveURL(/#support$/);
  await page
    .getByText("What should I include when reaching out?", { exact: true })
    .click();
  await expect(
    page.getByText("A brief, general description", { exact: false }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Start a conversation", exact: true })
    .click();
  await expect(page).toHaveURL(/#connect$/);
  const contact = page.getByRole("link", {
    name: "Connect with Loida on LinkedIn",
    exact: false,
  });
  await expect(contact).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/loida-casillas-0082a011/",
  );
  await expect(contact).toBeInViewport();
  expect(errors).toEqual([]);
  const accessibility = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(accessibility.violations).toEqual([]);
});

test("privacy, security headers, and missing pages work", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Privacy", exact: true }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Privacy" }),
  ).toBeVisible();
  expect(
    (await request.get("/privacy")).headers()["x-content-type-options"],
  ).toBe("nosniff");
  const response = await page.goto("/this-page-does-not-exist");
  expect(response.status()).toBe(404);
  await page.getByRole("link", { name: "Return to home" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Room to grow.",
  );
});

test("content and navigation remain available without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });
  const page = await context.newPage();
  await page.goto("/");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Meet Loida" })
    .click();
  await expect(page).toHaveURL(/#about$/);
  await page
    .getByText("Who is this consultation for?", { exact: true })
    .click();
  await expect(
    page.getByText("Parents, caregivers, educators, and organizations", {
      exact: false,
    }),
  ).toBeVisible();
  await context.close();
});
