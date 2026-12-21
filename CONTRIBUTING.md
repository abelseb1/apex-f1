# Contributing to Apex F1

## Report a problem or propose a feature

Search [existing issues](https://github.com/abelseb1/apex-f1/issues) first. If you find a match, add any new evidence there. Otherwise, [choose a report form](https://github.com/abelseb1/apex-f1/issues/new/choose). For vulnerabilities or leaked credentials, follow [the security guide](SECURITY.md).

For a disputed result, include the season, race, session, driver or team, and a public reference for the expected value. Record the data status and timestamp **before** refreshing. A stale snapshot and a calculation error can look identical on the leaderboard.

- **Standings** — Check `standings.status`, `round` and `fetchedAt` in `/api/data-status` on the same deployment.
- **Timing** — Check `source`, `status` and `lastUpdated` in `/api/live-timing`. Give the lap number if relevant.

## Run a local copy

Fork the repository, clone your fork and create a branch from `main`. With Node.js 24 and npm, run the following in the project root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The default setup and regression tests need no provider credentials. Keep any optional credentials in `.env.local`.

## Make a focused change

- Put provider-specific logic in `lib/api/`. Keep unknown values distinct from zero and preserve the source timestamp when showing cached data.
- For a bug fix, reproduce the failure in `tests/` with a small fixture. See [the data tests](tests/data.test.ts) for examples of mocking a provider outage and advancing time without waiting.
- For UI changes, check a narrow screen and a desktop screen. Try an empty or delayed response as well as a successful one.
- Only contribute code and media you have permission to share. Document the source and redistribution terms for new assets in [the asset notes](docs/ASSETS.md).

## Submit a pull request

For code changes, stop the development server and run these checks.

```sh
npm test
npm run typecheck
npm run lint
npm run build
```

Leave `API_SMOKE` unset for the default suite. The optional provider check uses the network and can depend on race schedules and service availability.

Open a pull request against `main`. Explain what changed for users, link the issue if one exists, and report your actual test results. For documentation fixes, checking the changed instructions and links is usually enough.
