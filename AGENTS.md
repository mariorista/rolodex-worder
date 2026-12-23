# AGENTS.md

Instructions for AI coding agents working on this repository, and for AI assistants asked to write configurations for it. Humans: read `README.md`.

## What this project is

A single-page animation: sentences made of flaps that swing down onto a rod, with a built-in editor. Plain HTML, CSS and JavaScript. **No build step, no dependencies, no network calls by the code, no storage** (a flap image can point at a web address only if the user adds one). Open `index.html` and it runs.

```
index.html   structure and playback controls (ids: stage board rod replay slow pause loop modeScroll scrollGear scrollGearV fullFall paraDots pdLeft pdRight axRings axClassic tilt tiltv dim dimv defaults editor)
style.css    all styling
app.js       all logic (about 3,400 lines). Config is at the top.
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
"hello" "[icon:star]" "world"
"Fast" "and" "simple" | hold=3000 gap=14
* card=#14746f color=#ffffff font=serif italic
"Lines under a star line share its settings"
"This one has its own colour" | card=#d9453b size=50
"[icon:star]" "[icon:heart] and text" | card=#7a3fb0
```

Grammar:

- Sentence part: `"quoted text"` makes one flap. Unquoted words each make their own flap. Inside a flap, write `/"` for a literal quote. Individual words inside a flap may carry square-bracket style tags (`[b]`, `[i]`, `[u]`, `[s]`, `[color:#rrggbb]`, `[size:150%]`, `[font:Georgia]`, closings `[/b]` etc.; see README "Styling individual words") — they are flap-text syntax, never raw HTML.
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

Icons and images are part of a flap's text, inside the quotes: `"[icon:star]"` (icon alone), `"[icon:heart] Love it"` (icon plus words), `"[img:logo.png]"` (image alone), `"[img:https://example.com/a.png]"`, `"[img:name*2]"` (twice as big). `[br]` is a manual line break inside the flap (mediaParts token; fillContent splits parts into .ln lines — a `\n` in the text breaks the same way; fitBox counts breaks for auto height, trailing breaks ignored). Valid icon names: `star`, `heart`, `bolt`, `moon`, `play`, `pause`, `check`, `cross`, `plus`, `minus`, `arrow-right`, `arrow-left`, `arrow-up`, `arrow-down`, `help`, `info`, `warning`, `sun`, `globe`, `smile`, `laugh`, `sad`, `clock`, `home`, `mail`, `search`, `lock`, `user`, `bell`, `camera`, `bookmark`, `flag`, `eye`, `pin`, `chat`, `code`, `window`, `image`. Use only these names. An image is a file path without spaces, an https address, or the name of an uploaded image. Never write raw SVG or HTML. A flap that holds only icons/images fills the flap; mixed with words they follow the text size.

