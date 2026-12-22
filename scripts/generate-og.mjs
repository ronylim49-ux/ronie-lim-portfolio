/**
 * Renders scripts/og.html to public/images/og-cover.jpg (1200 × 630)
 * using headless Chrome for the screenshot and sharp for JPEG encoding.
 * Run with `npm run og`.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const input = join(here, "og.html");
const output = join(root, "public", "images", "og-cover.jpg");

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const chrome = candidates.find((candidate) => existsSync(candidate));
if (!chrome) {
  console.error("Chrome/Edge was not found. Set CHROME_PATH to your browser executable.");
  process.exit(1);
}

const tmp = mkdtempSync(join(tmpdir(), "og-chrome-"));
const screenshot = join(tmp, "og.png");
const profile = join(tmp, "profile");

const result = spawnSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    "--virtual-time-budget=2500",
    `--user-data-dir=${profile}`,
    `--screenshot=${screenshot}`,
    pathToFileURL(input).href,
  ],
  { encoding: "utf8", timeout: 60_000 },
);

try {
  if (result.error || !existsSync(screenshot) || statSync(screenshot).size < 10_000) {
    console.error("Screenshot failed.");
    console.error(result.error?.message ?? result.stderr);
    process.exit(1);
  }

  mkdirSync(dirname(output), { recursive: true });
  await sharp(screenshot)
    .resize(1200, 630, { fit: "cover" })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(output);

  const meta = await sharp(output).metadata();
  const kb = Math.round(statSync(output).size / 1024);
  console.log(`OG cover written to public/images/og-cover.jpg (${meta.width}×${meta.height}, ${kb} KB)`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
