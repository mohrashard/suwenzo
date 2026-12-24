// Pulls Search Console and GA4 data into growth/data/ (gitignored). Read-only.
// Exit codes: 0 = Search Console data saved, 1 = failed, 2 = the owner has not connected Google.
import fs from "node:fs";
import { getAccessToken, GA4_PROPERTY_ID } from "./google.mjs";

const HOST = "www.suwenzo.com";
const PROPERTIES = ["sc-domain:suwenzo.com", `https://${HOST}/`];
const OUT = "growth/data";
const ROW_LIMIT = 5000;

const day = (ago) => new Date(Date.now() - ago * 864e5).toISOString().slice(0, 10);
// Search Console lags by about three days, so both 28-day windows end before that.
const RANGES = {
  current: { startDate: day(30), endDate: day(3) },
  previous: { startDate: day(58), endDate: day(31) },
};

let token;
try {
  token = await getAccessToken();
} catch (e) {
  console.error(`Google sign-in failed (${e.message}). The owner should run: npm run growth:login`);
  process.exit(2);
}
if (!token) {
  console.error("Google is not connected. The owner should follow growth/README.md.");
  process.exit(2);
}

async function api(url, body) {
  const res = await fetch(url, {
    method: body ? "POST" : "GET",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || `HTTP ${res.status}`);
  return data;
}

async function searchConsole() {
  const { siteEntry = [] } = await api("https://www.googleapis.com/webmasters/v3/sites");
  const siteUrl = PROPERTIES.find((p) =>
    siteEntry.some((s) => s.siteUrl === p && s.permissionLevel !== "siteUnverifiedUser")
  );
  if (!siteUrl) throw new Error("this Google account cannot see suwenzo.com in Search Console");

  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`;
  const query = async (range, dimensions) => {
    const { rows = [] } = await api(endpoint, { ...range, dimensions, rowLimit: ROW_LIMIT });
    if (rows.length === ROW_LIMIT) console.warn(`Search Console rows for ${dimensions} were cut at ${ROW_LIMIT}.`);
    return rows.map(({ keys = [], ...m }) => ({
      ...Object.fromEntries(dimensions.map((d, i) => [d, keys[i]])),
      ...m,
    }));
  };

  const jobs = { daily: query(RANGES.current, ["date"]), queryPages: query(RANGES.current, ["query", "page"]) };
  for (const [name, range] of Object.entries(RANGES)) {
    jobs[`${name}Totals`] = query(range, []);
    jobs[`${name}Queries`] = query(range, ["query"]);
    jobs[`${name}Pages`] = query(range, ["page"]);
  }
  const names = Object.keys(jobs);
  const results = await Promise.all(Object.values(jobs));
  return { siteUrl, ...Object.fromEntries(names.map((n, i) => [n, results[i]])), indexing: await indexing(siteUrl) };
}

async function indexing(siteUrl) {
  const res = await fetch(`https://${HOST}/sitemap.xml`, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`sitemap returned HTTP ${res.status}`);
  const urls = [...(await res.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const out = [];
  const next = async () => {
    for (let url; (url = urls.shift()); ) {
      try {
        const data = await api("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
          inspectionUrl: url,
          siteUrl,
        });
        const r = data.inspectionResult?.indexStatusResult ?? {};
        out.push({ url, verdict: r.verdict, state: r.coverageState, lastCrawl: r.lastCrawlTime });
      } catch (e) {
        out.push({ url, state: "not verified", error: e.message });
      }
    }
  };
  await Promise.all(Array.from({ length: 8 }, next));
  return out.sort((a, b) => a.url.localeCompare(b.url));
}

async function analytics() {
  if (!GA4_PROPERTY_ID) throw new Error("GA4_PROPERTY_ID is not set in .env.local");
  const report = async (range, dimensions, metrics, eventName) => {
    const data = await api(`https://analyticsdata.googleapis.com/v1beta/properties/${GA4_PROPERTY_ID}:runReport`, {
      dateRanges: [range],
      dimensions: dimensions.map((name) => ({ name })),
      metrics: metrics.map((name) => ({ name })),
      limit: "1000",
      ...(eventName && {
        dimensionFilter: { filter: { fieldName: "eventName", stringFilter: { value: eventName } } },
      }),
    });
    return (data.rows ?? []).map((r) => ({
      ...Object.fromEntries(dimensions.map((d, i) => [d, r.dimensionValues[i].value])),
      ...Object.fromEntries(metrics.map((m, i) => [m, Number(r.metricValues[i].value)])),
    }));
  };
  const out = {};
  await Promise.all(
    Object.entries(RANGES).map(async ([name, range]) => {
      [out[`${name}Channels`], out[`${name}LandingPages`], out[`${name}WhatsappClicks`]] = await Promise.all([
        report(range, ["sessionDefaultChannelGroup"], ["sessions", "totalUsers"]),
        report(range, ["landingPage"], ["sessions"]),
        report(range, ["pagePath"], ["eventCount"], "whatsapp_click"),
      ]);
    })
  );
  return out;
}

const save = (name, data) => {
  const json = JSON.stringify({ fetchedAt: new Date().toISOString(), ranges: RANGES, ...data }, null, 1);
  fs.mkdirSync(`${OUT}/${name}`, { recursive: true });
  fs.writeFileSync(`${OUT}/${name}/${day(0)}.json`, json);
  fs.writeFileSync(`${OUT}/${name}/latest.json`, json);
  console.log(`Saved ${OUT}/${name}/latest.json`);
};

const [gsc, ga4] = await Promise.allSettled([searchConsole(), analytics()]);
if (gsc.status === "fulfilled") save("gsc", gsc.value);
else {
  console.error(`Search Console failed: ${gsc.reason.message}`);
  process.exitCode = 1;
}
if (ga4.status === "fulfilled") save("ga4", ga4.value);
else console.error(`Analytics skipped: ${ga4.reason.message}`);
