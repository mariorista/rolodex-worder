# AGENTS.md

Instructions for AI coding agents working on this repository, and for AI assistants asked to write configurations for it. Humans: read `README.md`.

## What this project is

A single-page animation: sentences made of flaps that swing down onto a rod, with a built-in editor. Plain HTML, CSS and JavaScript. **No build step, no dependencies, no network calls by the code, no storage** (a flap image can point at a web address only if the user adds one). Open `index.html` and it runs.

```
index.html   structure and playback controls (ids: stage board rod replay slow pause loop axRings axClassic tilt tiltv dim dimv defaults editor)
style.css    all styling
app.js       all logic (about 1200 lines). Config is at the top.
```

Keep it that way. Do not add a framework, bundler, package manager, or external script unless the maintainer asks.

## Two jobs, two sections

1. **You are asked to write a configuration (sentences and settings):** go to "Writing configurations".
2. **You are asked to change the code:** go to "Working on the code".

---

## Writing configurations

The user pastes your output into the app. Two formats work. Prefer **Format A** unless the user wants every value spelled out.

### Format A: import text (paste into "Import sentences...")

One sentence per line.

```
# comment
"***REMOVED***" "?" "it is a ***REMOVED***"
"Fast" "and" "simple" | hold=3000 gap=14
* card=#14746f color=#ffffff font=serif italic
"Lines under a star line share its settings"
"This one has its own colour" | card=#d9453b size=50
"[icon:star]" "[icon:heart] and text" | card=#7a3fb0
```

Grammar:

- Sentence part: `"quoted text"` makes one flap. Unquoted words each make their own flap. Inside a flap, write `/"` for a literal quote.
- Settings part: after the first `|` that is not inside quotes, space-separated `name=value`. A bare `italic` sets italic. `bold` sets weight 700. Quote values with spaces: `font="Times New Roman"`.
- `* name=value ...` starts shared settings for all following lines (a new `*` line replaces them; a lone `*` clears them). Per-line settings override shared ones.
- `#` or `//` at the start of a line is a comment. Blank lines are ignored.
- Settings apply to **every flap of that line**, except `hold` and `gap` (whole sentence). `start` is the first flap's delay and `stagger` the spacing between flaps.

Valid names and import ranges (values outside are clamped):

| name | meaning | range / values |
|---|---|---|
| `size` | text size, px (maximum; text shrinks to fit the flap) | 8-300 |
| `font` | `sans`, `serif`, `mono`, or any CSS font name | text |
| `weight` | 100-900, rounded to hundreds; or `bold`/`normal` | 100-900 |
| `italic` | bare word, or `=yes/no/true/false/1/0` | boolean |
| `underline` | whole-flap underline, bare word or `=yes/no/true/false/1/0` | boolean |
| `strike` | whole-flap strikethrough (`strikethrough` also accepted), bare word or `=yes/no/true/false/1/0` | boolean |
| `color` | text colour: name, `#hex`, `rgb()` | colour |
| `card` | flap colour | colour |
| `fw`, `fh` | flap width, height, px. Omit to fit the text | 20-1600, 20-600 |
| `start` | ms before the first flap falls | 0-20000 |
| `stagger` | ms between flaps of the line | 0-5000 |
| `fall` | ms for the swing down | 100-10000 |
| `jiggle` | ms of bounce after landing, 0 = none | 0-5000 |
| `hold` | ms the sentence stays before the next falls over it (sentence level) | 0-60000 |
| `gap` | px between the flaps (sentence level) | 0-200 |

Icons and images are part of a flap's text, inside the quotes: `"[icon:star]"` (icon alone), `"[icon:heart] Love it"` (icon plus words), `"[img:logo.png]"` (image alone), `"[img:https://example.com/a.png]"`, `"[img:name*2]"` (twice as big). Valid icon names: `star`, `heart`, `bolt`, `moon`, `play`, `pause`, `check`, `cross`, `plus`, `minus`, `arrow-right`, `arrow-left`, `arrow-up`, `arrow-down`, `help`, `info`, `warning`, `sun`, `globe`, `smile`, `clock`, `home`, `mail`, `search`, `lock`, `user`, `bell`, `camera`, `bookmark`, `flag`, `eye`, `pin`, `chat`, `code`, `window`, `image`. Use only these names. An image is a file path without spaces, an https address, or the name of an uploaded image. Never write raw SVG or HTML. A flap that holds only icons/images fills the flap; mixed with words they follow the text size.

