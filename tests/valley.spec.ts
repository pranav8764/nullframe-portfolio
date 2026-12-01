import { expect, test } from "@playwright/test";
import { valleyEntries } from "../src/data/valley";

test("new city is the default and all eleven stories are accessible", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /a little valley/i })).toBeVisible();
  await expect(page.getByTestId("new-city-scene")).toBeVisible();
  await page.getByRole("button", { name: /building directory/i }).click();
  for (const entry of valleyEntries) {
    const trigger = page.getByTestId(`landmark-${entry.id}`);
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(page.getByTestId(`case-study-${entry.id}`)).toBeVisible();
    await expect(dialog.getByRole("heading", { name: entry.name, exact: true })).toBeVisible();
    await expect(dialog.locator(".case-source")).toHaveCount(0);
    await expect(dialog).not.toContainText(/supplied r[ée]sum[ée]|r[ée]sum[ée]-reported|reported in the r[ée]sum[ée]|independently benchmarked|Source:/i);
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
  }
  expect(errors).toEqual([]);
});

test("featured work, additional projects and resume are connected", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('[data-testid^="project-card-"]')).toHaveCount(4);
  await page.getByTestId("open-project-supply-chain").click();
  await expect(page.getByRole("dialog").getByRole("link", { name: /view repository/i })).toHaveAttribute("href", "https://github.com/pranav8764/ProjectX");
  await page.getByRole("button", { name: "Close case study" }).click();
  await page.locator(".v-more-projects summary").click();
  await expect(page.locator('[data-testid^="more-project-"]')).toHaveCount(4);
  await page.getByTestId("more-project-color-vision").click();
  await expect(page.getByRole("dialog")).toContainText("not a medical diagnosis");
  const resume = await request.get("/resume.pdf");
  expect(resume.ok()).toBeTruthy();
  expect(resume.headers()["content-type"]).toContain("application/pdf");
});

test("new and original city remain independently reachable", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", {name:"Choose a city"}).getByRole("link", {name:/original city/i}).click();
  await expect(page).toHaveURL(/\/classic$/);
  const skip = page.getByRole("button", {name:/skip intro/i});
  if (await skip.isVisible()) await skip.click();
  await expect(page.locator("#city")).toBeAttached();
  await page.getByRole("link", {name:/new city/i}).click();
  await expect(page.getByRole("heading", {name:/a little valley/i})).toBeVisible();
});

test("reduced motion and no WebGL retain a usable project directory", async ({ page }) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.addInitScript(`{
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      if(type === 'webgl' || type === 'webgl2') return null;
      return original.call(this, type, ...args);
    };
  }`);
  await page.goto("/");
  await expect(page.getByTestId("city-fallback")).toBeVisible();
  await expect(page.getByRole("button", {name:"Pause city animation"})).toBeDisabled();
  await page.getByTestId("city-fallback").getByRole("button", {name:/smilecloud/i}).click();
  await expect(page.getByTestId("case-study-smilecloud")).toBeVisible();
});

test("page fits the viewport and modal keeps keyboard focus", async ({ page }, testInfo) => {
  await page.goto("/");
  await page.getByTestId("new-city-scene").waitFor();
  await page.getByRole("button", {name:"Pause city animation"}).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await page.getByTestId("experience-careerschools").click();
  for(let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => Boolean(document.activeElement?.closest("dialog")))).toBeTruthy();
  }
  await page.keyboard.press("Escape");
  await page.locator("#city").scrollIntoViewIfNeeded();
  await testInfo.attach("valley.png", {body:await page.screenshot(),contentType:"image/png"});
});

test("selecting a rendered building opens its case study", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "Desktop camera hit target");
  await page.goto("/");
  await page.getByTestId("new-city-scene").waitFor();
  await page.getByRole("button", {name:"Pause city animation"}).click();
  const stage = page.locator(".city-stage");
  const bounds = await stage.boundingBox();
  if (!bounds) throw new Error("City stage missing");
  await stage.click({position:{x:bounds.width * 0.56,y:bounds.height * 0.4}});
  await expect(page.getByTestId("case-study-opspilot")).toBeVisible();
});
