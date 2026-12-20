# Character Viewer

Double-click `index.html` to open it in a current browser (Chrome, Edge, Firefox, Safari). It works offline, with no
install and no server.

It shows the 12 ready-made characters × 3 colour variants, the same pixels as the sheets in `characters/`.

## Use

- **Left:** pick a character. The three dots are its colour variants. Use the search box to filter by name or role.
- **Stage:**
  - **Single:** one character.
  - **Colour variants:** the 3 colours side by side.
  - **Whole cast:** all 12 characters in the same clip and direction.
  - **Floating bar:** turn (← →), animation, play / pause / next frame, speed (½×, 1×, 2×), background (4 colours or
    transparent).
  - **Bottom strip:** the 8 directions. Click one to face it.
- **Right, quick exports:**
  - **Image:** the stage as a PNG, at 1×–8×, transparent or on the stage colour. *Copy PNG* puts it on the clipboard.
    Some browsers block this for local files; use *Download PNG* there.
  - **GIF:**
    - the animation in the current direction;
    - all 8 directions side by side (Single mode);
    - the character turning around.

    A GIF holds at most 255 colours. The whole cast can have more, so the rarest colours are rounded; the status line
    says when that happens.
  - **Sprite sheet:** the current animation at any scale from 1× to 8×. You get a PNG and an Aseprite JSON, in the same
    format as `characters/`.
  - **Whole character:**
    - every animation of the character, at the scales you pick;
    - this colour or all 3;
    - optional GIF previews.

    The folders are the same as in `characters/`.

## Keys

| Key | Action |
|---|---|
| ← / → | Turn |
| ↑ / ↓ | Previous / next character |
| Space | Play / pause |
| 1 / 2 / 3 | Colour variant |

The viewer's data (`data/*.js`) is the 1× sheets of `characters/`, stored as text. Browsers do not let a local page
read pixels from local image files. Bigger scales are made with nearest-neighbour, so the pixels stay sharp.