Plain mode (panel option "Plain text: commas split flaps"): the whole line is literal text — no comments, `*` lines, `|` settings or quote grouping. `plainSplit` makes a flap per comma part; `,,` is a literal comma (left-to-right pairing, so `,,,` is a literal comma then a break); empty parts are dropped and whitespace runs collapse to one space. Token-shaped brackets are stored escaped (`/[`) by the importer so they display as text; `mediaParts` renders `/[` and `/]` as literal brackets. Settings after `|` do not apply in plain mode (defaults, or the panel's random look).

Aliases: `colour`/`ink` = `color`; `bg`/`background` = `card`; `width` = `fw`; `height` = `fh`; `bounce` = `jiggle`; `delay` = `start`; `fontsize` = `size`; `strikethrough` = `strike`.

Unknown or invalid settings are skipped with a warning naming the line. The rest still imports.

Good practice when generating:

- Keep text readable: dark text on a light flap or light text on a dark flap. Check contrast.
- One idea per sentence. 1 to 4 flaps per sentence reads best.
- Leave out settings you do not need. Omitted values follow the user's defaults.
- Vary `card` between sentences for rhythm; keep one or two fonts per project.
- Do not output HTML or JavaScript for Format A. Output only the lines.

### Format B: the "Copy settings" code (JSON data)

```js
var SETS=[
 {"hold":2600,"gap":10,"text":"\"***REMOVED***\" \"?\"","flaps":[
  {"text":"***REMOVED***","size":44,"font":"Helvetica Neue, Arial, sans-serif","weight":700,"italic":false,
   "color":"#f6f3ec","card":"#1c1c20","fw":232,"fh":114,"start":0,"fall":1600,"jiggle":700},
  {"text":"?","size":72,"font":"Georgia, serif","weight":700,"italic":true,
   "color":"#1c1c20","card":"#f5c84b","fw":101,"fh":187,"start":700,"fall":1200,"jiggle":1100}
 ]}
];
var START_DEFAULTS={"size":44,"font":"Helvetica Neue, Arial, sans-serif","weight":700,"italic":false,"color":"#f6f3ec","card":"#1c1c20","fw":0,"fh":0,"start":0,"fall":1500,"jiggle":700,"stagger":450,"gap":10,"hold":2600};
```

Optional third line: `var ASSETS={"logo":"data:image/png;base64,..."};` (images by name, as data URLs, used by `[img:logo]`). Do not invent image data; leave `ASSETS` out unless you were given it.

Rules: it must be **valid JSON inside `var SETS=...;`** (double quotes, no trailing commas, no comments). A sentence's `text` and its `flaps[].text` must agree (the `text` field is the quoted-words form). Any flap key may be omitted. A `manual` object (which values were set by hand) may be present; do not invent it. The same data can also be pasted into `app.js` to make it permanent.

---

## Working on the code

### Mental model

- Data lives in `SETS` (array of sentences). The editor mutates it directly. Everything on screen is rebuilt from it.
- `layout()` computes sizes and the scale `k`, then calls `applySizes()` and `buildRings()`. `cycle(from, all)` plays the animation. `renderEditor()` rebuilds the editor UI. `refreshRows()` re-applies live edits to rows already on the board.
- Scroll mode (`setScrollMode`, **Scroll** button) replaces `cycle()` with progress-driven posing: sentence spans reuse flap start/fall timings (no hold or jiggle dead travel while scrubbing; `scrollPos` follows `scrollTarget` directly, no lerp), wheel/touch over the stage scrubs forwards/backwards on a finite timeline (forward past the end restarts from the beginning and backward past the start wraps to the end; auto-advance stops on the last sentence; no duplicate wrapped rows), and after 5s idle (or leaving the stage) progress auto-advances again. While it is on, `cycle()` defers to `poseScroll()`. Rows are a stateless window (cur−4…cur+2) built/disposed by progress, so disappeared sentences return when scrolled back to. `setOffscreen` (IntersectionObserver on the stage) pauses while off screen, only resuming if it was the one that paused, and stops the scroll rAF loop entirely while away. Gear ratio `scrollScale` (Scroll → Flaps slider, default 10) scales wheel/touch deltas; `fullFall` disables the front fade-in and shade in both engines.
- Rendering is **CSS 3D** (flaps, rod) plus **two canvases** (rings and end balls). Read "Rules that keep it working" before touching either.

### Data model

```
SETS = [ set, set, ... ]
set  = { text, hold, gap, flaps:[flap...], manual:{hold?,gap?} }
flap = { text, size, font, weight, italic, underline, strike, color, card,
         fw, fh, start, fall, jiggle, manual:{ <key>:true ... } }
DEFAULT  = live defaults (copy of FACTORY + START_DEFAULTS), edited in the Default settings panel
FACTORY  = built-in defaults (size 44, weight 700, fall 1500, jiggle 700, stagger 450, gap 10, hold 2600, fw 0, fh 0 ...)
NORM_KEYS = the flap keys that exist: text size font weight italic underline strike color card fw fh start fall jiggle
```

`manual[key] === true` means "set by hand": Random, Default and Apply-defaults must skip it. Values present in loaded or imported data are marked manual by `norm()`. `fw`/`fh` of 0 in `DEFAULT` mean "fit to the content when the flap is made" (`fitBox`, `defVal`; pictures re-fit the flap once loaded, see rule 10).

### Function map (search by name)

| Area | Functions |
|---|---|
| Text parsing | `parseSentence`, `serialize`, `reconcile` (keeps flap settings when the sentence text is edited; a flap cut into pieces shares its width in proportion to their text, joined pieces add widths, edited text re-fits its width unless hand-set), `plainSplit` (plain-text import mode) |
| Normalising data | `norm`, `prepSet`, `newFlap`, `defVal`, `fitBox` |
| Sizing | `dims`, `cardWidth`, `fitPx` (shrink-to-fit), `styleText`, `applySizes`, `layout`, `extent` |
| 3D graphics | `buildRings`, `drawRings` (rings and balls on canvas), `sizeCanvas`, `mixHex`, `placeHoles` |
| Animation | `buildRow`, `fall`, `cycle`, `fadeRow`, `applyDim`, `sleep`, `setPaused` |
| Scroll mode | `recomputeScroll`, `poseScroll`, `scrollAngle`, `scrollLoop`, `setScrollMode`; globals `scrollMode`, `scrollPos`, `scrollTarget`, `scrollStarts`, `scrollTotal`, `scrollRows` |
| Editor UI | `renderEditor`, `setBody`, `flapCard`, `renderFlapArea`, `renderDefaults`, `menu`, small builders `mk`, `btn`, `field`, `num`, `dd`, `chk`, `col`, `txt` |
| Random / defaults | `randomFlap`, `randomSet`, `resetFlap`, `resetSet`, `applyDefaults`; key lists `FLAP_KEYS`, `SET_KEYS` |
| Icons and images | `fillContent` (the one way flap content is put on screen), `mediaParts`, `mediaEl`, `iconSvg`, `iconDef`, `safeSrc`, `mediaRef`, `imgInfo`, `mediaReady`, `addImageFile`, `usedAssets`, `iconPicker`, `cleanAssets`; data `ICONS`, `ASSETS`, `IMGINFO` |
| Batch import | `parseBatch`, `parseSettings`, `splitLine`, `buildSet`, `parseConfigBlock`, `cleanSet`, `cleanFlap`, `cleanDefaults`, `runImport`, `renderImport`; tables `IMPORT_RANGE`, `IMPORT_ALIAS` |
| Export | `copyConfig` |

### Rules that keep it working

These were learned the hard way. Do not undo them without a strong reason.

1. **Rings and end balls are canvas drawings, not DOM pieces.** An earlier version built each ring from about 22 small 3D elements (hundreds of layers, all crossing the flaps). On real GPUs this could blank the whole view on the first fall. Rings are now projected with the same maths as the board (`proj` inside `drawRings`) and drawn on `cvBack` (under the board: the half of each ring behind the axis) and `cvFront` (over the board: the front half and the balls). Do not go back to per-piece 3D elements.
2. **The projection constants must match the CSS.** `CAM` (900) must equal the `perspective` on `.stage`. `EYE` is the perspective origin x in percent, and the origin y is 10% (`oy=.1*H` in `drawRings`). If you change one side, change the other. Axis sizes (rod radius, `RC`/`HANG`, ball radii, wire, holes) all scale together by `axisScale` in `layout()`/`drawRings()`/`placeHoles()` — update them in all three or the rings and balls detach from the rod. Every row pads to the same `maxSH+hang` in `applySizes()` so each flap's hinge (`-hang` above its slot) sits on the rod axis at any per-sentence scale — never pad by a row's own scaled height, or shorter rows float above the rod and rotate around empty space.
3. **The balls are spheres on the axis.** Each ball is centred on the axis end, projected like everything else, and clipped where the rod's surface meets it (`cd = sqrt(ballR^2 - rodR^2)`). Do not turn them back into screen-facing discs with a z offset: they then look like stickers and ignore the tilt.
4. **Flap size and text size are independent.** `dims()` returns `fw`/`fh`. `fitPx()` only ever shrinks the text, with side padding tied to the flap height so a bigger `size` never makes text smaller. Old data with `flapW`/`flapH` (percent) is converted once in `norm()`.
5. **After a fall, `commitStyles()` then `cancel()`** keeps the landed pose as plain styles. Keep both in the `try` block.
6. **Anything in `renderEditor()` is rebuilt often.** Keep UI state (open panels, import text) in module variables (`openIdx`, `selFlap`, `importText`, ...), not in DOM nodes.
7. **No `alert`, `confirm`, `prompt`, `localStorage`, network calls, or `window.print`.** The page must run inside sandboxed hosts (embedded frames). Destructive actions use a two-click pattern (see "Replace all sentences").
8. **User text is only ever inserted with `textContent`.** Never build HTML from user data. Imported colours and fonts are validated (`toHex`, `toFont`); keep it that way.
9. **Flap content goes through `fillContent`.** Never assign a flap's text with `textContent` directly (faces, chips, the measuring span): it would show `[icon:star]` as words. `fillContent(el, text, measure)` handles plain text, icons and images, and the `measure` form draws empty boxes of the right size so sizing does not depend on images having loaded. Its plain-text branch must clear `el.__ck`, or a later media fill of the same text hits the cache and keeps the stale plain content. `/[` and `/]` in flap text are literal brackets (plain-mode storage for token-shaped text).
10. **Images load later.** `imgInfo` starts loading and `mediaReady` (debounced) refits flaps whose size is not set by hand (`!manual.fw`/`!manual.fh` and default 0), refreshes the chips and redraws. Do not read an image's size synchronously.
11. **Media-only flaps fill the flap.** `fitPx` detects them (the `mo` class on the measuring span) and sizes the font so the content fills 96% of the flap. Mixed flaps use the normal shrink-to-fit.
12. **Only accepted sources.** `safeSrc` allows embedded `data:image/...`, `http(s)://` and plain relative paths, and refuses every other scheme. Imported `ASSETS` are re-checked in `cleanAssets`. Icons are fixed path data in `ICONS`: do not add a way to inject user-supplied SVG or HTML.
13. **Style:** `var` and function declarations, no modules, compact one-space indentation, DOM built with `mk()`/`btn()`/`field()`. Match it. The file is loaded as a classic script at the end of `<body>`, so the globals above exist without imports.

### Checklist: add an icon

Add one entry to `ICONS` in `app.js`: `name:["s","M...","M..."]` for a line drawing (stroke 2) or `["f","M..."]` for a solid shape, all paths on a 24 x 24 grid. Then add the name to the lists in `README.md` and in this file. Nothing else is needed: the picker and the importer read `ICONS`.

### Checklist: add a new per-flap setting

1. `NORM_KEYS` and `FACTORY` (and the `START_DEFAULTS` clean-up in `cleanDefaults` if it needs special handling).
2. Use it where it is drawn: `styleText` or `applySizes`, and `fitBox`/`fitPx` if it changes text size or width.
3. Editor: add the control in `flapCard`, the key to `FLAP_KEYS` (so Random/Default menus know it), and `randomFlap` if it should be randomizable.
4. Default settings panel: `renderDefaults`.
5. Import: `IMPORT_RANGE` or a branch in `parseSettings`, `buildSet`, `cleanFlap`.
6. Docs: the tables in `README.md` and in this file.

### Testing

There is no test suite and no tooling. Use a real browser. Headless Chromium through Playwright works well for automated checks (the globals `SETS`, `rows`, `layout`, `refreshRows`, `cycle`, `parseBatch`, `runImport` are reachable from `page.evaluate`).

Manual checklist before a pull request:

- Opens from `file://` with no console errors.
- Plays through all starting sentences, with and without **Loop sentences**.
- **Axis angle** at -45, 0, +45: rings and both end balls stay attached to the rod ends.
- **With rings** and **Classic** both render. Light and dark system themes both render.
- Change **Text size** on a flap: the flap does not resize. Narrow the flap: the text shrinks, never clips.
- **Import** the example from the panel, then **Copy settings** and import that code with **Replace all sentences**: the result must be identical.
- Narrow phone width (about 390 px): nothing overflows sideways.
- Icons and images: an icon alone, an icon with words, an image from a relative path, an uploaded image; then **Copy settings** and import the code with **Replace all sentences** on a fresh page: the images must come back.

### Things not to do

- Do not add dependencies, a build step, or a framework.
- Do not render user-supplied SVG or HTML markup, and do not allow `javascript:`, `blob:` or other schemes as image sources.
- Do not read `document.styleSheets[].cssRules` (blocked for external stylesheets when opened from `file://`).
- Do not rely on persistence between visits.
- Do not rename setting keys (`size`, `card`, `fw`, `fh`, `fall`, `jiggle`, ...): they appear in users' saved code. If you must, add a migration in `norm()` like the `flapW`/`flapH` one.
