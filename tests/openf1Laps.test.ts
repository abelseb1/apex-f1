// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import example from "../examples/laps.json";
import { formatLapTime, summarizeLaps } from "@/lib/api/openf1Laps";

describe("OpenF1 laps", () => {
  const row = { driver_number: 7, lap_number: 1, lap_duration: 80 };

  it("summarizes unsorted rows and ignores a lap in progress", () => {
    const summaries = summarizeLaps(example);
    expect(summaries.get(7)).toEqual({
      timedLaps: 2,
      latest: { lapNumber: 2, duration: 82.501, sectors: [26.701, 28, 27.8] },
      fastest: { lapNumber: 1, duration: 81.36, sectors: [null, null, null] }
    });
    expect(summaries.get(8)).toMatchObject({ timedLaps: 1, latest: { lapNumber: 1 } });
  });

  it("removes superseded fastest times even if a dated correction arrives out of order", () => {
    const data = [
      { ...row, date_start: "2025-04-05T12:00:02Z", lap_duration: 85 },
      { ...row, date_start: "2025-04-05T12:00:00Z" },
      { ...row, lap_number: 2, lap_duration: 82 }
    ];
    expect(summarizeLaps(data).get(7)).toMatchObject({ timedLaps: 2, fastest: { duration: 82 } });
  });

  it("accepts numeric strings and resolves duplicate rows before breaking time ties", () => {
    const data = [
      { ...row, lap_number: 3, lap_duration: 75 },
      { driver_number: "7", lap_number: "3", lap_duration: "80.0", duration_sector_1: "26.5", duration_sector_3: -2 },
      row
    ];
    expect(summarizeLaps(data).get(7)).toMatchObject({
      timedLaps: 2, latest: { sectors: [26.5, null, null] }, fastest: { lapNumber: 1 }
    });
  });

  it("skips malformed rows, invalid identifiers and nonpositive times", () => {
    expect(summarizeLaps([
      null, {}, { ...row, driver_number: 0 }, { ...row, driver_number: true },
      { ...row, lap_number: 1.5 }, { ...row, lap_duration: 0 },
      { ...row, lap_duration: " " }, { ...row, lap_duration: Infinity }
    ]).size).toBe(0);
  });

  it("refuses to combine lap numbers from different sessions", () => {
    expect(() => summarizeLaps([{ ...row, session_key: 1 }, { ...row, session_key: "2" }])).toThrow(/one session/);
  });

  it("rounds across minute boundaries and marks missing times", () => {
    expect(formatLapTime(119.9999)).toBe("2:00.000");
    expect(formatLapTime(61.234)).toBe("1:01.234");
    expect(formatLapTime()).toBe("--");
  });

  it("uses lap summaries for timing rows, sectors and tyre age", async () => {
    const endpoints: Record<string, unknown> = {
      sessions: [{ session_key: 1, date_start: "2025-04-05T12:00:00Z", date_end: "2025-04-05T13:00:00Z" }],
      drivers: [{ driver_number: 7 }, { driver_number: 8 }],
      laps: example,
      stints: [{ driver_number: 7, lap_start: 1 }],
      session_result: [{ driver_number: 7, position: 1 }, { driver_number: 8, position: 2 }]
    };
    vi.stubEnv("OPENF1_ACCESS_TOKEN", "fixture-only");
    vi.stubGlobal("fetch", async (url: string) => {
      const resource = new URL(url).pathname.split("/").pop()!;
      return Response.json(endpoints[resource] ?? []);
    });
    vi.useFakeTimers();
    try {
      const { getLiveTimingSnapshot } = await import("@/lib/api/openf1Client");
      const snapshot = getLiveTimingSnapshot();
      await vi.advanceTimersByTimeAsync(3000);
      expect(await snapshot).toMatchObject({
        source: "OpenF1",
        rows: [
          { driverNumber: 7, lastLap: "1:22.501", bestLap: "1:21.360", sector1: "26.701", stintAge: 2 },
          { driverNumber: 8, lastLap: "1:23.214", bestLap: "1:23.214" }
        ]
      });
    } finally {
      vi.useRealTimers();
      vi.unstubAllGlobals();
      vi.unstubAllEnvs();
    }
  });
});
