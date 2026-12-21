import { randomUUID } from "node:crypto";
import { rename, unlink, writeFile } from "node:fs/promises";
import { getLiveTimingSnapshot } from "../lib/api/openf1Client";
import { verifySeason } from "./validate-snapshot";
import { userAgent } from "../lib/api/http";

const year = new Date().getUTCFullYear();
const jolpica: Record<string, { payload: unknown; fetchedAt: string }> = {};
async function collect(path: string) {
  await new Promise(resolve => setTimeout(resolve, 1100));
  const baseUrl = process.env.JOLPICA_BASE_URL ?? "https://api.jolpi.ca/ergast/f1";
  const response = await fetch(`${baseUrl}${path}`, {
    headers: { Accept: "application/json", "User-Agent": userAgent },
    signal: AbortSignal.timeout(15_000)
  });
  if (!response.ok) throw new Error(`Snapshot stopped at ${path}: HTTP ${response.status}`);
  const json = await response.json();
  if (!json.MRData) throw new Error("Snapshot stopped: invalid provider data");
  jolpica[path] = { payload: json.MRData, fetchedAt: new Date().toISOString() };
  return json.MRData;
}
const { round, results } = await verifySeason(year, collect);
const timing = await getLiveTimingSnapshot();
if (timing.source !== "OpenF1" || timing.status !== "Historical" || !timing.rows.length ||
    new Date(timing.sessionDate ?? "").getUTCFullYear() !== year) {
  throw new Error("Snapshot stopped: a verified completed session for this season is required");
}

// Stage beside the destination so a failed write cannot truncate the previous snapshot.
const destination = new URL("../lib/api/verified-snapshot.json", import.meta.url);
const staged = new URL(`verified-snapshot.${randomUUID()}.tmp`, destination);
try {
  await writeFile(staged, JSON.stringify({ jolpica, timing }), { flag: "wx" });
  await rename(staged, destination);
} catch (error) {
  await unlink(staged).catch(() => {});
  throw error;
}
console.log(JSON.stringify({ season: year, round, results, timingRows: timing.rows.length, capturedAt: timing.lastUpdated }));
