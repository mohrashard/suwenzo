// Shared Google settings for the growth scripts. Access is read-only.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

try {
  process.loadEnvFile(".env.local");
} catch (e) {
  if (e.code !== "ENOENT") throw e;
}

export const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
export const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
export const GA4_PROPERTY_ID = process.env.GA4_PROPERTY_ID;
export const REDIRECT = "http://localhost:3000/api/auth/callback";
export const SCOPES = [
  "https://www.googleapis.com/auth/webmasters.readonly",
  "https://www.googleapis.com/auth/analytics.readonly",
];
// Outside the repo, so the token can never be committed.
export const TOKEN_FILE = path.join(os.homedir(), ".suwenzo", "google-token.json");

export async function requestToken(params) {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({ client_id: CLIENT_ID, client_secret: CLIENT_SECRET, ...params }),
    signal: AbortSignal.timeout(20000),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error_description || data.error || `HTTP ${res.status}`);
  return data;
}

export async function getAccessToken() {
  if (!CLIENT_ID || !CLIENT_SECRET || !fs.existsSync(TOKEN_FILE)) return null;
  const { refresh_token } = JSON.parse(fs.readFileSync(TOKEN_FILE, "utf8"));
  return (await requestToken({ refresh_token, grant_type: "refresh_token" })).access_token;
}
