# Blue Cursor

The Blue Cursor site: a 16-bit, light-mode page whose hero is a small side-scroller that plays itself.
YOU keeps walking. BLUE CURSOR kicks, clicks and deletes every design problem before it reaches YOU.

Open `index.html` in a browser. There is no build step for the page itself.

## Files

- `index.html`, `css/site.css`: the page and its styles. `css/fonts.css` and `fonts/` hold the fonts; `css/nojs.css` is the fallback when JavaScript is off.
- `privacy.html`, `terms.html`: the Privacy Policy and the Terms of Use. Plain pages with no JavaScript; the footer and the project form link to them.
- `404.html`, `robots.txt`, `sitemap.xml`, `_headers`: the not-found page, search engine files and the security headers for the host.
- `js/scene.js`: the walking scene (canvas). Enemy names, quips and lines are at the top of the file.
- `js/site.js`: boss cards and monster files, the high score table, pixel icons, the "throw a problem" form, mouse cursors, easter egg.
- `js/sfx.js`: the sound effects, synthesised in the browser (no audio files).
- `js/sprites.js`: generated from `art/*.js`. Do not edit by hand.
- `img/`: the share picture (`share.png`), the small scenes for the 404 page, a failed send and no JavaScript, and in `img/cases/` the pictures in the case files. For now they are sample pictures drawn by `tools/shots.js`.
- `art/`: the pixel art, as text. One character is one pixel; `art/palette.js` lists the colours.

## Type

Headlines are Jersey 25, labels and buttons Jersey 15, running text Geist, and the form's save file Geist Mono. The font files are served from `fonts/` (open licence, see `fonts/LICENSE.txt`); nothing is loaded from Google.
They are set once as `--display`, `--label`, `--body` and `--mono` at the top of `css/site.css`. The text inside the scene uses the pixel fonts in `art/font.js`.

## Editing

- Copy: headline and sections are in `index.html`; boss and monster copy and the high score rows are in `js/site.js` (`BOSSES`, `BEASTS`, `SCORES`); in-scene text is in `js/scene.js`.
- Art: edit a file in `art/`, then run `node tools/build.js`.
  Preview a sheet with `node tools/sheet.js out.png art/cursor.js --scale 8`.
- High scores: the four rows in `SCORES` are sample data. Replace them with real results (client, what we did, the boss it was, the number, a quote), then set `SCORES_ARE_SAMPLE` to `false` to remove the red "Demo mode" tag.
- Case files: each high score row opens a case study page. The pages are the `<article class="case" data-case="...">` blocks at the end of `index.html`; a row finds its page through `slug` in `SCORES`. The stories and numbers are sample data too. To add a case, copy an article, give it a new `data-case` and add a row with that `slug`.
- Case pictures: swap any `<img src>` in a case for a real screenshot or photo (jpg, png, webp or svg). Wide frames are 16:9, the before/after pair is 4:3; other shapes are cropped to fit. `node tools/shots.js` redraws the sample pictures.
- Email: the contact address is in `index.html` and in `js/site.js` (`EMAIL`). Change it in both.
- Single file for sharing: `node tools/single.js dist.html` (pictures are inlined too). Add `--page privacy.html` or `--page terms.html` for the fine print pages.

## Interactions

