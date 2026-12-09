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

## Type

Headlines are Jersey 25, labels and buttons Jersey 15, running text Geist, and the form's save file Geist Mono (all Google Fonts).
They are set once as `--display`, `--label`, `--body` and `--mono` at the top of `css/site.css`. The text inside the scene uses the pixel fonts in `art/font.js`.

## Editing

- Copy: headline and sections are in `index.html`; bestiary lines are in `js/site.js`; in-scene text is in `js/scene.js`.
- Art: edit a file in `art/`, then run `node tools/build.js`.
  Preview a sheet with `node tools/sheet.js out.png art/cursor.js --scale 8`.
- Email: `hello@bluecursor.agency` is a placeholder in `index.html` and `js/site.js`.
- Single file for sharing: `node tools/single.js dist.html`.

## Interactions

- Type a problem in the bar under the scene and press Enter: it walks in as a monster with your label and gets handled.
- Click a monster in the scene to send Blue Cursor after it (aim brackets show what you are pointing at); click empty road to call one in.
- Blue Cursor has seven moves, chosen per monster: kick, punch (the muscular arms), click, select and DEL, drag to the trash, Ctrl+Z, and shrink (for "Logo bigger").
- The ultimate: when five monsters pile up, or after a quick burst of clicks, Blue Cursor presses Ctrl+A, selects them all and fires a rainbow beam.
- The road has six stages (IDEA, MVP, BETA, LAUNCH, V2, SCALE). Each signpost changes the sky, the far scenery and what flies around.
- Click a bestiary card to have it handled. Point at a level on the map and Blue Cursor walks there.
- "Start a project" opens the New game form (company, email, needs, budget, optional note).
- The Konami code starts a boss rush.
- With reduced motion turned on, the scene is a still frame, nothing loops and sections simply appear.

## The form

There is no server behind the form. On submit it builds a "save file" and offers to open the visitor's email app with it,
plus a copy button and the address as text. To post it somewhere instead, set `FORM_ENDPOINT` in `js/site.js` to a URL that
accepts a JSON POST (Formspree, your own API); the form then sends `{ company, email, needs, budget, boss }` and falls back to
email if the request fails. The budget ranges in `index.html` are placeholders.
