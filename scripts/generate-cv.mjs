/**
 * Generates public/Ronie_Lim_Resume.pdf from scripts/cv.html using the
 * locally installed Chrome in headless mode. Run with `npm run cv`.
 *
 * Override the browser path with the CHROME_PATH environment variable.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const input = join(here, "cv.html");
const output = join(root, "public", "Ronie_Lim_Resume.pdf");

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

mkdirSync(dirname(output), { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "cv-chrome-"));

const result = spawnSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    `--user-data-dir=${profile}`,
    "--no-pdf-header-footer",
    "--print-to-pdf-no-header",
    "--run-all-compositor-stages-before-draw",
    "--virtual-time-budget=2000",
    `--print-to-pdf=${output}`,
    pathToFileURL(input).href,
  ],
  { encoding: "utf8", timeout: 60_000 },
);

try {
  rmSync(profile, { recursive: true, force: true });
} catch {
  // The temporary Chrome profile is best-effort cleanup.
}

if (result.error) {
  console.error("Failed to launch Chrome:", result.error.message);
  process.exit(1);
}

if (!existsSync(output) || statSync(output).size < 10_000) {
  console.error("PDF was not generated.");
  console.error(result.stderr || result.stdout);
  process.exit(1);
}

const kb = Math.round(statSync(output).size / 1024);
console.log(`CV written to public/Ronie_Lim_Resume.pdf (${kb} KB)`);
