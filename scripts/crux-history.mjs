// Real monthly field data for one origin, from the public Chrome UX Report dataset on BigQuery.
// node scripts/crux-history.mjs --origin https://example.com --from 2023-01 --to 2023-12 [--project my-project]
// Writes data/crux/<host>.csv and .svg. Months without data are left out, never estimated. Setup: scripts/README.md.
import { execSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";

const API = "https://bigquery.googleapis.com/bigquery/v2";
const TABLE = { project: "chrome-ux-report", dataset: "materialized", table: "device_summary" };
// p75 columns we can use. The table's schema decides which exist.
const METRICS = [
  ["p75_lcp", "ms"],
  ["p75_cls", ""],
  ["p75_inp", "ms"],
  ["p75_fid", "ms"],
  ["p75_fcp", "ms"],
  ["p75_ttfb", "ms"],
];
const DEVICES = ["phone", "desktop"];
const FREE_BYTES = 2 ** 40; // BigQuery free tier: 1 TiB of queries a month
const MIN_BILLED = 10 * 2 ** 20; // every query is billed as at least 10 MiB

const gib = (bytes) => `${(bytes / 2 ** 30).toFixed(2)} GiB`;
const fail = (message) => {
  throw new Error(message);
};

function gcloud(args, hint) {
  try {
    return execSync(`gcloud ${args}`, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return fail(hint);
  }
}

function readInput() {
  const { values } = parseArgs({
    options: { origin: { type: "string" }, from: { type: "string" }, to: { type: "string" }, project: { type: "string" } },
  });
  const month = /^\d{4}-(0[1-9]|1[0-2])$/;
  if (!values.origin || !month.test(values.from ?? "") || !month.test(values.to ?? "") || values.from > values.to) {
    fail("Usage: node scripts/crux-history.mjs --origin https://example.com --from YYYY-MM --to YYYY-MM [--project ID]");
  }
  const { origin, host } = new URL(values.origin);
  const project =
    values.project ||
    process.env.GOOGLE_CLOUD_PROJECT ||
    gcloud("config get-value project", "gcloud was not found. Follow scripts/README.md first.");
  if (!project || project === "(unset)") fail("No Google Cloud project set. Pass --project ID.");
  return { origin, host, from: values.from, to: values.to, project };
}

function client(project) {
  const token = gcloud("auth application-default print-access-token", "Not signed in. Run: gcloud auth application-default login");
  return async (path, body) => {
    const res = await fetch(`${API}${path}`, {
      method: body ? "POST" : "GET",
      headers: { authorization: `Bearer ${token}`, "x-goog-user-project": project, "content-type": "application/json" },
      body: body && JSON.stringify(body),
    });
    const json = await res.json();
    if (!res.ok) fail(`BigQuery said: ${json.error?.message ?? res.status}`);
    return json;
  };
}

// Bytes this project's queries have used since the 1st of the month. Listing jobs is free.
async function usedThisMonth(call, project) {
  const now = new Date();
  const since = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1);
  let used = 0;
  let pageToken = "";
  do {
    const page = await call(`/projects/${project}/jobs?projection=full&allUsers=true&maxResults=1000&minCreationTime=${since}&pageToken=${pageToken}`);
    for (const job of page.jobs ?? []) used += Number(job.statistics?.query?.totalBytesBilled ?? 0);
    pageToken = page.nextPageToken ?? "";
  } while (pageToken);
  return used;
}

function chart(rows, { origin, from, to }) {
  const W = 760;
  const H = 360;
  const box = { l: 56, r: 20, t: 58, b: 52 };
  const months = [];
  for (let [y, m] = from.split("-").map(Number); ; m === 12 ? (y++, (m = 1)) : m++) {
    const key = `${y}-${String(m).padStart(2, "0")}`;
    months.push(key);
    if (key >= to) break;
  }
  const seconds = (r) => Number(r.p75_lcp) / 1000;
  const points = rows.filter((r) => r.p75_lcp !== null);
  const max = Math.ceil(Math.max(2.5, ...points.map(seconds)) + 0.5);
  const x = (month) => box.l + (months.length === 1 ? 0.5 : months.indexOf(month) / (months.length - 1)) * (W - box.l - box.r);
  const y = (s) => H - box.b - (s / max) * (H - box.t - box.b);
  const colors = { phone: "#8a6a2f", desktop: "#151513" };

  const lines = DEVICES.map((device) => {
    const own = points.filter((r) => r.device === device);
    // A month with no data breaks the line.
    const path = own
      .map((r, i) => {
        const joined = i > 0 && months.indexOf(r.month) === months.indexOf(own[i - 1].month) + 1;
        return `${joined ? "L" : "M"}${x(r.month).toFixed(1)} ${y(seconds(r)).toFixed(1)}`;
      })
      .join(" ");
    const dots = own.map((r) => `<circle cx="${x(r.month).toFixed(1)}" cy="${y(seconds(r)).toFixed(1)}" r="3" fill="${colors[device]}"/>`).join("");
    return `<path d="${path}" fill="none" stroke="${colors[device]}" stroke-width="2"/>${dots}`;
  }).join("\n  ");
  const grid = Array.from(
    { length: max + 1 },
    (_, s) => `<path d="M${box.l} ${y(s)}H${W - box.r}" stroke="#d9d5cc"/><text x="${box.l - 8}" y="${y(s) + 4}" text-anchor="end">${s} s</text>`,
  ).join("");
  const every = Math.ceil(months.length / 10);
  const labels = months.map((m, i) => (i % every ? "" : `<text x="${x(m)}" y="${H - box.b + 18}" text-anchor="middle">${m}</text>`)).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="sans-serif" font-size="11" fill="#5d5d58">
  <rect width="${W}" height="${H}" fill="#fff"/>
  <text x="${box.l}" y="24" font-size="15" fill="#151513">${origin}: LCP, 75th percentile</text>
  <text x="${box.l}" y="42"><tspan fill="${colors.phone}">● phone</tspan>  <tspan fill="${colors.desktop}">● desktop</tspan></text>
  ${grid}${labels}
  ${lines}
  <text x="${box.l}" y="${H - 10}">Chrome UX Report field data for the whole site, ${from} to ${to}. Pulled ${new Date().toISOString().slice(0, 10)}.</text>
</svg>
`;
}

async function main() {
  const input = readInput();
  const { origin, host, from, to, project } = input;
  const call = client(project);

  const { schema } = await call(`/projects/${TABLE.project}/datasets/${TABLE.dataset}/tables/${TABLE.table}`);
  const columns = new Set(schema.fields.map((f) => f.name));
  for (const name of ["date", "origin", "device"]) {
    if (!columns.has(name)) fail(`The CrUX table has changed: no "${name}" column. Columns now: ${[...columns].join(", ")}`);
  }
  const metrics = METRICS.filter(([name]) => columns.has(name));
  if (!columns.has("p75_lcp")) fail(`The CrUX table has changed: no "p75_lcp" column. Columns now: ${[...columns].join(", ")}`);
  console.log(`p75 columns found: ${metrics.map(([name]) => name).join(", ")}`);

  const param = (name, type, value) => ({ name, parameterType: { type }, parameterValue: { value } });
  const query = {
    query: `SELECT FORMAT_DATE('%Y-%m', date) AS month, device, ${metrics.map(([name]) => name).join(", ")}
FROM \`${TABLE.project}.${TABLE.dataset}.${TABLE.table}\`
WHERE date BETWEEN @from AND @to AND origin = @origin AND device IN ('phone', 'desktop')
ORDER BY month, device`,
    useLegacySql: false,
    parameterMode: "NAMED",
    queryParameters: [param("from", "DATE", `${from}-01`), param("to", "DATE", `${to}-01`), param("origin", "STRING", origin)],
    location: "US",
    maxResults: 10000,
    timeoutMs: 120000,
  };

  const dry = await call(`/projects/${project}/queries`, { ...query, dryRun: true });
  const bytes = Math.max(Number(dry.totalBytesProcessed), MIN_BILLED);
  const used = await usedThisMonth(call, project);
  console.log(`Dry run: this query scans ${bytes.toLocaleString("en-US")} bytes (${gib(bytes)}). Used this month: ${gib(used)} of ${gib(FREE_BYTES)}.`);
  if (used + bytes > FREE_BYTES) fail("Stopped: this would go past the BigQuery free tier. Use a shorter range, or wait for next month.");

  // BigQuery itself refuses to run past this cap.
  const maximumBytesBilled = String(Math.min(Math.ceil(bytes * 1.05) + MIN_BILLED, FREE_BYTES - used));
  const result = await call(`/projects/${project}/queries`, { ...query, maximumBytesBilled });
  if (!result.jobComplete) fail("The query took over two minutes. Try a shorter range.");
  if (result.pageToken) fail("More rows than expected. Use a shorter range.");

  const names = result.schema.fields.map((f) => f.name);
  const rows = (result.rows ?? []).map((r) => Object.fromEntries(r.f.map((cell, i) => [names[i], cell.v])));
  if (rows.length === 0) {
    console.log(`No CrUX data for ${origin} from ${from} to ${to}. Nothing was saved.`);
    console.log("The origin must match exactly, so try it with or without www. Small sites are often not in the dataset.");
    return;
  }

  mkdirSync("data/crux", { recursive: true });
  const base = `data/crux/${host.replace(/[^a-z0-9.-]/gi, "_")}`;
  const header = ["origin", "month", "device", ...metrics.map(([name, unit]) => (unit ? `${name}_${unit}` : name)), "source", "pulled"];
  const pulled = new Date().toISOString().slice(0, 10);
  const source = `${TABLE.project}.${TABLE.dataset}.${TABLE.table}`;
  const lines = rows.map((r) => [origin, r.month, r.device, ...metrics.map(([name]) => r[name] ?? ""), source, pulled].join(","));
  writeFileSync(`${base}.csv`, [header.join(","), ...lines].join("\n") + "\n");
  writeFileSync(`${base}.svg`, chart(rows, input));
  console.log(`Saved ${rows.length} rows to ${base}.csv and a chart to ${base}.svg`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
