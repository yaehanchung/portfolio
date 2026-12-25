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
  // Expected boxes are Figma pixels (1920 frame) and scale with the window.
  for (const width of [1280, 1512, 1920, 2560]) {
    const scale = width / 1920;
    const height = Math.round(1080 * scale);
    await page.setViewportSize({ width, height });
    const checkBox = async (selector, expected) => {
      const box = await page.locator(selector).boundingBox();
      for (const [key, value] of Object.entries(expected)) {
        assert(
          Math.abs(box[key] - value * scale) < 1.5,
          width + " " + selector + " " + key,
        );
      }
    };
    await page.goto(url);
    await checkBox(".site-header", { height: 60 });
    for (const [n, x] of [972, 1070, 1173, 1284].entries())
      await checkBox(`.navigation a:nth-child(${n + 1})`, { x });
    await checkBox(".contact", { x: 1694 });
    await checkBox(".site-footer", { y: 1080, height: 700 });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await checkBox(".site-footer", { y: 380 });
    await page.locator(".navigation a").first().click();
    await page.locator(".work-list").waitFor();
    const preview = { x: 825.1, y: 245.56, width: 419, height: 260 };
    await checkBox(".works-index h1", { x: 825.1, y: 120.56, height: 95 });
    await checkBox(".works-index .filters", { x: 1261.1, y: 179.07 });
    await checkBox(".work-preview", preview);
    await checkBox(".work-list", {
      x: 1321,
      y: 245.56,
      width: 499.86,
      height: 442,
    });
    await page.locator("#work-04").hover();
    await checkBox(".work-preview img", preview);
    await checkBox(".work-wall", { x: 0, y: 60, width: 765, height: 1020 });
    assert(await page.locator(".wall-card[data-active]").count());
  }
  await page.setViewportSize({ width: 1920, height: 1080 });
  // A wall card opens its project and lights up the matching row. Follow the
  // pointer position, since the cards are tilted and moving.
  await page.goto(url + "works/ai/");
  await page.locator(".work-wall").waitFor();
  await page.mouse.move(380, 500);
  await page.locator("#work-03[data-active]").waitFor();
  await page.mouse.click(380, 500);
  await page.waitForURL("**/project/03/?from=ai");
  await page.goto(url + "works/branding/");
  assert.equal(await page.locator(".work-wall").count(), 0);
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
