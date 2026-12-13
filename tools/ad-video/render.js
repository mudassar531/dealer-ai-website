// Renders scene.html frame by frame and encodes an MP4 with ffmpeg.
// Usage: node tools/ad-video/render.js [--stills 1,3.8,6.9,9.6] [--out public/media]
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const args = process.argv.slice(2);
const flag = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : def;
};
const scene = "file://" + path.resolve(__dirname, "scene.html");
const outDir = path.resolve(flag("--out", path.join(__dirname, "..", "..", "public", "media")));
const stills = flag("--stills", null);
const FPS = 30;
const DURATION = 10;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1 });
  await page.goto(scene, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  fs.mkdirSync(outDir, { recursive: true });

  if (stills) {
    for (const t of stills.split(",").map(Number)) {
      await page.evaluate((tt) => window.render(tt), t);
      await page.screenshot({ path: path.join(outDir, `still-${t}.jpg`), type: "jpeg", quality: 85 });
    }
    await browser.close();
    return;
  }

  const frames = fs.mkdtempSync(path.join(require("os").tmpdir(), "adframes-"));
  const total = FPS * DURATION;
  for (let i = 0; i < total; i++) {
    await page.evaluate((tt) => window.render(tt), i / FPS);
    await page.screenshot({ path: path.join(frames, `f${String(i).padStart(4, "0")}.jpg`), type: "jpeg", quality: 92 });
  }
  // Poster: the SOLD moment
  await page.evaluate(() => window.render(7.0));
  await page.screenshot({ path: path.join(outDir, "rooftopiq-ad-poster.jpg"), type: "jpeg", quality: 82 });
  await browser.close();

  execFileSync("ffmpeg", [
    "-y", "-loglevel", "error",
    "-framerate", String(FPS),
    "-i", path.join(frames, "f%04d.jpg"),
    "-c:v", "libx264", "-preset", "slow", "-crf", "24",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart",
    path.join(outDir, "rooftopiq-ad.mp4"),
  ]);
  fs.rmSync(frames, { recursive: true, force: true });
  console.log("wrote", path.join(outDir, "rooftopiq-ad.mp4"));
})();
