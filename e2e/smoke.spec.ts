import { expect, test } from "@playwright/test";

test.describe("POP Events smoke", () => {
  test("home loads and opens an event detail", async ({ page }) => {
    // First visits open the area sheet, which covers the feed and blocks clicks.
    const dismissSheet = page
      .getByRole("dialog")
      .getByRole("button", { name: "Not now" });
    await page.addLocatorHandler(dismissSheet, (button) => button.click());

    await page.goto("/en", { waitUntil: "domcontentloaded" });

    await expect(page).toHaveTitle(/POP/i);
    await expect(page.locator("main, #main-content, body").first()).toBeVisible();

    // The home feed renders on the client, so wait before falling back to the full list.
    const eventLink = page.locator('a[href*="/en/event/"]').first();
    const homeHasEvents = await eventLink
      .waitFor({ state: "visible", timeout: 15_000 })
      .then(() => true)
      .catch(() => false);
    if (!homeHasEvents) {
      await page.goto("/en/events?when=all&all=1", {
        waitUntil: "domcontentloaded",
      });
    }

    await expect(eventLink).toBeVisible({ timeout: 20_000 });
    await eventLink.click();
    await expect(page).toHaveURL(/\/en\/event\//);
    await expect(page.locator("h1, h2").first()).toBeVisible();
  });

  test("public status endpoint stays minimal", async ({ request }) => {
    const res = await request.get("/api/status");
    expect(res.ok()).toBeTruthy();
    const body = (await res.json()) as Record<string, unknown>;
    expect(body).toHaveProperty("ok");
    expect(body).toHaveProperty("firebase");
    expect(body).not.toHaveProperty("cronConfigured");
    expect(body).not.toHaveProperty("openaiConfigured");
    expect(body).not.toHaveProperty("pendingIds");
  });
});
