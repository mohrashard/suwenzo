// Builds the site and runs every quality check: npm run growth:check
// Run it before the owner sees a change. Exit 0 = all passed.
import { spawn, spawnSync, execFileSync } from "node:child_process";
import net from "node:net";

const NEXT = "node_modules/next/dist/bin/next";

const run = (args, env) =>
  new Promise((resolve) => {
    const child = spawn(process.execPath, args, { env: { ...process.env, ...env } });
    let out = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (out += d));
    child.on("close", (code) => resolve({ code, out }));
  });

const freePort = () =>
  new Promise((resolve, reject) => {
    const probe = net.createServer().on("error", reject);
    probe.listen(0, () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });

async function privacyCheck() {
  const port = await freePort();
  const server = spawn(process.execPath, [NEXT, "start", "-p", String(port)], { stdio: "ignore" });
  try {
    for (let i = 0; ; i++) {
      try {
        await fetch(`http://localhost:${port}/robots.txt`);
        break;
      } catch {
        if (i === 60) return { code: 1, out: "[FAIL] the built site did not start" };
        await new Promise((r) => setTimeout(r, 500));
      }
    }
    const result = await run(["scripts/verify-privacy-leak.mjs"], { PORT: String(port) });
    // The script only warns when an endpoint is down, which would hide a leak.
    if (result.out.includes("[WARN]")) result.code = 1;
    return result;
  } finally {
    // next start has a child process of its own, so stop the whole tree.
    if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(server.pid), "/t", "/f"]);
    else server.kill();
  }
}

const build = await run([NEXT, "build"]);
if (build.code) {
  console.error(`FAIL  build\n${build.out.slice(-3000)}`);
  process.exit(1);
}
console.log("PASS  build");

const jobs = {
  "SEO rules": run(["scripts/seo-check.mjs"]),
  schema: run(["scripts/validate-schema.mjs"]),
  links: run(["scripts/crawl-links.mjs"]),
  dashes: run(["scripts/scan-em-dashes.mjs"]),
  "privacy leaks": privacyCheck(),
};
let failed = false;
await Promise.all(
  Object.entries(jobs).map(async ([name, job]) => {
    const { code, out } = await job;
    // Some of these scripts print a failure but still exit 0.
    const problems = out
      .split("\n")
      .filter((l) => /\[(FAIL\]|LEAK|WARN\])|^HIT in|Syntax Errors: [1-9]|^\s+\/\S* -> /.test(l));
    const bad = code !== 0 || problems.some((l) => !l.includes("[WARN]"));
    failed ||= bad;
    console.log(`${bad ? "FAIL" : "PASS"}  ${name}`);
    if (bad) console.log(problems.map((l) => l.slice(0, 240)).join("\n") || out.slice(-1500));
  })
);

// Not a failure, but the owner should read these lines before publishing.
const added = execFileSync("git", ["diff", "HEAD", "--unified=0", "--", "src"], { encoding: "utf8" })
  .split("\n")
  .filter((l) => /^\+(?!\+\+ )/.test(l))
  .filter((l) => /\d+\s?%|guarantee|complian|certified|testimonial|trusted by|\bfree\b|\bcures?\b|\bAct\b|\bSection \d/i.test(l));
if (added.length) console.log(`\nCLAIMS TO VERIFY\n${added.map((l) => l.slice(0, 240)).join("\n")}`);
const untracked = execFileSync("git", ["ls-files", "-o", "--exclude-standard", "src"], { encoding: "utf8" }).trim();
if (untracked) console.log(`\nNEW FILES, READ IN FULL\n${untracked}`);

process.exitCode = failed ? 1 : 0;
