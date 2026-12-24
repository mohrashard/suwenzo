// One-time Google sign-in, run by the owner: npm run growth:login
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import crypto from "node:crypto";
import { spawn } from "node:child_process";
import { CLIENT_ID, CLIENT_SECRET, REDIRECT, SCOPES, TOKEN_FILE, requestToken } from "./google.mjs";

if (!CLIENT_ID || !CLIENT_SECRET) {
  console.error("Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to .env.local first. See growth/README.md.");
  process.exit(1);
}

const state = crypto.randomBytes(24).toString("hex");
const url =
  "https://accounts.google.com/o/oauth2/v2/auth?" +
  new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT,
    response_type: "code",
    scope: SCOPES.join(" "),
    access_type: "offline",
    prompt: "consent",
    state,
  });

const timer = setTimeout(() => {
  console.error("No sign-in after 10 minutes. Run the command again.");
  process.exit(1);
}, 600000);

const server = http.createServer(async (req, res) => {
  const q = new URL(req.url, REDIRECT);
  if (q.pathname !== "/api/auth/callback" || q.searchParams.get("state") !== state) {
    res.writeHead(404).end("Not found");
    return;
  }
  let message;
  try {
    if (q.searchParams.get("error")) throw new Error(q.searchParams.get("error"));
    const token = await requestToken({
      code: q.searchParams.get("code"),
      grant_type: "authorization_code",
      redirect_uri: REDIRECT,
    });
    const granted = (token.scope || "").split(" ");
    if (!SCOPES.every((s) => granted.includes(s))) throw new Error("tick both permission boxes");
    if (!token.refresh_token) throw new Error("Google sent no long-term token");
    fs.mkdirSync(path.dirname(TOKEN_FILE), { recursive: true });
    fs.writeFileSync(TOKEN_FILE, JSON.stringify({ refresh_token: token.refresh_token }), { mode: 0o600 });
    message = "Connected. You can close this tab.";
  } catch (e) {
    message = `Sign-in failed: ${e.message}. Run the command again.`;
    process.exitCode = 1;
  }
  res.writeHead(200, { "content-type": "text/plain; charset=utf-8", connection: "close" }).end(message);
  console.log(message);
  clearTimeout(timer);
  server.close();
});

server.on("error", (e) => {
  console.error(e.code === "EADDRINUSE" ? "Port 3000 is busy. Stop the dev server, then try again." : e.message);
  process.exit(1);
});
server.listen(3000, "localhost", () => {
  console.log(`Opening Google in your browser. If it does not open, visit:\n\n${url}\n`);
  if (process.platform === "win32") {
    spawn("rundll32", ["url.dll,FileProtocolHandler", url], { stdio: "ignore" }).on("error", () => {});
  }
});
