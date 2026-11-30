// render.mjs — renders page.html to entry.png with a local Chromium.
//
// The VM's Chromium has no network access, so the page is loaded from a
// file:// URL and must not reference anything remote (it does not: system
// serif fonts and inline SVG only). The contest caps the image at
// 1024x1024 pixels, so the viewport is exactly that and the screenshot is
// the whole viewport, byte-stable across runs.

import { chromium } from "/opt/hatch/skills/spaces/ts-runtime/dist/node_modules/playwright/index.mjs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const pageUrl = "file://" + join(here, "page.html");
const outPath = join(here, "entry.png");

const browser = await chromium.launch({
  executablePath: "/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome",
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
  await page.goto(pageUrl, { waitUntil: "load" });
  await page.screenshot({ path: outPath });
  console.log("rendered " + outPath);
} finally {
  await browser.close();
}
