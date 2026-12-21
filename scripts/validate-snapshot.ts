import { z } from "zod";

// Jolpica counts individual results, so one race can span two pages.
const pageSize = 100;
const count = z.string().regex(/^[1-9]\d*$/).transform(Number).pipe(z.int().max(3000));
const driver = z.object({ Driver: z.object({ driverId: z.string().trim().min(1) }) });
const team = z.object({ Constructor: z.object({ constructorId: z.string().trim().min(1) }) });
const page = z.object({ offset: z.literal("0"), total: count });

export async function verifySeason(year: number, collect: (path: string) => Promise<unknown>) {
  const season = z.literal(String(year));
  const race = z.object({ season, round: count });
  const calendar = page.extend({
    RaceTable: z.object({ season, Races: z.array(race).min(1) })
  }).parse(await collect(`/${year}.json?limit=${pageSize}`));
  const rounds = new Set(calendar.RaceTable.Races.map(item => item.round));
  if (rounds.size !== calendar.total || rounds.size !== calendar.RaceTable.Races.length) {
    throw new Error("Incomplete or duplicate calendar rounds");
  }

  const drivers = page.extend({
    StandingsTable: race.extend({ StandingsLists: z.tuple([race.extend({ DriverStandings: z.array(driver).min(1) })]) })
  }).parse(await collect(`/${year}/driverStandings.json?limit=${pageSize}`));
  const teams = page.extend({
    StandingsTable: race.extend({ StandingsLists: z.tuple([race.extend({ ConstructorStandings: z.array(team).min(1) })]) })
  }).parse(await collect(`/${year}/constructorStandings.json?limit=${pageSize}`));
  const qualifying = page.extend({
    RaceTable: race.extend({ Races: z.tuple([race.extend({ QualifyingResults: z.array(driver).min(1) })]) })
  }).parse(await collect(`/${year}/last/qualifying.json?limit=${pageSize}`));
  const [driverList] = drivers.StandingsTable.StandingsLists;
  const [teamList] = teams.StandingsTable.StandingsLists;
  const [session] = qualifying.RaceTable.Races;
  const round = driverList.round;
  if (!rounds.has(round) || [drivers.StandingsTable, teams.StandingsTable, teamList, qualifying.RaceTable, session]
    .some(item => item.round !== round)) throw new Error("Standings and qualifying rounds do not agree with the calendar");
  if (driverList.DriverStandings.length !== drivers.total || teamList.ConstructorStandings.length !== teams.total ||
      session.QualifyingResults.length !== qualifying.total) throw new Error("Incomplete standings or qualifying");

  const seen = new Set<string>();
  let total: number | undefined;
  let lastRound = 0;
  for (let offset = 0; total === undefined || offset < total; offset += pageSize) {
    const results = page.extend({
      offset: z.literal(String(offset)),
      RaceTable: z.object({ season, Races: z.array(race.extend({ Results: z.array(driver).min(1) })).min(1) })
    }).parse(await collect(`/${year}/results.json?limit=${pageSize}&offset=${offset}`));
    total ??= results.total;
    if (results.total !== total) throw new Error("Result total changed during collection");
    for (const item of results.RaceTable.Races) {
      if (!rounds.has(item.round) || item.round < lastRound || item.round > round || item.round > lastRound + 1) {
        throw new Error("Unexpected or missing result round");
      }
      lastRound = item.round;
      for (const row of item.Results) {
        const key = `${item.round}/${row.Driver.driverId}`;
        if (seen.has(key)) throw new Error(`Duplicate result for ${key}`);
        seen.add(key);
      }
    }
    if (seen.size !== Math.min(total, offset + pageSize)) throw new Error(`Incomplete results at offset ${offset}`);
  }
  if (lastRound !== round) throw new Error("Results do not cover the latest standings round");
  return { round, results: seen.size };
}
