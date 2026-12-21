/** Pure OpenF1 /laps utilities. All durations are in seconds. */
export interface TimedLap {
  lapNumber: number;
  duration: number;
  sectors: [number | null, number | null, number | null];
}

export interface LapSummary {
  timedLaps: number;
  latest: TimedLap;
  fastest: TimedLap;
}

function positiveNumber(value: unknown): number | null {
  if (typeof value === "string" && /^\d+(?:\.\d+)?$/.test(value.trim())) value = Number(value);
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;
}

function positiveInteger(value: unknown): number | null {
  const n = positiveNumber(value);
  return Number.isSafeInteger(n) ? n : null;
}

/**
 * Summarize one session by driver number. Only complete lap times count.
 * Resolve duplicate lap numbers before finding the fastest lap, since a
 * correction may make a previously fastest lap slower.
 */
export function summarizeLaps(rows: readonly unknown[]): Map<number, LapSummary> {
  const drivers = new Map<number, Map<number, { start: number; lap: TimedLap }>>();
  let session: number | null = null;
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const raw = row as Record<string, unknown>;
    const driver = positiveInteger(raw.driver_number);
    const lapNumber = positiveInteger(raw.lap_number);
    const duration = positiveNumber(raw.lap_duration);
    if (!driver || !lapNumber || !duration) continue;

    const key = positiveInteger(raw.session_key);
    if (key && session && key !== session) throw new RangeError("Supply laps for one session at a time.");
    if (key) session = key;

    const laps = drivers.get(driver) ?? new Map<number, { start: number; lap: TimedLap }>();
    const parsed = typeof raw.date_start === "string" ? Date.parse(raw.date_start) : NaN;
    const start = Number.isFinite(parsed) ? parsed : -Infinity;
    const previous = laps.get(lapNumber);
    if (previous && previous.start > start) continue;
    const lap: TimedLap = {
      lapNumber,
      duration,
      sectors: [
        positiveNumber(raw.duration_sector_1),
        positiveNumber(raw.duration_sector_2),
        positiveNumber(raw.duration_sector_3)
      ]
    };
    laps.set(lapNumber, { start, lap });
    drivers.set(driver, laps);
  }

  const summaries = new Map<number, LapSummary>();
  for (const [driver, laps] of drivers) {
    let latest: TimedLap | undefined;
    let fastest: TimedLap | undefined;
    for (const { lap } of laps.values()) {
      if (!latest || lap.lapNumber > latest.lapNumber) latest = lap;
      if (!fastest || lap.duration < fastest.duration ||
          (lap.duration === fastest.duration && lap.lapNumber < fastest.lapNumber)) fastest = lap;
    }
    if (latest && fastest) summaries.set(driver, { timedLaps: laps.size, latest, fastest });
  }
  return summaries;
}

/** Round before splitting minutes and seconds so 59.9999 becomes 1:00.000. */
export function formatLapTime(seconds?: number | null): string {
  if (!seconds || !Number.isFinite(seconds) || seconds < 0) return "--";
  const ms = Math.round(seconds * 1000);
  const remainder = ((ms % 60000) / 1000).toFixed(3).padStart(6, "0");
  return `${Math.floor(ms / 60000)}:${remainder}`;
}
