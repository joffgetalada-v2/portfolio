// Prints /agencies to public/Joffrey-Getalada-Agency-Partner.pdf with the installed Chrome.
// Builds and serves the site itself. NEXT_PUBLIC_SITE_URL is the address printed on the sheet.
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const PORT = 3217;
const OUT = resolve("public/Joffrey-Getalada-Agency-Partner.pdf");
const NEXT = resolve("node_modules/next/dist/bin/next");

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
if (!process.env.NEXT_PUBLIC_SITE_URL) {
  fail('Set NEXT_PUBLIC_SITE_URL first: it is printed on the sheet.\nPowerShell: $env:NEXT_PUBLIC_SITE_URL = "https://your-site"; npm run agencies-pdf');
}

const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((p) => p && existsSync(p));
if (!chrome) fail("Chrome not found. Set CHROME_PATH to its location.");

if (spawnSync(process.execPath, [NEXT, "build"], { stdio: "inherit" }).status !== 0) fail("The build failed.");

const server = spawn(process.execPath, [NEXT, "start", "-p", String(PORT)], { stdio: "ignore" });
const userData = mkdtempSync(join(tmpdir(), "agencies-pdf-"));
try {
  const url = `http://localhost:${PORT}/agencies`;
  let ready = false;
  for (let i = 0; i < 60 && !ready; i++) {
    ready = await fetch(url).then((r) => r.ok, () => false);
    if (!ready) await new Promise((r) => setTimeout(r, 500));
  }
  if (!ready) throw new Error(`The site did not start on port ${PORT}.`);

  rmSync(OUT, { force: true });
  execFileSync(
    chrome,
    ["--headless=new", `--user-data-dir=${userData}`, "--no-first-run", "--no-pdf-header-footer", "--virtual-time-budget=8000", `--print-to-pdf=${OUT}`, url],
    { stdio: "ignore", timeout: 60_000 },
  );
  const pages = Math.max(...[...readFileSync(OUT, "latin1").matchAll(/\/Count (\d+)/g)].map((m) => Number(m[1])));
  if (pages !== 1) throw new Error(`The sheet is ${pages} pages, it should be 1. Shorten the copy or tighten src/app/agencies/print.css.`);
  console.log(`Saved ${OUT} (1 page).`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  server.kill();
  try {
    rmSync(userData, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  } catch {} // Chrome can hold its profile for a moment; the system clears temp folders.
}
