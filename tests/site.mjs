import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const url = process.argv[2] || "http://localhost:3000/";
  for (const width of [320, 390, 768, 1440, 1920]) {
    await page.setViewportSize({ width, height: 844 });
    for (const [route, count] of [
      ["/", null],
      ["/about/", null],
      ["/works/", 4],
      ["/works/ux/", 3],
      ["/works/ai/", 1],
      ["/project/01/", null],
    ]) {
      await page.goto(url + route.slice(1));
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        width + route,
      );
      if (count) assert.equal(await page.locator(".work").count(), count);
      if (route === "/works/") {
        await page.locator(".contact").click();
        await page.locator("dialog[open]").waitFor();
        assert(
          await page
            .locator("dialog")
            .evaluate((d) => d.scrollWidth <= d.clientWidth),
        );
        await page.keyboard.press("Escape");
      }
    }
    console.log(width, "passed");
  }
  await page.goto(url + "works/ux/");
  await page.locator(".work").first().click();
  await page.locator(".back").waitFor();
  await page.locator(".paging a").last().click();
  await page.waitForURL("**/project/02/?from=ux");
  await page.locator(".back").click();
  await page.waitForURL("**/works/ux/#work-02");
  for (const id of ["01", "02", "03", "04"]) {
    await page.goto(url + "project/" + id + "/");
    await page.locator("#project img").evaluateAll((images) =>
      Promise.all(
        images.map((i) => {
          i.loading = "eager";
          return i.decode();
        }),
      ),
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
