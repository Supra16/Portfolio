import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const primarySections = [
  "About",
  "Experience",
  "Projects",
  "Skills",
  "Education",
  "Contact",
] as const;

async function openPortfolio(page: Page) {
  await page.goto("/");
  await expect(page.getByRole("main")).toBeVisible();
}

test("exposes the portfolio structure and primary navigation", async ({ page }) => {
  await openPortfolio(page);

  await expect(
    page.getByRole("heading", { level: 1, name: /suprathik vinayakula/i }),
  ).toBeVisible();

  const navigation = page.getByRole("navigation", { name: /primary/i });
  await expect(navigation).toBeVisible();

  for (const sectionName of primarySections) {
    const link = navigation.getByRole("link", {
      name: new RegExp(`^${sectionName}$`, "i"),
    });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", /^#[a-z-]+$/);
  }

  await expect(page.getByRole("heading", { name: /experience/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /projects/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /skills/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /education/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /contact/i })).toBeVisible();
});

test("supports keyboard navigation and expandable experience details", async ({
  page,
}) => {
  await openPortfolio(page);

  const navigation = page.getByRole("navigation", { name: /primary/i });
  const experienceLink = navigation.getByRole("link", { name: /^experience$/i });
  await experienceLink.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#experience$/);

  const capitalOneCard = page
    .getByRole("article")
    .filter({ hasText: /capital one/i })
    .first();
  await expect(capitalOneCard).toBeVisible();

  const detailsButton = capitalOneCard.getByRole("button", {
    name: /capital one.*details|details.*capital one/i,
  });
  await expect(detailsButton).toHaveAttribute("aria-expanded", "false");

  await detailsButton.focus();
  await page.keyboard.press("Enter");
  await expect(detailsButton).toHaveAttribute("aria-expanded", "true");

  const controlledId = await detailsButton.getAttribute("aria-controls");
  expect(controlledId, "the details button should identify its panel").toBeTruthy();
  await expect(page.locator(`#${controlledId}`)).toBeVisible();

  await page.keyboard.press("Space");
  await expect(detailsButton).toHaveAttribute("aria-expanded", "false");
});

test("offers the original resume as a working PDF link", async ({ page }) => {
  await openPortfolio(page);

  const resumeLink = page.getByRole("link", { name: /download r[eé]sum[eé]/i }).first();
  await expect(resumeLink).toBeVisible();
  await expect(resumeLink).toHaveAttribute(
    "href",
    /Suprathik_Vinayakula_Resume\.pdf$/,
  );

  const href = await resumeLink.getAttribute("href");
  expect(href).toBeTruthy();
  const response = await page.request.get(href!);
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("application/pdf");
});

test("has no serious or critical automated accessibility violations", async ({
  page,
}) => {
  await openPortfolio(page);

  const results = await new AxeBuilder({ page }).analyze();
  const highImpactViolations = results.violations.filter(({ impact }) =>
    ["serious", "critical"].includes(impact ?? ""),
  );

  expect(highImpactViolations).toEqual([]);
});

test("does not overflow a 320px mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await openPortfolio(page);

  const layout = await page.evaluate(() => ({
    viewportWidth: document.documentElement.clientWidth,
    pageWidth: document.documentElement.scrollWidth,
    bodyWidth: document.body.scrollWidth,
  }));

  expect(layout.pageWidth).toBeLessThanOrEqual(layout.viewportWidth + 1);
  expect(layout.bodyWidth).toBeLessThanOrEqual(layout.viewportWidth + 1);
});
