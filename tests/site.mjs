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
        // The header clips, so page overflow alone would miss a cut-off menu.
        for (const w of [width, 375, 414, 761, 941]) {
          await page.setViewportSize({ width: w, height: 844 });
          for (const item of [".contact", ".navigation a:last-child"]) {
            const box = await page.locator(item).boundingBox();
            assert(box.x + box.width <= w - 16, `${w} ${item} fits`);
          }
        }
        await page.setViewportSize({ width, height: 844 });
        const footer = page.locator(".site-footer");
        assert((await footer.boundingBox()).y >= page.viewportSize().height);
        await page.evaluate(() =>
          window.scrollTo(0, document.body.scrollHeight),
        );
        assert((await footer.boundingBox()).y < page.viewportSize().height);
        assert.equal(
          (await page.locator(".site-header").boundingBox()).y,
          0,
          width + " header stays",
        );
      }
      if (route === "/about/" && width <= 1000) {
        const statement = await page.locator(".statement").innerText();
        assert.match(statement, /듣고, 반복되는/);
        assert.match(statement, /확인해 화면을/);
      }
      if (count) assert.equal(await page.locator(".feature").count(), count);
      if (route === "/about/") {
        // Six closed projects. Three of them lead to their case study.
        const projects = page.locator("#projects details");
        assert.equal(await projects.count(), 6);
        assert.equal(await page.locator("#projects dl:visible").count(), 0);
        for (const summary of await projects.locator("summary").all())
          await summary.click();
        assert.equal(await page.locator("#projects dl:visible").count(), 6);
        assert.deepEqual(
          await projects
            .locator("a")
            .evaluateAll((all) => all.map((a) => a.pathname.slice(-12))),
          ["/project/01/", "/project/02/", "/project/03/"],
        );
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          width + " open projects fit",
        );
      }
      if (route.startsWith("/project/") || route === "/about/") {
        assert.equal(
          await page.evaluate(
            () => getComputedStyle(document.body).backgroundColor,
          ),
          "rgb(27, 27, 27)",
        );
        await page.locator(".site-header[data-dark]").waitFor();
      }
      if (route === "/works/") {
        // Menu text is black on orange and white, and white on dark sections.
        for (const [n, dark] of [false, true, true, false].entries()) {
          await page
            .locator(".feature")
            .nth(n)
            .evaluate((f) => window.scrollTo(0, f.offsetTop + 10));
          await page
            .locator(
              ".site-header" + (dark ? "[data-dark]" : ":not([data-dark])"),
            )
            .waitFor();
          await page.waitForFunction(
            (color) =>
              getComputedStyle(document.querySelector(".site-header .wordmark"))
                .color === color,
            dark ? "rgb(255, 255, 255)" : "rgb(0, 0, 0)",
          );
        }
        assert.deepEqual(await page.locator(".feature h2").allTextContents(), [
          "당근스토어",
          "NAVIS",
          "로고스 외국어대학교",
          "한국투자부동산신탁",
        ]);
        assert(
          await page.locator(".feature img").evaluateAll((images) =>
            Promise.all(
              images.map((i) => {
                i.loading = "eager";
                return i.decode().then(() => i.naturalWidth > 0);
              }),
            ).then((loaded) => loaded.every(Boolean)),
          ),
        );
        const language = page.locator(".nav-language select");
        await language.selectOption("ko");
        assert.equal(
          await page.locator(".navigation a").first().innerText(),
          "작업",
        );
        await language.selectOption("en");
        assert.equal(
          await page.locator(".navigation a").first().innerText(),
          "Works",
        );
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
    for (const [n, x] of [972, 1070, 1173].entries())
      await checkBox(`.navigation a:nth-child(${n + 1})`, { x });
    // Contact ends on the right margin, in both languages.
    const actions = [];
    for (const value of ["ko", "en"]) {
      await page.locator(".nav-language select").selectOption(value);
      const contact = await page.locator(".contact").boundingBox();
      assert(Math.abs(contact.x + contact.width - 1820 * scale) < 1.5);
      actions.push((await page.locator(".nav-language").boundingBox()).x);
    }
    assert(Math.abs(actions[0] - actions[1]) < 1, "language dropdown stays");
    await checkBox(".site-footer", { y: 1080 });
    await page.locator(".navigation a").first().click();
    await page.locator(".works-page").waitFor();
    // Each project fills the full width of the window.
    for (const box of await page
      .locator(".feature")
      .evaluateAll((all) => all.map((f) => f.getBoundingClientRect().toJSON())))
      assert(
        box.x === 0 && Math.abs(box.width - width) < 1,
        width + " feature",
      );
  }
  // Clicking the middle of any section, image included, opens its project.
  for (const id of ["01", "02", "03", "04"]) {
    await page.goto(url + "works/");
    await page.locator("#work-" + id).click();
    await page.waitForURL("**/project/" + id + "/");
  }
  await page.goto(url + "works/branding/");
  assert.equal(await page.locator(".feature").count(), 0);
  await page.goto(url + "works/ux/");
  await page.locator(".feature").first().click();
  await page.locator(".back").waitFor();
  await page.locator(".paging a").last().click();
  await page.waitForURL("**/project/02/?from=ux");
  await page.locator(".back").click();
  await page.waitForURL("**/works/ux/#work-02");
  await page.setViewportSize({ width: 1920, height: 1080 });
  for (const id of ["01", "02", "03", "04"]) {
    await page.goto(url + "project/" + id + "/");
    for (const box of await page
      .locator("#project img")
      .evaluateAll((all) => all.map((i) => i.getBoundingClientRect().toJSON())))
      assert(
        Math.abs(box.x) < 0.5 && Math.abs(box.width - 1920) < 0.5,
        id + " full-width image",
      );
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
