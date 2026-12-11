# Rank Board Pullback

A 1080x1920 / 30 fps / 8 s Remotion recreation of a leaderboard animation:
a highlighted row climbs the table with discrete swaps while the camera
starts in an extreme tilted close-up and pulls back to a flat, full-page view.

All content is fictional (a "gadget ranking" demo board) — the motion,
camera path, layout grid and timing were measured from a reference recording
with a frame-level detector, and only the parameter curves were transcribed
into this codebase.

## What is reproduced

- **Camera** — a pure 2D affine camera (`translate 540/sy`, `rotate rz`,
  `scale s`) tracking the highlighted row. `sy`, `rz` and `s` are per-frame
  arrays in `src/cam.ts`, measured from the reference's highlight band
  (edge positions, edge angles, band thickness). Final match: band centre
  within a few px, edge angle within ~0.4 deg across all 240 frames.
- **Ranking motion** — 9 discrete swap passes over the first ~2.4 s
  (`src/data.ts`). The climber starts at rank 11 and lands at rank 2; each
  passed row slides one slot down behind the highlight card, which masks the
  crossing row (z-order in `src/page.tsx`).
- **Layout** — 1140 x 1920 page: beige surround, white card from y=246 to
  1496, 76 px rows from y=614, five columns, floating green highlight band
  (98 px card + soft green halo), emphasized row typography, underlined
  score with info glyph, live score count-up.
- **Finishing** — per-row depth-of-field blur that fades out as the camera
  settles, motion-blur keys for the opening whip / swap whooshes / final
  pull-up.

## Run

```bash
npm install
npm run studio          # preview in Remotion Studio
npm run render          # -> out/RankBoard.mp4 (1080x1920, 30 fps, 240 frames)
npm run render:games    # -> out/RankBoardGames.mp4 (same motion, game-ranking content)
npm run still -- --frame=120
```

Compositions: `RankBoard` (gadget demo content) and `RankBoardGames`
(game-ranking content preset). Both are 1080x1920 / 30 fps / 240 frames.

## Content is parameterized

`src/content.ts` holds two content presets (labels, titles, 11 rows each).
The motion lives in `src/cam.ts` (measured per-frame camera) and `src/data.ts`
(swap windows, ranking, score count-up) and does not depend on the preset.
Swapping content only touches the preset plus the glyph coverage of the
bundled Noto Sans SC subset.

## Notes

- No reference video, frames or audio are included in this repository;
  the video renders silent.
- Fonts: Inter (OFL) and a Noto Sans SC variable subset covering both presets
  (OFL) — see `public/fonts/`.
- Camera numbers in `src/cam.ts` are detector output (smoothed), not
  hand-tuned constants.
