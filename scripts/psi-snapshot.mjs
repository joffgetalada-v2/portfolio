// Today's PageSpeed Insights results for a list of URLs, added to data/psi/snapshots.csv.
// node scripts/psi-snapshot.mjs https://example.com https://example.com/page
// With PSI_API_KEY: lab and field data from Google. Without it: a local Lighthouse run, lab data only.
import { execSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const OUT = "data/psi/snapshots.csv";
const HEADER = [
  "date", "url", "device", "source", "lab_score", "lab_lcp_ms", "lab_cls", "lab_tbt_ms",
  "field_scope", "field_lcp_ms", "field_cls", "field_inp_ms", "field_fcp_ms", "field_ttfb_ms",
];

const lab = (r) => [
  r.categories.performance.score === null ? "" : Math.round(r.categories.performance.score * 100),
  Math.round(r.audits["largest-contentful-paint"].numericValue ?? NaN) || "",
  r.audits["cumulative-layout-shift"].numericValue?.toFixed(3) ?? "",
  Math.round(r.audits["total-blocking-time"].numericValue ?? NaN),
];

function field(experience) {
  const m = experience?.metrics;
  if (!m) return ["none", "", "", "", "", ""];
  const p75 = (name) => m[name]?.percentile ?? "";
  const cls = p75("CUMULATIVE_LAYOUT_SHIFT_SCORE");
  return [
    // PageSpeed falls back to the whole site when the page itself has too little traffic.
    experience.origin_fallback ? "whole site" : "this page",
    p75("LARGEST_CONTENTFUL_PAINT_MS"),
    cls === "" ? "" : cls / 100,
    p75("INTERACTION_TO_NEXT_PAINT"),
    p75("FIRST_CONTENTFUL_PAINT_MS"),
    p75("EXPERIMENTAL_TIME_TO_FIRST_BYTE"),
  ];
}

async function fromPsi(url, device) {
  const query = new URLSearchParams({ url, strategy: device, category: "performance" });
  const res = await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${query}`, {
    headers: { "x-goog-api-key": process.env.PSI_API_KEY },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error?.message ?? `HTTP ${res.status}`);
  return ["PageSpeed Insights", ...lab(json.lighthouseResult), ...field(json.loadingExperience)];
}

function fromLighthouse(url, device) {
  const dir = mkdtempSync(join(tmpdir(), "psi-"));
  try {
    const out = join(dir, "report.json");
    const preset = device === "desktop" ? "--preset=desktop" : "";
    // The URL goes in as an environment variable, so nothing in it is read as shell syntax.
    const ref = process.platform === "win32" ? '"%PSI_TARGET%"' : '"$PSI_TARGET"';
    try {
      execSync(`npx --yes lighthouse@12 ${ref} ${preset} --quiet --only-categories=performance --output=json --output-path="${out}" --chrome-flags="--headless=new"`, {
        env: { ...process.env, PSI_TARGET: url },
        stdio: "ignore",
      });
    } catch (error) {
      // On Windows, Lighthouse can fail while clearing its temp folder after the report is saved.
      if (!existsSync(out)) throw error;
    }
    const report = JSON.parse(readFileSync(out, "utf8"));
    if (report.runtimeError) throw new Error(report.runtimeError.message);
    return ["Lighthouse, local", ...lab(report), "none", "", "", "", "", ""];
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const urls = process.argv.slice(2).map((u) => (URL.canParse(u) && /^https?:$/.test(new URL(u).protocol) ? new URL(u).href : null));
if (urls.length === 0 || urls.includes(null)) {
  console.error("Usage: node scripts/psi-snapshot.mjs https://example.com [more URLs]");
  process.exit(1);
}
if (!process.env.PSI_API_KEY) console.log("PSI_API_KEY is not set, so this runs Lighthouse here: lab data only.");

mkdirSync("data/psi", { recursive: true });
if (!existsSync(OUT)) writeFileSync(OUT, HEADER.join(",") + "\n");
const date = new Date().toISOString().slice(0, 10);
const cell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replaceAll('"', '""')}"` : v);
// One at a time: runs side by side slow each other down and skew the scores.
for (const url of urls) {
  for (const device of ["mobile", "desktop"]) {
    try {
      const row = [date, url, device, ...(process.env.PSI_API_KEY ? await fromPsi(url, device) : fromLighthouse(url, device))];
      appendFileSync(OUT, row.map(cell).join(",") + "\n");
      console.log(`${url} ${device}: score ${row[4]}, LCP ${row[5]} ms`);
    } catch (error) {
      console.error(`${url} ${device}: failed, nothing saved. ${error.message}`);
      process.exitCode = 1;
    }
  }
}
console.log(`Results are in ${OUT}`);
