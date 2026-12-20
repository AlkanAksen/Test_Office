# Office Characters — Basic Pack

12 chibi office characters in isometric pixel art (2:1), 8 directions, 3 colour palettes each.

## Contents

```
characters/<Name>/<palette a|b|c>/
  1x/<clip>.png + <clip>.json     sprite sheet + Aseprite JSON (array format)
  2x/<clip>.png + <clip>.json     same, scaled 2x (nearest neighbour)
  gifs/<clip>_S.gif               preview, front view, 2x
  character.json                  clips, fps, loop, default clips, parts
preview/directions.png            which row is which direction
viewer/index.html                 Character Viewer (double-click it)
```

## Character Viewer

Double-click `viewer/index.html`. It opens offline in your browser, with no install. Use it to:

- browse the 36 characters, play every clip in the 8 directions, and compare the 3 colours or the whole cast;
- export:
  - a PNG of the current frame (1×–8×, or copy it);
  - a GIF (one direction, all 8 directions, or turning around);
  - the sheet of one clip at any scale from 1× to 8×;
  - a whole character as a ZIP with the same folders as `characters/`.

See `viewer/README.md`.

## Sheet layout

- Frame size: **84 × 124 px** at 1x (168 × 248 at 2x). Every frame of every clip has the same size and the same anchor,
  so you can switch clips without moving the sprite.
- **One sheet per clip.** Frames go left to right. The **8 rows are the 8 directions**, clockwise starting from the
  one facing the camera: `S, SW, W, NW, N, NE, E, SE` (see `preview/directions.png`).
- The Aseprite JSON has one frame tag per row (named after the direction) and the duration of each frame in ms.
- `still.png` is a single-frame pose for each direction (portraits, menus, NPCs that don't move).

## Clips

| Clip | Frames | FPS | Loop | Notes |
|---|---|---|---|---|
| idle | 4 | 6 | yes | |
| walk | 8 | 10 | yes | in place: move the sprite in your game |
| drinking | 8 | 8 | yes | always holds the mug |
| waving | 6 | 10 | yes | |
| idle_holding | 4 | 6 | yes | Lia and Leo only (they carry a mug) |
| walk_holding | 8 | 10 | yes | Lia and Leo only |

`character.json` → `default_clips` tells which idle/walk to use (the holding ones for mug carriers).

## Scale

The art was made at 64 px per metre. Use integer scaling only (1x, 2x, 3x...) and nearest-neighbour filtering
(Godot: Texture filter *Nearest*; Unity: Filter Mode *Point*, Compression *None*).

## Want your own characters?

The **Creator Pack** has every part as a separate layer (66 parts, 2 bodies, 4 head shapes, 11 expressions), with
depth and normal maps, and an offline character generator that recolours and exports sheets in this same format.

## Licence

See `LICENSE.txt`. The viewer uses the Outfit font (SIL Open Font License, `viewer/fonts/Outfit-OFL.txt`).
