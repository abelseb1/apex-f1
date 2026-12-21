import { readFileSync } from "node:fs";
import { formatLapTime, summarizeLaps } from "../lib/api/openf1Laps.ts";

try {
  const file = process.argv[2] ?? new URL("./laps.json", import.meta.url);
  const rows = JSON.parse(readFileSync(file, "utf8"));
  if (!Array.isArray(rows)) throw new Error("Expected an array of OpenF1 laps.");

  const summaries = summarizeLaps(rows);
  if (!summaries.size) throw new Error("No timed laps found.");
  const output = Array.from(summaries, ([driver, { timedLaps, latest, fastest }]) => ({
    driver,
    timedLaps,
    lastLap: latest.lapNumber,
    lastTime: formatLapTime(latest.duration),
    bestLap: fastest.lapNumber,
    bestTime: formatLapTime(fastest.duration)
  }));
  console.log(JSON.stringify(output, null, 2));
} catch (error) {
  console.error("Cannot summarize laps.", error.message);
  process.exitCode = 1;
}
