# Blue Cursor

The Blue Cursor site: a 16-bit, light-mode page whose hero is a small side-scroller that plays itself.
YOU keeps walking. BLUE CURSOR kicks, clicks and deletes every design problem before it reaches YOU.

Open `index.html` in a browser. There is no build step for the page itself.

## Files

- `index.html`, `css/site.css`: the page and its styles.
- `js/scene.js`: the walking scene (canvas). Enemy names, quips and lines are at the top of the file.
- `js/site.js`: bestiary cards, pixel icons, the "throw a problem" form, mouse cursors, easter egg.
- `js/sprites.js`: generated from `art/*.js`. Do not edit by hand.
- `art/`: the pixel art, as text. One character is one pixel; `art/palette.js` lists the colours.

## Editing

- Copy: headline and sections are in `index.html`; bestiary lines are in `js/site.js`; in-scene text is in `js/scene.js`.
- Art: edit a file in `art/`, then run `node tools/build.js`.
  Preview a sheet with `node tools/sheet.js out.png art/cursor.js --scale 8`.
- Email: `hello@bluecursor.agency` is a placeholder in `index.html` and `js/site.js`.
- Single file for sharing: `node tools/single.js dist.html`.

## Interactions

- Type a problem in the hero and press Enter: it walks in as a monster with your label and gets handled.
- Click a monster in the scene to send Blue Cursor after it; click empty road to call one in.
- Click a bestiary card to have it handled.
- The Konami code starts a boss rush.
- With reduced motion turned on, the scene is a still frame and nothing loops.