- Pointing at a problem: click a monster in the hero and YOU notices it ("whoa, bad ux!"), then Blue Cursor answers ("don't worry, i've got it."). The lines are the lists at the top of `js/scene.js` (`YOU_SPOT`, `BC_REPLY`). Each monster gets one reaction, a running conversation is never cut off, and three fast clicks get a teasing line instead (`YOU_SPAM`, `BC_SPAM`); the fourth still calls the ultimate.
- High five: every third problem you pointed at ends with one, once Blue Cursor is back at YOU's side and the road is clear (`YOU_FIVE`, `BC_FIVE`). He has no hands, so he uses the corner of his arrow. YOU's raised arm is the `you_arm` sprite in `art/you.js`.
- Type a problem in the bar under the scene and press Enter: it walks in as a monster with your label and gets handled.
- Click a monster in the scene to send Blue Cursor after it (aim brackets show what you are pointing at); click empty road to call one in.
- Blue Cursor has seven moves, chosen per monster: kick, punch (the muscular arms), click, select and DEL, drag to the trash, Ctrl+Z, and shrink (for "Logo bigger").
- The ultimate: when five monsters pile up, or after a quick burst of clicks, Blue Cursor presses Ctrl+A, selects them all and fires a rainbow beam.
- The road has six stages (IDEA, MVP, BETA, LAUNCH, V2, SCALE). Each signpost changes the sky, the far scenery and what flies around.
- Boss fights: click a boss's arena and Blue Cursor beats it its own way (`fight` in `BOSSES`, `js/site.js`): the funnel gets its leaks plugged, the blank stare is undone with Ctrl+Z, the Frankenproduct is selected and deleted, the bottleneck gets fists, the feature pile is scaled down and kicked, the demo dragon gets select-all and the rainbow beam. "This is our problem" opens the form with that problem filled in. On phones the six bosses are a swipeable row. The small monsters below show their file when you point at them and can be kicked one by one.
- World map: a winding road with three level tiles (left to right on wide screens, a zigzag down on phones). Blue Cursor walks it as you scroll, turns the road blue behind him and picks up the coins; point at a level and he walks there. The layout, the props and the road are all in the `worldMap` block of `js/site.js`; the props are in `art/map.js`.
- The bosses also visit the hero: one walks in at the start of every level, and typed problems that sound like one ("signups", "demo", "devs are waiting") summon it. The word lists are `KEYWORDS` in `js/scene.js`.
- High scores: an arcade table of results. The numbers count up when it scrolls in; point at a row, focus it or use the arrow keys and the card next to it shows the boss that was beaten, knocked out, with the client's words. Clicking a row opens its case file: the brief, the boss, the three levels with before and after pictures, the results and a quote. Back, the browser's back button or Esc returns to the table where you left it; each case has its own link (`#case-fintech-app`). The last row is the visitor's and opens the form.
- "Start a project" opens the New game form (company, email, needs, budget, optional note). "Not sure yet" stands alone: picking it clears the other needs, and picking a need clears it.
- Sound effects are off until the visitor turns them on with the Sound button in the top bar or the M key. The choice is remembered (`bc-sound` in localStorage) and, for returning visitors, starts on their first click or key press. Each sound is a few lines in `SOUNDS` in `js/sfx.js`; the overall volume is the master gain in `boot()`. The hero only makes noise while it is on screen.
- The high score board is drawn as an arcade tube: a glare on the glass, a darker edge, a slow roll bar and a rare twitch (`.tube` and `.board` in `css/site.css`). Reduced motion keeps it still.
- The Konami code starts a boss rush.
- With reduced motion turned on, the scene is a still frame, nothing loops and sections simply appear.

## Security and privacy

- The site is static: no server code, no database, no cookies, no analytics. The only thing stored in the browser is the sound switch.
- A content security policy (the `<meta>` at the top of `index.html`, repeated as a header in `_headers`) allows the page to load only its own files and to talk only to Formspree. No inline scripts or styles are used, so keep new code in the `js/` and `css/` files.
- `_headers` also forbids framing the site, sniffing file types and using camera, microphone or location. Netlify and Cloudflare Pages read that file as is.
- Text typed by a visitor is always inserted as text, never as HTML.
- Nothing in this repository is secret. The Formspree address is public by design; restrict it to the site's domain in the Formspree settings.
- `node tools/single.js` drops the policy and uses Google Fonts, because a single shared file cannot carry either.

## The fine print

`privacy.html` and `terms.html` are written for the site as it is today: no cookies, no analytics, no third party scripts, one form that goes to Formspree, one browser setting (`bc-sound`). They are a careful draft, not legal advice. Have a lawyer read them before relying on them.

Keep them true. Update the text and both dates at the top of the page when any of this changes:

- you add analytics, a cookie, an embed, a chat widget, a newsletter or any other third party code (the policy says there is none);
- you change the form fields, the form service or the email provider;
- you pick a host (the policy says "our web hosting provider"; name it if you like);
- the company name or address changes. Both pages name Blue Cursor LLC and its mailing address in the first section and under Contact, and every footer carries the name.

The terms send disputes to individual arbitration run by the American Arbitration Association (AAA), with a 30 day opt-out by email. Two things follow: watch the inbox for messages titled "Arbitration opt-out" or "Dispute notice" and keep them, and know that the AAA asks businesses to register a consumer arbitration clause with it and charges for that, at the latest when a consumer case is filed.

The policy also makes promises someone has to keep: answer privacy requests within 30 days, and delete enquiries that did not become a project 24 months after the last contact, from the inbox and from Formspree.

The scenes at the top (`img/privacy.svg`, `img/terms.svg`) and `img/logo.svg` are drawn by `tools/shots.js`.

## Going live

Any static host works: publish this folder as it is (no build step). Point the domain at the host, then check that
`https://bluecursor.agency/` loads, a wrong address shows the 404 page and the form delivers a test entry.
The address `https://bluecursor.agency` is written into `index.html` (share tags), `robots.txt` and `sitemap.xml`.

## The form

The form posts to Formspree: `FORM_ENDPOINT` in `js/site.js` holds the address, and entries arrive in the inbox of the
Formspree account. It sends `company`, `email` (used as the reply-to), `quests`, `budget`, `boss` and `_subject`.
If the request fails or takes longer than 12 seconds, the visitor gets a "save file" with a button that opens their email app,
a copy button and the address as text, so nothing is lost. A hidden `_gotcha` field traps bots. Set `FORM_ENDPOINT` to `''` to
turn sending off and always use the email draft. When testing, remember that every submit is a real entry.
The budget ranges are the options in step 4 of the form in `index.html`.
