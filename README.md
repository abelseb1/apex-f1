# Apex F1

[Race centre](https://apex-f1-puce.vercel.app) · [Releases](https://github.com/abelseb1/apex-f1/releases) · [Build checks](https://github.com/abelseb1/apex-f1/actions/workflows/ci.yml) · [Report a problem](https://github.com/abelseb1/apex-f1/issues/new/choose)

Follow a Formula 1 season in one place. Compare championship standings, look up a driver's recent results, or inspect sector times from the latest available session. If a feed goes offline, the race centre labels saved data and shows when it was captured.

## Work with lap times

You can use the [OpenF1 parser](lib/api/openf1Laps.ts) on its own. It takes the lap records for one session and finds each driver's latest and fastest timed laps, accounting for corrections and unfinished laps.

Try it offline with Node.js 24, without installing any packages.

```sh
git clone https://github.com/abelseb1/apex-f1.git
cd apex-f1
node examples/laps.mjs
```

In the sample, driver 7 has a best time of **1:21.360** on lap 1 and a last time of **1:22.501** on lap 2. [Run it on your own JSON or import it into TypeScript](docs/OPENF1_LAPS.md).

## Features

- Race calendar and weekend session schedules.
- Championship tables and season statistics calculated from paginated results.
- Driver and constructor pages with responsive cards and built-in illustrations.
- Timing table with laps, sectors, tyres, pit stops, race-control messages, and retired/non-starting entries when the provider supplies them.
- Explicit live, historical, delayed, and unavailable states, with source timestamps.
- Optional news integration with attribution rather than fabricated headlines.

## Stack

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS, Recharts, Lucide, Zod, and Vitest. Public data integrations use Jolpica and OpenF1. No database is required for the default setup.

## Run the web app

From the project directory, start the development server and open [localhost:3000](http://localhost:3000).

Use Node.js 24 and npm. The committed lockfile makes installs reproducible. Set `APEX_ARTWORK=off` before starting or building to preview the illustrated version.

```bash
npm ci
npm run dev
```

API credentials are optional for the initial launch. For protected feeds, copy `.env.example` to `.env.local` and set the values locally. Keep that file out of Git.

| Command | Purpose |
| --- | --- |
| `npm test` | Deterministic regression tests; no provider credentials required |
| `npm run typecheck` | Generate route types and check TypeScript |
| `npm run build` | Production Next.js build |
| `npm start` | Serve the production build locally |
| `npm run lint` | ESLint CLI with the Next.js flat configuration |
| `npm run data:refresh` | Refresh the bundled verified historical snapshot |

GitHub Actions runs the offline example, tests, lint, type checking and the production build on pushes and pull requests. Real-provider smoke tests are opt-in: set `API_SMOKE=1` before running `npm test`.

## Deploy

Follow [the GitHub and Vercel guide](docs/DEPLOYMENT.md). `vercel.json` selects Next.js, `npm ci`, and `npm run build`; `package.json` pins the Node.js major to 24. No Worker adapter or static export is needed.

The live demo uses this repository's `main` branch. Updates pushed to `main` trigger a new Vercel production build. Pull requests can receive preview deployments. See [verification notes](docs/VERIFICATION.md) for the checks performed.

## Architecture

```text
app/             Server-rendered pages and API routes
components/      Shared navigation, cards, tables, charts, and states
lib/api/         Provider clients, adapters, types, and request caching
lib/ui/          Team colors and presentation helpers
examples/        Offline OpenF1 lap analysis with synthetic data
public/          Track graphic and optional third-party assets
scripts/         Verified public-data snapshot refresh
tests/           Adapter, outage, pagination, and deployment regression tests
docs/            Deployment, security, and asset notes
```

Server components fetch normalized provider data. The client timing board polls `/api/live-timing`, and `/api/data-status` reports provider availability and fetch times. `mockData.ts` remains an image/profile catalog; mock scores are not used as live results.

## Data Limitations

- Historical OpenF1 data is public; in-session access requires the appropriate [OpenF1 subscription and credentials](https://openf1.org/docs/). No OpenAI API key is needed.
- Jolpica and OpenF1 may rate-limit hosted requests. Requests have timeouts, request coalescing, and Retry-After backoff. These caches are process-local on Vercel and are not shared across serverless instances. A shared cache would be a separate future integration.
- During outages, the app can show its saved verified snapshot, explicitly marked delayed or historical and retaining the capture timestamp. It is not a live-feed substitute. Refreshing the bundled snapshot requires a source update and redeployment.
- The UI's visual catalog is tailored to the 2026 season. Provider fields can be incomplete; unavailable values are not invented.
- News remains empty until a compatible provider is configured. Moving to Vercel does not remove provider rate limits or grant live-data access.

## Contribute

A reproducible report helps track down discrepancies between a saved session and the provider's latest records. Include the race, session, lap and source timestamp when possible. See the [contribution guide](CONTRIBUTING.md), [security policy](SECURITY.md) and [changelog](CHANGELOG.md).

## License and attribution

The original code, documentation, SVG illustrations and synthetic example are available under the [MIT license](LICENSE). Third-party photos, logos, trademarks, race data and dependencies retain their own terms.

The source archive omits the optional photos and logos. Full Git clones include the existing artwork. See [media credits](docs/ASSETS.md) before reusing any files and [data terms](docs/DATA.md) for Jolpica and OpenF1. Jolpica data is [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).

Apex F1 is an unofficial fan project, independent of Formula 1 and its teams.
