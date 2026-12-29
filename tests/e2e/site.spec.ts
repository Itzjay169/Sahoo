import { expect, test } from "@playwright/test";

test.describe("Sahoo Technology site", () => {
  test("renders detailed footer ONLY on /about and /contact", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Kesora, Bhubaneswar");
    await expect(page.getByTestId("detailed-footer")).toHaveCount(0);

    await page.goto("/services");
    await expect(page.locator("h1")).toContainText("CCTV services");
    await expect(page.getByTestId("detailed-footer")).toHaveCount(0);

    await page.goto("/about");
    await expect(page.locator("h1")).toContainText("About Sahoo Technology");
    await expect(page.getByTestId("detailed-footer")).toBeVisible();
    await expect(page.getByTestId("detailed-footer")).toContainText("Omm Prakash Sahoo");

    await page.goto("/contact");
    await expect(page.locator("h1")).toContainText("Contact Sahoo Technology");
    await expect(page.getByTestId("detailed-footer")).toBeVisible();
  });

  test("persists Day / Night Vision switch across reloads and navigation", async ({ page }) => {
    await page.goto("/");
    const initialTheme = await page.locator("html").getAttribute("data-theme");
    const toggle = page.locator("header [data-testid='vision-theme-switch'] input").first();
    await toggle.click({ force: true });

    const expectedTheme = initialTheme === "dark" ? "light" : "dark";
    await expect(page.locator("html")).toHaveAttribute("data-theme", expectedTheme);

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", expectedTheme);

    await page.goto("/services");
    await expect(page.locator("html")).toHaveAttribute("data-theme", expectedTheme);
  });

  test("interactive coverage planner toggles presets and cameras via keyboard", async ({ page }) => {
    await page.goto("/services");
    await page.getByRole("tab", { name: "Shop" }).click();
    await expect(page.getByText("Shop camera points")).toBeVisible();

    const shutterBtn = page.getByRole("button", { name: /^Shutter\s*(ON|OFF)$/i });
    await expect(shutterBtn).toHaveAttribute("aria-pressed", "true");
    await shutterBtn.press("Enter");
    await expect(shutterBtn).toHaveAttribute("aria-pressed", "false");
  });

  test("preselects service from URL and submits contact form with mocked API", async ({ page }) => {
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          ok: true,
          message: "Thank you, Priya Mohanty. Your enquiry has been sent to Sahoo Technology.",
        }),
      });
    });

    await page.goto("/contact?service=repair-maintenance");
    await expect(page.locator("input[name='service']")).toHaveValue("repair-maintenance");

    await page.getByLabel(/Full name/i).fill("Priya Mohanty");
    await page.getByLabel(/Mobile number/i).fill("9861189394");
    await page.getByLabel(/Email address/i).fill("priya@example.com");
    await page.getByRole("textbox", { name: /Message/i }).fill("One camera channel shows Video Loss on our monitor.");

    await page.getByRole("button", { name: /Send enquiry/i }).click();
    await expect(page.getByRole("status").filter({ hasText: "Priya Mohanty" })).toBeVisible();
  });

  test("keeps content visible and avoids horizontal overflow with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of ["/", "/about", "/services", "/contact"]) {
      await page.goto(route);
      await expect(page.locator("h1")).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    }
  });
});
