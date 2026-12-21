# Changelog

## 0.2.0 · 2026-12-21

### For developers

- Analyze a single OpenF1 session with [a standalone TypeScript module](docs/OPENF1_LAPS.md). Run `node examples/laps.mjs` with Node.js 24 to try it offline. The timing board uses the same calculations.
- Run the race centre without photos or logos. The source archive uses original racing helmets and cars. A full checkout can use the optional artwork.
- Report incorrect results and suggest changes through [issue forms](https://github.com/abelseb1/apex-f1/issues/new/choose). See [Contributing](CONTRIBUTING.md) for local checks.
- The original code is available under [MIT](LICENSE). [Separate terms apply to race data and media](docs/ASSETS.md).

### For race fans

- The timing board handles out-of-order and corrected lap records. It rounds lap times before splitting minutes and seconds.
- The race weekend page now shows the final race once the season ends. The championship year follows the calendar.
- The saved data covers the 2026 Abu Dhabi Grand Prix. Refreshes validate the standings, calendar, qualifying and individual results before replacing the prior snapshot.

## 0.1.0 · 2026-11-09

Initial standalone web app with standings, driver and team profiles, a calendar, qualifying results, live timing and historical fallbacks.
