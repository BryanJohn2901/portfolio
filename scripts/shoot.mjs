// Gera screenshots (hero 16:10 + página inteira p/ sites sem iframe). Uso: node scripts/shoot.mjs [slug...]
import fs from "node:fs";
import { chromium } from "playwright";
const projects = JSON.parse(fs.readFileSync("data/projects.json", "utf8"));
const only = process.argv.slice(2);
const list = projects.filter((p) => !only.length || only.includes(p.slug));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ["--no-sandbox"] });
let i = 0;
async function worker() {
  while (i < list.length) {
    const p = list[i++];
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    try {
      await page.goto(p.url, { waitUntil: "load", timeout: 30000 });
      await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
      // dispara animações de scroll/lazy-load e volta ao topo
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < Math.min(h, 6000); y += 600) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(120); }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(1800);
      await page.screenshot({ path: `public/shots/${p.slug}.jpg`, type: "jpeg", quality: 80 });
      if (!p.embed) {
        const hh = Math.min(h, 5200);
        await page.setViewportSize({ width: 1440, height: hh });
        await page.waitForTimeout(800);
        await page.screenshot({ path: `public/shots/${p.slug}-full.jpg`, type: "jpeg", quality: 72, clip: { x: 0, y: 0, width: 1440, height: hh } });
      }
      console.log("ok", p.slug);
    } catch (e) { console.log("ERRO", p.slug, e.message.split("\n")[0]); }
    await ctx.close();
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
await browser.close();
