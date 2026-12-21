# Race data and attribution

The MIT license covers the original software. It does not license the data served by external providers or the captured responses in `lib/api/verified-snapshot.json`.

## Championship and results

[Jolpica F1](https://github.com/jolpica/jolpica-f1) supplies the calendar, standings, qualifying and race results through its [Ergast-compatible API](https://api.jolpi.ca/ergast/f1/). The stored `jolpica` entries retain the MRData payloads with capture times. Apex F1 combines result pages, normalizes names and IDs, and computes statistics such as podiums and recent form.

The Jolpica data and adaptations of it are available under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Keep the attribution, identify your changes and share adaptations under the same terms. See the [provider's terms](https://github.com/jolpica/jolpica-f1/blob/main/TERMS.md) for commercial use and API limits.

## Timing

[OpenF1](https://openf1.org/) supplies timing. The saved `timing` section contains a historical session transformed into display rows with gaps, sectors, tyres and lap summaries. OpenF1 describes its intended uses as educational, personal, research and non-commercial fan projects. Check [OpenF1 access and usage information](https://openf1.org/docs/) before redistributing or repurposing timing data. No live access or account credentials come with the code.

The [offline example](../examples/laps.json) is synthetic. It can be used to exercise the parser without downloading or redistributing any session data.

## Updating the fallback

Run `npm run data:refresh` from the repository root using Node.js 24. Refresh only after the providers have published complete, consistent results and a completed session is available. The script rejects duplicates, missing pages and mismatched rounds. It only replaces the previous file when verification succeeds.

Before committing, review the season, round, row counts and session timestamp printed by the command. Run `npm test` and verify that a simulated outage still presents saved times as historical. Capture times and session times are different. The data-status endpoint reports standings freshness separately from the timing endpoint.
