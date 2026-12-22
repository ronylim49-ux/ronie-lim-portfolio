/**
 * Turns the Vite build in dist/ into a self-contained index.html that also works
 * when double-clicked from the file system (file://), with no local server.
 *
 * JS and CSS are inlined; fonts, images and the PDF stay as relative sibling
 * files in dist/, which browsers allow over file://. Run via `npm run build`.
 */
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const sourcePath = join(dist, "app.html");
const htmlPath = join(dist, "index.html");

let html = readFileSync(sourcePath, "utf8");

// The source file's file:// handoff is only needed for the root index.html.
html = html.replace(
  /\s*<!-- Opening this source file[\s\S]*?-->\s*<script id="file-handoff">[\s\S]*?<\/script>/,
  "",
);

// Inline CSS and point its font URLs at dist/assets from the dist root.
const cssTag = /<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/;
const cssMatch = html.match(cssTag);
if (!cssMatch) throw new Error("Built CSS stylesheet not found in dist/index.html.");
const cssPath = resolve(dist, cssMatch[1]);
const css = readFileSync(cssPath, "utf8")
  .replace(/url\((['"]?)\.\/([^)'"]+)\1\)/g, (_, q, file) => `url(${q}./assets/${file}${q})`)
  .replace(/url\((['"]?)\/assets\/([^)'"]+)\1\)/g, (_, q, file) => `url(${q}./assets/${file}${q})`);
html = html.replace(cssTag, () => `<style>\n${css}\n</style>`);
rmSync(cssPath, { force: true });

// Inline the application bundle as an inline module (allowed over file://).
const jsTag = /<script type="module"[^>]*src="([^"]+\.js)"[^>]*><\/script>/;
const jsMatch = html.match(jsTag);
if (!jsMatch) throw new Error("Built JS bundle not found in dist/index.html.");
const jsPath = resolve(dist, jsMatch[1]);
const js = readFileSync(jsPath, "utf8").replace(/<\/script/gi, "<\\/script");
html = html.replace(jsTag, () => `<script type="module">\n${js}\n</script>`);
rmSync(jsPath, { force: true });

// Remove modulepreload hints (there are no external JS chunks to preload).
html = html.replace(/\s*<link rel="modulepreload"[^>]*>/g, "");

// Keep the above-the-fold portrait preload in the standalone build only.
html = html.replace(
  '<link rel="icon" type="image/svg+xml" href="./favicon.svg" />',
  '<link rel="icon" type="image/svg+xml" href="./favicon.svg" />\n    <link rel="preload" as="image" href="./images/portrait.webp" fetchpriority="high" />',
);

writeFileSync(htmlPath, html, "utf8");
rmSync(sourcePath, { force: true });
console.log(
  `Standalone dist/index.html ready (${Math.round(Buffer.byteLength(html) / 1024)} KB) — root index.html is the plain HTML resume.`,
);
