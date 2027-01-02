import { expect, test } from "@playwright/test";

test.describe("Sahoo Technology site", () => {
  test("renders detailed footer ONLY on /about and /contact", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Sharp CCTV installation for Kesora, Bhubaneswar.");
    await expect(page.getByTestId("detailed-footer")).toHaveCount(0);
    await expect(page.locator("link[rel='icon']").first()).toHaveAttribute("href", /favicon\.ico|icon\.png/);

    await page.goto("/services");
    await expect(page.locator("h1")).toContainText("CCTV services");
    await expect(page.getByTestId("detailed-footer")).toHaveCount(0);

    await page.goto("/about");
    await expect(page.locator("h1")).toContainText("About Sahoo Technology");
    await expect(page.getByTestId("detailed-footer")).toBeVisible();
    await expect(page.getByTestId("detailed-footer")).toContainText("Omm Prakash Sahoo");
    await expect(page.getByTestId("detailed-footer")).toContainText("Lumenxo Software Private Limited");

    await page.goto("/contact");
    await expect(page.locator("h1")).toContainText("Contact Sahoo Technology");
    await expect(page.getByTestId("detailed-footer")).toBeVisible();
    await expect(page.getByTestId("detailed-footer")).toContainText("Lumenxo Software Private Limited");
    await expect(page.getByRole("textbox", { name: /Full name/i })).toHaveAttribute("placeholder", "Jay");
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
    await expect(page.getByRole("region", { name: "Scrollable CCTV service catalogue" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "Biometric" })).toBeVisible();
    await page.getByRole("tab", { name: "Biometric" }).click();
    await expect(page.getByRole("tab", { name: "Biometric" })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("heading", { name: "Biometric installation" })).toBeInViewport();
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

    await page.goto("/contact?service=biometric-installation");
    await expect(page.locator("input[name='service']")).toHaveValue("biometric-installation");
  });

  test("WhatsApp links open with drafted enquiry message and Home services scroll horizontally", async ({ page }) => {
    await page.goto("/");
    const waLink = page.locator("a[href*='wa.me/919861189394']").first();
    await expect(waLink).toHaveAttribute("href", /\?text=/);
    const href = await waLink.getAttribute("href");
    expect(decodeURIComponent(href ?? "")).toContain("CCTV installation");

    const rail = page.getByRole("region", { name: "Scrollable CCTV services preview" });
    const canScroll = await rail.evaluate((el) => el.scrollWidth > el.clientWidth);
    expect(canScroll).toBe(true);

    // Gallery is a grid on desktop and a sideways scroll rail on mobile only.
    const gallery = page.getByRole("region", { name: "Camera feeds, cabinets, and racks gallery" });
    const desktopOverflow = await gallery.evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(desktopOverflow).toBeLessThanOrEqual(2);

    await page.setViewportSize({ width: 375, height: 812 });
    const mobileCanScroll = await gallery.evaluate((el) => el.scrollWidth > el.clientWidth);
    expect(mobileCanScroll).toBe(true);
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
