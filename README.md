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
  arrays in `src/cam.ts`. `s` is rotation-corrected: the highlight band reads
  `114*s/cos(rz)` px on screen, so the band thickness alone is not the scale,
  and the opening segment is calibrated against the white card's edges.
  Final match: card top within ~0.4 px at rest, band centre within a few px
  and edge angle within ~0.4 deg across the 240 frames.
- **Ranking motion** — the highlighted row glides 11 -> 2 as one continuous,
  monotone curve (`src/climb.ts`, monotone cubic through the measured slot
  crossings) rather than nine eased hops, so it never dwells between swaps;
  every other row is displaced by a conveyor rule tied to that curve, and the
  landing happens around f82 as in the reference.
- **Layout** — 1140 x 1920 page: beige surround, white card from y=246 to
  1496, 76 px rows from y=614, five columns, floating green highlight band
  (98 px card + soft green halo), emphasized row typography, underlined
  score with info glyph, live score count-up.
- **Finishing** — blur is velocity-driven: each row is smeared by its own
  screen speed (so zooming blurs the far rows hard, as in the reference),
  plus a mild page-space softness that models the recorded source, and a
  defocus term that fades out as the camera settles.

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
