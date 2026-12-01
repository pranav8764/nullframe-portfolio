import { expect, test, type Page, type TestInfo } from "@playwright/test";
import sharp from "sharp";

async function dismissBoot(page: Page) {
  await page.goto("/classic");
  await expect(page.locator('div[aria-hidden="false"]').filter({
    has: page.getByRole("button", { name: /skip intro/i })
  })).toHaveCount(0);
  await expect(page.locator("canvas")).toBeVisible();
  await page.waitForTimeout(700);
}

async function scrollToPinnedProgress(page: Page, id: string, progress: number) {
  await page.evaluate(
    ({ id: sectionId, progress: sectionProgress }) => {
      const element = document.getElementById(sectionId);
      if (!element) throw new Error(`Missing section #${sectionId}`);
      const duration = Math.max(element.offsetHeight - window.innerHeight, window.innerHeight);
      window.scrollTo(0, element.offsetTop + duration * sectionProgress);
    },
    { id, progress }
  );
  await page.waitForTimeout(900);
}

async function scrollToViewportProgress(page: Page, id: string, progress: number) {
  await page.evaluate(
    ({ id: sectionId, progress: sectionProgress }) => {
      const element = document.getElementById(sectionId);
      if (!element) throw new Error(`Missing section #${sectionId}`);
      const start = element.offsetTop - window.innerHeight * 0.62;
      const duration = Math.max(element.offsetHeight + window.innerHeight * 0.42, window.innerHeight);
      window.scrollTo(0, start + duration * sectionProgress);
    },
    { id, progress }
  );
  await page.waitForTimeout(900);
}

async function attachViewportScreenshot(page: Page, testInfo: TestInfo, name: string) {
  const screenshot = await page.screenshot({ fullPage: false, path: testInfo.outputPath(`${name}.png`) });
  await testInfo.attach(`${name}.png`, {
    body: screenshot,
    contentType: "image/png"
  });
}

async function expectRenderedCanvas(page: Page, testInfo: TestInfo, name: string) {
  const screenshot = await page.locator("canvas").screenshot({ path: testInfo.outputPath(`${name}-canvas.png`) });
  const { data, info } = await sharp(screenshot).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let litPixels = 0;
  for (let offset = 0; offset < data.length; offset += info.channels) {
    if (Math.max(data[offset], data[offset + 1], data[offset + 2]) > 45) litPixels++;
  }
  expect(litPixels / (info.width * info.height), `${name} must contain rendered geometry`).toBeGreaterThan(0.01);
}

test("desktop cinematic city labels stay anchored and open journey modal", async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "desktop-only 3D label pass");

  await dismissBoot(page);
  await attachViewportScreenshot(page, testInfo, "01-hero-monolith");

  await scrollToPinnedProgress(page, "city", 0.24);
  await expect(page.getByTestId("journey-hotspot-visync")).toBeVisible();
  await expectRenderedCanvas(page, testInfo, "city");
  await attachViewportScreenshot(page, testInfo, "02-city-labels");

  await page.getByTestId("journey-hotspot-visync").click();
  await expect(page.getByTestId("journey-modal-visync")).toBeVisible();
  await expect(page.getByText("Realtime whiteboards die from naive persistence").first()).toBeVisible();
  await attachViewportScreenshot(page, testInfo, "03-city-journey-modal");
  await page.getByTestId("journey-modal-close").click();

  await scrollToPinnedProgress(page, "city", 0.58);
  await expectRenderedCanvas(page, testInfo, "city-tour");
  await attachViewportScreenshot(page, testInfo, "04-city-orbit");

  await scrollToViewportProgress(page, "core", 0.65);
  await expectRenderedCanvas(page, testInfo, "core");
  await attachViewportScreenshot(page, testInfo, "05-core-reveal");
});

test("mobile keeps the simplified journey card fallback responsive", async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chromium", "mobile-only fallback pass");

  await dismissBoot(page);
  await scrollToPinnedProgress(page, "city", 0.16);
  await expect(page.getByTestId("mobile-journey-visync")).toBeVisible();
  await attachViewportScreenshot(page, testInfo, "mobile-city-cards");

  await page.getByTestId("mobile-journey-visync").click();
  await expect(page.getByTestId("journey-modal-visync")).toBeVisible();
  await expect(page.getByText("Realtime whiteboards die from naive persistence").first()).toBeVisible();
  await attachViewportScreenshot(page, testInfo, "mobile-journey-modal");
});
