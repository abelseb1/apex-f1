// @vitest-environment node
import { describe, expect, it } from "vitest";
import { verifySeason } from "../scripts/validate-snapshot";

function fixture() {
  const season = "2026";
  const grid = Array.from({ length: 22 }, (_, i) => ({ Driver: { driverId: `driver-${i}` } }));
  const races = Array.from({ length: 5 }, (_, i) => ({ season, round: String(i + 1) }));
  const latest = { season, round: "5" };
  const drivers = { ...latest, DriverStandings: grid.slice() };
  const teams = { ...latest, ConstructorStandings: [{ Constructor: { constructorId: "team" } }] };
  const qualifying = { ...latest, QualifyingResults: grid };
  const first = [
    ...races.slice(0, 4).map(race => ({ ...race, Results: grid })),
    { ...latest, Results: grid.slice(0, 12) }
  ];
  const last = { ...latest, Results: grid.slice(12) };
  const tail = { total: "110", offset: "100", RaceTable: { season, Races: [last] } };
  const pages = new Map<string, unknown>([
    ["/2026.json?limit=100", { total: "5", offset: "0", RaceTable: { season, Races: races } }],
    ["/2026/driverStandings.json?limit=100", { total: "22", offset: "0", StandingsTable: { ...latest, StandingsLists: [drivers] } }],
    ["/2026/constructorStandings.json?limit=100", { total: "1", offset: "0", StandingsTable: { ...latest, StandingsLists: [teams] } }],
    ["/2026/last/qualifying.json?limit=100", { total: "22", offset: "0", RaceTable: { ...latest, Races: [qualifying] } }],
    ["/2026/results.json?limit=100&offset=0", { total: "110", offset: "0", RaceTable: { season, Races: first } }],
    ["/2026/results.json?limit=100&offset=100", tail]
  ]);
  return { drivers, teams, qualifying, first, last, tail, collect: async (path: string) => pages.get(path) };
}

describe("snapshot refresh checks", () => {
  it("counts a race split across result pages exactly once per driver", async () => {
    await expect(verifySeason(2026, fixture().collect)).resolves.toEqual({ round: 5, results: 110 });
  });

  const failures: [string, (data: ReturnType<typeof fixture>) => void][] = [
    ["incomplete first page", ({ first }) => first[4].Results.pop()],
    ["incomplete last page", ({ last }) => last.Results.pop()],
    ["repeated driver across pages", ({ first, last }) => { last.Results[0] = first[4].Results[0]; }],
    ["changed total", ({ tail }) => { tail.total = "109"; }],
    ["wrong offset", ({ tail }) => { tail.offset = "0"; }],
    ["mixed seasons", ({ last }) => { last.season = "2025"; }],
    ["missing round", ({ first }) => { first[2].round = "4"; }],
    ["mismatched standings", ({ teams }) => { teams.round = "4"; }],
    ["stale qualifying", ({ qualifying }) => { qualifying.round = "4"; }],
    ["empty driver standings", ({ drivers }) => { drivers.DriverStandings = []; }],
    ["empty constructor standings", ({ teams }) => { teams.ConstructorStandings = []; }]
  ];
  it.each(failures)("rejects %s", async (_, breakFixture) => {
    const data = fixture();
    breakFixture(data);
    await expect(verifySeason(2026, data.collect)).rejects.toThrow();
  });
});
