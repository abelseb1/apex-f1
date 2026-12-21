# Code, artwork and data

[MIT](../LICENSE) covers the original app code, documentation, synthetic lap fixture and the racing helmet and car illustrations in [F1Visuals.tsx](../components/F1Visuals.tsx). It excludes all third-party trademarks, photography, logos and data. Dependencies have their own licenses.

## Running without optional images

The source ZIP made with `git archive` excludes `public/f1-assets/`, `public/f1-logo.png` and `public/og.png`. It automatically uses original SVG drawings and a text header. A full Git clone includes the existing files. Set `APEX_ARTWORK=off` before starting or building to preview the illustrated version. This setting affects rendering only. To distribute a copy without the optional files, use the archive.

```sh
git archive --format=zip --prefix=apex-f1/ -o apex-f1-source.zip HEAD
```

The archive still contains a dated result snapshot under [separate data terms](DATA.md).

## Optional media in a full clone

- Existing driver card crops, team car cutouts, the F1 mark, and other artwork were supplied or approved for the original fan project. Their presence is not proof of an open redistribution license.
- The higher-resolution Rafael Camara, Ryo Hirakawa, and Yuki Tsunoda portraits came from the official Formula 1 pages listed in [the asset source notes](https://github.com/abelseb1/apex-f1/blob/main/public/f1-assets/README.md).
- The supplemental card texture came from Formula 1's public drivers page. The Brazilian and Japanese flag bitmaps came from FlagCDN.
- The original supplemental uploads remain as unused source references. The app uses the higher-resolution `*-portrait.webp` files.

Verify permission before using or redistributing any optional artwork. Use the illustrated archive where rights are unclear. Keep attribution and the unofficial-project disclaimer.

Jolpica and OpenF1 data remains subject to their respective terms. API accessibility is not a license for all uses.
