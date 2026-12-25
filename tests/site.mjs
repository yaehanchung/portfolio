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
      if (route === "/") {
        const footer = page.locator(".site-footer");
        assert((await footer.boundingBox()).y >= page.viewportSize().height);
        await page.evaluate(() =>
          window.scrollTo(0, document.body.scrollHeight),
        );
        assert((await footer.boundingBox()).y < page.viewportSize().height);
        assert.equal((await page.locator(".site-header").boundingBox()).y, 0);
      }
      if (route === "/about/" && width <= 1000) {
        const statement = await page.locator(".statement").innerText();
        assert.match(statement, /듣고, 반복되는/);
        assert.match(statement, /확인해 화면을/);
      }
      if (count) assert.equal(await page.locator(".work").count(), count);
      if (route === "/works/") {
        assert.equal(await page.locator(".work-row").count(), 6);
        assert.deepEqual(await page.locator(".filters a").allTextContents(), [
          "ALL",
          "UX Research",
          "GUI",
          "AI Design",
        ]);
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
  await page.setViewportSize({ width: 1920, height: 1080 });
  const checkBox = async (selector, expected) => {
    const box = await page.locator(selector).boundingBox();
    for (const [key, value] of Object.entries(expected)) {
      assert(Math.abs(box[key] - value) < 1, selector + " " + key);
    }
  };
  await page.goto(url);
  await checkBox(".site-footer", { y: 1080, height: 700 });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await checkBox(".site-footer", { y: 380 });
  await page.locator(".navigation a").first().click();
  await page.locator(".work-list").waitFor();
  await checkBox(".work-preview", {
    x: 825.1,
    y: 245.56,
    width: 419,
    height: 260,
  });
  await checkBox(".work-list", {
    x: 1321,
    y: 245.56,
    width: 499.86,
    height: 442,
  });
  await page.locator("#work-04").hover();
  await checkBox("#work-04 img", {
    x: 825.1,
    y: 245.56,
    width: 419,
    height: 260,
  });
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
