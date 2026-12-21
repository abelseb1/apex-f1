# Summarize a session from OpenF1 laps

Use [the same parser as the timing board](../lib/api/openf1Laps.ts) to compare each driver's latest timed lap with their quickest one. It runs offline with no Next.js installation, network access or API credentials.

## Try the example

Run this command from the repository root with Node.js 24.

```sh
node examples/laps.mjs
```

The [synthetic example](../examples/laps.json) includes unsorted laps for driver 7 and an unfinished lap for driver 8. The command prints JSON with these results.

| Driver | Timed laps | Last lap | Last time | Best lap | Best time |
| --- | ---: | ---: | ---: | ---: | ---: |
| 7 | 2 | 2 | 1:22.501 | 1 | 1:21.360 |
| 8 | 1 | 1 | 1:23.214 | 1 | 1:23.214 |

To analyze your own data, save a single session's [OpenF1 laps](https://openf1.org/docs/#laps) as a JSON array, then pass its path.

```sh
node examples/laps.mjs path/to/laps.json
```

The command exits with an error if it cannot read the file, finds multiple session keys or finds no timed laps.

## Use the parser in TypeScript

The module has no imports. The following example uses a path relative to the repository root.

```ts
import { formatLapTime, summarizeLaps } from "./lib/api/openf1Laps";

const rows = [{ driver_number: 7, lap_number: 4, lap_duration: 81.36 }];
for (const [driver, { latest, fastest }] of summarizeLaps(rows)) {
  console.log(driver, formatLapTime(latest.duration), latest.duration - fastest.duration);
}
```

- Supply one session per call. If records lack a `session_key`, separate them by session before calling the parser.
- Each row needs positive integer `driver_number` and `lap_number` values and a positive `lap_duration` in seconds. Decimal strings work. The parser skips malformed and unfinished laps.
- For repeated driver and lap numbers, the latest valid `date_start` wins. Equal or absent timestamps favor the last timed row in the input.
- `timedLaps` counts distinct timed laps. `latest` uses the highest lap number. `fastest` uses the shortest duration, with ties going to the earlier lap. These are measured times and may include laps later invalidated by officials.
- Each lap includes `lapNumber`, `duration` and a three-element `sectors` array in seconds. Missing sectors are `null`. Use the numeric values for comparisons and `formatLapTime` for display.