Plain mode (panel option "Plain text: commas split flaps"): the whole line is literal text — no comments, `*` lines, `|` settings or quote grouping. `plainSplit` makes a flap per comma part; `,,` is a literal comma (left-to-right pairing, so `,,,` is a literal comma then a break); empty parts are dropped and whitespace runs collapse to one space. Media token-shaped brackets are stored escaped (`/[`) by the importer so they display as text (`mediaParts` renders `/[` and `/]` as literal brackets); word-style tags such as `[b]` are stored as-is and still take effect in plain mode. Settings after `|` do not apply in plain mode (defaults, or the panel's random look).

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
 {"hold":2600,"gap":10,"text":"\"hello\" \"[icon:star]\" \"world\"","flaps":[
  {"text":"hello","size":44,"font":"Helvetica Neue, Arial, sans-serif","weight":700,"color":"#f6f3ec","card":"#1c1c20","fw":180,"fh":110,"start":0,"fall":1500,"jiggle":700},
  {"text":"[icon:star]","color":"#1c1c20","card":"#f5c84b","fw":110,"fh":110,"start":450,"fall":1500,"jiggle":700},
  {"text":"world","size":72,"font":"Georgia, serif","weight":700,"italic":true,"color":"#1c1c20","card":"#f5c84b","fw":220,"fh":150,"start":900,"fall":1500,"jiggle":700}
 ]}
];
var START_DEFAULTS={"size":44,"font":"Helvetica Neue, Arial, sans-serif","weight":700,"italic":false,"color":"#f6f3ec","card":"#1c1c20","fw":0,"fh":0,"start":0,"fall":1500,"jiggle":700,"stagger":450,"gap":10,"hold":2600};
var COLOURS=[{"name":"Highlight","hex":"#f5c84b"}];
var COLOUR_SCOPE="flap";
```

Images by name go in an optional `ASSETS` line as data URLs (used by `[img:name]`); never invent image data, and leave `ASSETS` out unless you were given it. `COLOURS` is the predefined colour set from Default settings (`[]` when none) and `COLOUR_SCOPE` how it is assigned (`"flap" | "sentence" | "paragraph"`); **Copy settings** always writes both lines, and word-wrap colours (`[color:#ff0000]` inside a flap's text) ride along in `SETS` text, not in these lines. Format A lines cannot carry a colour set — `COLOURS`/`COLOUR_SCOPE` only arrive via Format B (or the editor's **Add colours…** in Default settings); users import one by pasting Copy-settings code into Import and choosing **Replace all sentences**.

Rules: it must be **valid JSON inside `var SETS=...;`** (double quotes, no trailing commas, no comments). A sentence's `text` and its `flaps[].text` must agree (the `text` field is the quoted-words form). Any flap key may be omitted. A `manual` object (which values were set by hand) may be present; do not invent it. The same data can also be pasted into `app.js` to make it permanent.

---

## Working on the code

### Mental model

- Data lives in `SETS` (array of sentences). The editor mutates it directly. Everything on screen is rebuilt from it.
- `layout()` computes sizes and the scale `k`, then calls `applySizes()` and `buildRings()`. `cycle(from, all)` plays the animation. `renderEditor()` rebuilds the editor UI. `refreshRows()` re-applies live edits to rows already on the board.
- **Pause intent** (`pausedIntent` = the last explicit command: Pause, Resume, a sentence's **▶ Play**, **Replay all**). Edits keep calling `cycle()`, which has a paused gate at the top: when `pausedIntent` is on, `cyclePaused(from, keep)` poses statically instead of playing — `posePaused(i)` rebuilds the board with sentence `i` fallen (`rotateX(0deg)`) and still (rows built with `still` so no enter animations), and records `pausedEditIdx=i`; with `keep` (dot-roll landing or scrub hand-back via `setScrollMode(false, true)`) `freezeScrollRows(i)` keeps the rows exactly as posed, frozen. Resume plays `pausedEditIdx` if something was edited/transported while paused, otherwise `setPaused(false)` continues the frozen cycle mid-fall. The scroll idle hand-back runs even while paused so transport always lands frozen. `setOffscreen` stays separate and never touches `pausedIntent`.
- Scroll permission + scrubbing (`scrollAllowed`, **Scroll** button, on by default): the checkbox only permits manual scrolling — clicking it never enters scrubbing itself. While not scrubbing, `cycle()` owns the board with the full JSON timings. A wheel/touch gesture over the stage (only when allowed; the handlers return without `preventDefault` when not, so the page scrolls normally) engages progress-driven posing via `setScrollMode(true)`: sentence spans reuse flap start/fall timings (no hold or jiggle dead travel while scrubbing; `scrollPos` follows `scrollTarget` directly, no lerp) on a finite timeline (forward past the end restarts from the beginning and backward past the start wraps to the end; no duplicate wrapped rows). Scrolling again cancels any pending hand-back. After 5s idle, leaving the stage, or unchecking the permission, `scrollLoop` finishes the current sentence to the next boundary (`startScrollFinish`/`scrollBoundary`; immediately if already standing at a boundary) and hands back with `setScrollMode(false, true)`, whose keep-adoption lets `cycle()` resume the normal roll from that sentence with full timings. Paragraph-dot clicks (`gotoParagraph`) use scrub posing as transport and then follow the same rule: landing from normal playback hands into `cycle()` at once, landing while scrubbing hands back on the 5s idle rule. While scrubbing, `cycle()` defers to `poseScroll()`. Rows are a stateless window (cur−4…cur+2) built/disposed by progress, so disappeared sentences return when scrolled back to. `setOffscreen` (IntersectionObserver on the stage) pauses while off screen, only resuming if it was the one that paused, and stops the scroll rAF loop entirely while away. Gear ratio `scrollScale` (Scroll → Flaps slider, default 10) multiplies wheel/touch deltas; `fullFall` disables the front fade-in and shade in both engines.
- Rendering is **CSS 3D** (flaps, rod) plus **two canvases** (rings and end balls). Read "Rules that keep it working" before touching either.

### Data model

```
SETS = [ set, set, ... ]
set  = { text, hold, gap, para, flaps:[flap...], manual:{hold?,gap?} }   // para = 0-based paragraph index, contiguous blocks
flap = { text, size, font, weight, italic, underline, strike, color, card,
         fw, fh, start, fall, jiggle, manual:{ <key>:true ... } }
DEFAULT  = live defaults (copy of FACTORY + START_DEFAULTS), edited in the Default settings panel
FACTORY  = built-in defaults (size 44, weight 700, fall 1500, jiggle 700, stagger 450, gap 10, hold 2600, fw 0, fh 0 ...)
timeScale = {fall, jiggle, hold, delay} universal runtime multipliers (default 1/1/1.1/1.1, clamped 0.25-3 by setTimeScale); stored times are never changed — fall() multiplies fall/jiggle, cycle() multiplies hold and the start gaps (effStart scales gaps between starts, first start unscaled), scroll posing uses effStart + scaled fall. Persisted only as TIME_SCALE in Copy settings and config.timeScale in exports (the buildFactory tail applies it); imports of a TIME_SCALE line set it via setTimeScale in runImport. The four sliders live at the bottom of Playback and view (index.html .utime 2x2 grid, editor CSS below the marker); dragging reposes scroll mode live and restarts cycle() on release unless paused; imports carrying TIME_SCALE re-sync the slider positions/labels via syncTimeSliders() (called from runImport after setTimeScale) so the bars never show stale values.
NORM_KEYS = the flap keys that exist: text size font weight italic underline strike color card fw fh start fall jiggle
```

`manual[key] === true` means "set by hand": Random, Default and Apply-defaults must skip it. Values present in loaded or imported data are marked manual by `norm()`. `fw`/`fh` of 0 in `DEFAULT` mean "fit to the content when the flap is made" (`fitBox`, `defVal`; pictures re-fit the flap once loaded, see rule 10). The editor's size coupling (`reconcileSizes`) may write a companion field past capacity and marks it manual as it does; the intended sizes it remembers live only in `sizeMem` while a sentence stays open and are never serialized.

**Paragraphs** are contiguous blocks of sentences; `set.para` is the 0-based block index. `tidyParas()` (run at load and inside `structural()`) renumbers by contiguous runs to 0..n-1, so values are always contiguous and `paraKey`/`paraKeys`/dots work one dot per block. The rule for a sentence landing at a position with no explicit choice: it joins the paragraph in front (`adoptPara`); at the very top it joins the one below. `moveSet` makes a sentence adopt the paragraph at its destination; `splitParaAt(i)` starts a new paragraph at sentence `i` by moving that sentence and the rest of its block to a new key (a sentence already first in its block is a no-op; `structural()` then tidies it to its own number). Paste-insert takes `paraForInsert` (`above` default, `below`, `new`, `json` — the chooser wins over JSON); with `new` the inserted sentence joins the block above and `splitParaAt(at)` starts the new paragraph there, or at the very top gets a key before the first block. Import append shifts text sets by the last paragraph (continues it, then blank lines add new ones) and JSON sets by last+1 (new paragraphs after yours). `set.para` is persisted in `SETS` (Copy settings, export) and survives `cleanSet` (clamped to a non-negative integer).

### Function map (search by name)

| Area | Functions |
|---|---|
| Text parsing | `parseSentence`, `serialize`, `reconcile` (keeps flap settings when the sentence text is edited; a flap cut into pieces shares its width in proportion to their text, joined pieces add widths, edited text re-fits its width unless hand-set), `plainSplit` (plain-text import mode); word-style tags (`[b]`…`[/font]`) are flap-text syntax tokenized inside `mediaParts` |
| Normalising data | `norm`, `prepSet`, `newFlap`, `defVal`, `fitBox` |
| Sizing | `dims`, `cardWidth`, `fitPx` (shrink-to-fit safeguard), `styleText`, `applySizes`, `layout`, `extent`; editor-only soft coupling `fitNeed` + `reconcileSizes` (intended-size memory `sizeMem`, while a sentence is open) |
| 3D graphics | `buildRings`, `drawRings` (rings and balls on canvas), `sizeCanvas`, `mixHex`, `placeHoles` |
| Animation | `buildRow`, `fall`, `cycle`, `fadeRow`, `applyDim`, `sleep`, `setPaused`; pause gate `posePaused`, `freezeScrollRows`, `cyclePaused`, `playCycle`, `togglePause` (`pausedIntent`, `pausedEditIdx`) |
| Scroll mode | `recomputeScroll`, `poseScroll`, `scrollAngle`, `scrollLoop`, `scrollBoundary`, `startScrollFinish`, `setScrollMode`; globals `scrollMode`, `scrollAllowed`, `scrollFinishing`, `scrollFinishPos`, `scrollFinishIdx`, `scrollPos`, `scrollTarget`, `scrollStarts`, `scrollTotal`, `scrollRows` |
| Paragraph dots & paragraphs | `paraKey`, `paraKeys`, `applyParaDots`, `updateParaDots`, `gotoParagraph` (click rolls via scrub posing, then hands back per the idle rule unless it landed from normal playback); assignment `tidyParas` (contiguous runs, called at load and in `structural`), `paraCount`, `adoptPara`, `paraForInsert`, `splitParaAt`, `paraChanged`, `moveSet` (sentence number box → move within the list, adopts destination paragraph) |
| Colour set | `COLOURS`, `COLOUR_SCOPE`, `setColour`, `renderColours` / "Add colours…" (scope per flap/sentence/paragraph for Random and import) |
| Editor UI | `renderEditor`, `setBody` (Sentence box + Style-selection wrap tools + paragraph chooser), `flapCard`, `renderFlapArea`, `renderDefaults`, `menu`, small builders `mk`, `btn`, `field`, `num`, `dd`, `chk`, `col`, `txt`; header number input moves the sentence via `moveSet` |
| Random / defaults | `randomFlap`, `randomSet`, `resetFlap`, `resetSet`, `applyDefaults`; key lists `FLAP_KEYS`, `SET_KEYS` |
| Icons and images | `fillContent` (the one way flap content is put on screen; also builds styled-word spans), `mediaParts` (media + word-style tokenizer), `mediaEl`, `iconSvg`, `iconDef`, `safeSrc`, `mediaRef`, `imgInfo`, `mediaReady`, `addImageFile`, `usedAssets`, `iconPicker`, `cleanAssets`; data `ICONS`, `ASSETS`, `IMGINFO` |
| Batch import | `parseBatch`, `parseSettings`, `splitLine`, `buildSet`, `parseConfigBlock`, `cleanSet`, `cleanFlap`, `cleanDefaults`, `runImport`, `renderImport`; tables `IMPORT_RANGE`, `IMPORT_ALIAS`; append paragraph shifts happen in `runImport` before `structural(first)` tidies |
| Paste one sentence | `parseOneSentence` (accepts only one `{...}` sentence object: strips leading `//` Copy header, refuses lists/configs), `applyPaste` (insert after = `paraForInsert`, replace = two-click, keeps original paragraph), `renderPaste` (box under the sentence; state `pasteIdx`, `pasteText`, `pastePara`, `pasteMsg`) |
| Export | `copyConfig`, `exportPlayer`, `buildFactory` (standalone player factory; `PLAYER_FACTORY`/`PLAYER_CSS_CORE` embedded snapshot in `app.js` must be regenerated after any core/CSS change — see the CORE markers) |

### Rules that keep it working

These were learned the hard way. Do not undo them without a strong reason.

1. **Rings and end balls are canvas drawings, not DOM pieces.** An earlier version built each ring from about 22 small 3D elements (hundreds of layers, all crossing the flaps). On real GPUs this could blank the whole view on the first fall. Rings are now projected with the same maths as the board (`proj` inside `drawRings`) and drawn on `cvBack` (under the board: the half of each ring behind the axis) and `cvFront` (over the board: the front half and the balls). Do not go back to per-piece 3D elements.
2. **The projection constants must match the CSS.** `CAM` (900) must equal the `perspective` on `.stage`. `EYE` is the perspective origin x in percent, and the origin y is 10% (`oy=.1*H` in `drawRings`). If you change one side, change the other. Axis sizes (rod radius, `RC`/`HANG`, ball radii, wire, holes) all scale together by `axisScale` in `layout()`/`drawRings()`/`placeHoles()` — update them in all three or the rings and balls detach from the rod. Every row pads to the same `maxSH+hang` in `applySizes()` so each flap's hinge (`-hang` above its slot) sits on the rod axis at any per-sentence scale — never pad by a row's own scaled height, or shorter rows float above the rod and rotate around empty space.
3. **The balls are spheres on the axis.** Each ball is centred on the axis end, projected like everything else, and clipped where the rod's surface meets it (`cd = sqrt(ballR^2 - rodR^2)`). Do not turn them back into screen-facing discs with a z offset: they then look like stickers and ignore the tilt.
4. **Flap size and text size are independent until they meet.** `dims()` returns `fw`/`fh`. `fitPx()` only ever shrinks the text, with side padding tied to the flap height so a bigger `size` never makes text smaller. In the flap editor only, `reconcileSizes()` couples them past capacity (text up grows the binding flap dimension; flap down writes the text size down) and remembers intended sizes in `sizeMem` while the sentence stays open, restoring toward them when room allows. Keep that memory session-only: it is never serialized, and closing/switching the sentence, editing the sentence text, or a bulk Random/Default refresh re-baselines it from stored values. Old data with `flapW`/`flapH` (percent) is converted once in `norm()`.
5. **After a fall, `commitStyles()` then `cancel()`** keeps the landed pose as plain styles. Keep both in the `try` block.
6. **Anything in `renderEditor()` is rebuilt often.** Keep UI state (open panels, import text) in module variables (`openIdx`, `selFlap`, `importText`, ...), not in DOM nodes.
7. **No `alert`, `confirm`, `prompt`, `localStorage`, network calls, or `window.print`.** The page must run inside sandboxed hosts (embedded frames). Destructive actions use a two-click pattern (see "Replace all sentences").
8. **User text is only ever inserted with `textContent`.** Never build HTML from user data. Word-style tags become spans carrying validated inline properties only (colour/size/font values are checked in `mediaParts`; invalid ones are ignored). Imported colours and fonts are validated (`toHex`, `toFont`); keep it that way.
9. **Flap content goes through `fillContent`.** Never assign a flap's text with `textContent` directly (faces, chips, the measuring span): it would show `[icon:star]` as words. `fillContent(el, text, measure)` handles plain text, icons and images, and styled word runs, and the `measure` form draws empty boxes of the right size so sizing does not depend on images having loaded (styled runs measure as their spans). Its plain-text fast path (no media and no style tags) must clear `el.__ck`, or a later media/style fill of the same text hits the cache and keeps the stale plain content. `/[` and `/]` in flap text are literal brackets (plain-mode storage for token-shaped text).
10. **Images load later.** `imgInfo` starts loading and `mediaReady` (debounced) refits flaps whose size is not set by hand (`!manual.fw`/`!manual.fh` and default 0), refreshes the chips and redraws. Do not read an image's size synchronously. For SVGs the aspect comes from `svgAspect` (the `viewBox` ratio in the data URL), never from the browser's natural size: browsers report viewBox-only SVGs as 300×70, 300×150, or 0×0 depending on version/load path, and trusting that made exported logos render ~square-boxed and tiny while the editor (which seeds `IMGINFO` at upload via `addImageFile`, also using `svgAspect` now) looked correct. A media-only flap's fill is scaled by `min(1, first image mult)`, so `[img:name*0.5]` — what the flap card's Image size slider writes into the flap text — shrinks the picture inside the flap independently of flap size; at 1 or more it fills as before.
11. **Media-only flaps fill the flap.** `fitPx` detects them (the `mo` class on the measuring span) and sizes the font so the content fills 96% of the flap. Mixed flaps use the normal shrink-to-fit. The size coupling (`fitNeed`) returns null for media-only flaps and never touches them.
12. **Only accepted sources.** `safeSrc` allows embedded `data:image/...`, `http(s)://` and plain relative paths, and refuses every other scheme. Imported `ASSETS` are re-checked in `cleanAssets`. Icons are fixed path data in `ICONS`: do not add a way to inject user-supplied SVG or HTML.
13. **Style:** `var` and function declarations, no modules, compact one-space indentation, DOM built with `mk()`/`btn()`/`field()`. Match it. The file is loaded as a classic script at the end of `<body>`, so the globals above exist without imports.
14. **Pause is the user's command.** Only explicit controls change `pausedIntent` (Pause/Resume buttons, ▶ Play, Replay all). Never call `setPaused(false)` or clear `pausedIntent` from an edit path; edits call `cycle()` and its paused gate poses statically (`posePaused` / `freezeScrollRows`). `setOffscreen` may pause and resume on its own but must leave `pausedIntent` alone. `pausedIntent` is core (it defaults false in the exported player, which has no pause button).
15. **Paragraphs stay contiguous blocks.** Every structural change goes through `structural()`, which tidies them. Any new insertion path must set the sentence's `para` first (`adoptPara` / `paraForInsert`); never hand out arbitrary numbers and skip tidying, or dots and the colour scope will misgroup sentences.
16. **One-sentence paste is strict.** `parseOneSentence` accepts only a single `{...}` sentence object, cleaned through `cleanSet`/`prepSet`. Lists and whole configurations are refused and pointed at Import; keep it that way so paste can never touch other sentences.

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
- **Hide settings button** (`#cfgMenu`, three lines at the top right of the Playback box): clicking it adds `cfgHidden` to `body`, hiding every `.cfg` section and the editor so only the animation shows, with the button fixed at the bottom right of the viewport; clicking again removes the class and the settings return to their place (`aria-expanded`/label swap in the page-controls wiring).
- Plays through all starting sentences, with and without **Loop sentences**.
- **Axis angle** at -45, 0, +45: rings and both end balls stay attached to the rod ends.
- **With rings** and **Classic** both render. Light and dark system themes both render.
- Change **Text size** on a flap within fit: the flap does not resize. Raise it past capacity: the binding flap dimension grows. Narrow the flap past capacity: the stored text size is written down (never clips), and growing the flap back within the same open sentence restores it toward the intended size; closing the sentence forgets the intended size.
- **Word styling**: `[b]`, `[color:…][u]…[/u][/color]`, `[size:150%]` etc. render and measure; `/[` shows a literal bracket; select words in the Sentence box and use **Style selection**.
- **Scroll permission**: with Scroll on, wheel over the stage scrubs, and 5s after stopping the normal roll resumes from the next sentence; with Scroll off, the wheel scrolls the page and never moves the flaps. **Paragraph dots**: click a dot and the board rolls there and continues normally.
- **Import** the example from the panel, then **Copy settings** and import that code with **Replace all sentences**: the result must be identical.
- Narrow phone width (about 390 px): nothing overflows sideways.
- Icons and images: an icon alone, an icon with words, an image from a relative path, an uploaded image; then **Copy settings** and import the code with **Replace all sentences** on a fresh page: the images must come back.
- **Export**: both one-file and zip exports open standalone (including from `file://` via the embedded snapshot), play, scrub when `scrollAllowed`, hand back to the normal roll after 5s idle, and show styled words.
- **Pause memory**: press Pause, then edit text, a flap setting, Random, or add/remove/move a sentence: the edited sentence is shown fallen and the board stays paused (nothing rolls); Resume plays that sentence. Pause mid-fall and Resume continues from the frozen angle. Dots and wheel scrubbing while paused land frozen and stay paused.
- **Paste**: Copy a sentence, Paste on another → Insert after places it below with the paragraph-above default (chooser overrides, including the JSON's paragraph); Replace needs two clicks and keeps the sentence's place and paragraph; pasting a list or a whole config is refused with a message and changes nothing.
- **Number move**: type a new number for a sentence and press Enter: it becomes exactly that position and adopts the paragraph at its destination; a number outside 1..N is refused and the input resets.
- **Paragraphs**: New paragraph here / Same as above / Same as below update the ¶ badge, "Paragraph N of M" and the dot count; appended text continues the last paragraph then its blank lines; appended JSON starts new paragraphs after the last.

### Things not to do

- Do not add dependencies, a build step, or a framework.
- Do not render user-supplied SVG or HTML markup, and do not allow `javascript:`, `blob:` or other schemes as image sources.
- Do not read `document.styleSheets[].cssRules` (blocked for external stylesheets when opened from `file://`).
- Do not rely on persistence between visits.
- Do not rename setting keys (`size`, `card`, `fw`, `fh`, `fall`, `jiggle`, ...): they appear in users' saved code. If you must, add a migration in `norm()` like the `flapW`/`flapH` one.
- Do not persist the size-coupling memory (`sizeMem`) or make coupling render-time: intended sizes are session-only editor state, and `fitPx` stays the stateless render safeguard.
- Do not edit core code or core CSS without regenerating the embedded export snapshot in `app.js` (the `PLAYER_FACTORY`/`PLAYER_CSS_CORE` fallback for `file://` exports).
- The `/* editor */` marker in `style.css` is the export boundary: exports get only the CSS above it. Player-needed rules (`.mx`, `img.mx`, `.mo`, paragraph dots, core layout) must stay **above** it. Putting media rules below it shipped exports whose placeholder spans collapse to 0 width, so `fitPx` fell back to the raw text size and every image/icon rendered tiny while the editor (full stylesheet) looked correct.
