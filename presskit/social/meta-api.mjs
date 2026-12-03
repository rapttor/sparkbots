// Shared by the Meta publishing scripts (fb-schedule.mjs, ig-publish.mjs).
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

export const GRAPH = "https://graph.facebook.com/v23.0";
export const PAGE_ID = process.env.FACEBOOK_PAGE_ID ?? "108418835867524"; // RAPTTOR
export const INSTAGRAM = { id: "17841400997263145", username: "rapttor" };

/** The Page token stored by `facebook-cli login` (~/.facebook-mcp/pages.json), if there is one. */
export function storedPageToken(pageId) {
  const file = join(homedir(), ".facebook-mcp/pages.json");
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")).find((p) => p.id === pageId)?.accessToken : undefined;
}

/** One Graph API call. The token travels in a header, never in a URL. Nothing is retried: a retry could post twice. */
export async function api(url, token, init = {}) {
  const response = await fetch(url, { ...init, headers: { Authorization: `OAuth ${token}`, ...init.headers }, signal: AbortSignal.timeout(300_000) });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || body.error) throw new Error(body.error?.error_user_msg ?? body.error?.message ?? body.debug_info?.message ?? `HTTP ${response.status}`);
  return body;
}

/** Every entry of a list, following Meta's "next page" links. */
export async function listAll(url, token) {
  const all = [];
  while (url) {
    const page = await api(url, token);
    all.push(...page.data);
    url = page.paging?.next;
  }
  return all;
}

export const postJson = (fields) => ({ method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(fields) });

/** Sends a local file to the upload address Meta handed out; any other host is refused. */
export async function upload(url, token, file) {
  if (new URL(url).hostname !== "rupload.facebook.com") throw new Error("unexpected upload host, nothing sent");
  return api(url, token, { method: "POST", headers: { offset: "0", file_size: String(file.length), "Content-Type": "application/octet-stream" }, body: file });
}
