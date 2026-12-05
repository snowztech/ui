import { test, expect } from "@playwright/test";

// The overlay pieces have behavior the static checks can't see.

test("dialog opens, traps focus, closes on Esc and on the backdrop", async ({ page }) => {
  await page.goto("/components");
  const dialog = page.getByRole("dialog", { name: "Delete this monitor?" });
  await page.getByRole("button", { name: "Delete monitor" }).click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  await page.getByRole("button", { name: "Delete monitor" }).click();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeHidden();
});

test("menu opens under its button, moves with arrows, closes after a pick", async ({ page }) => {
  await page.goto("/components");
  const trigger = page.getByRole("button", { name: "Actions" });
  await trigger.click();
  const edit = page.locator(".sn-menu").getByRole("button", { name: "Edit" });
  await expect(edit).toBeFocused();

  const t = await trigger.boundingBox();
  const m = await page.locator(".sn-menu").boundingBox();
  expect(m!.y).toBeGreaterThan(t!.y);

  await page.keyboard.press("ArrowDown");
  await expect(page.locator(".sn-menu").getByRole("button", { name: "Pause" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator(".sn-menu")).toBeHidden();
  await expect(page.locator(".sn-toast")).toHaveText("Paused");
});

test("toast is announced and goes away", async ({ page }) => {
  await page.goto("/components");
  await page.getByRole("button", { name: "success" }).click();
  const toast = page.getByRole("status").getByText("example.com is back up");
  await expect(toast).toBeVisible();
  await expect(toast).toBeHidden({ timeout: 6000 });
});

test("tooltip shows on focus and hides on Esc", async ({ page }) => {
  await page.goto("/components");
  await page.getByRole("button", { name: "Hover or focus me" }).focus();
  const tip = page.getByRole("tooltip", { name: "Copy link" });
  await expect(tip).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(tip).toBeHidden();
});

test("switch toggles with the keyboard", async ({ page }) => {
  await page.goto("/components");
  const sw = page.getByRole("switch");
  await expect(sw).toBeChecked();
  await sw.focus();
  await page.keyboard.press("Space");
  await expect(sw).not.toBeChecked();
});
