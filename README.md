# Word Rolodex Animation

Sentences that fall into place, one flap at a time, like a flip sign hanging on a metal rod.

Each sentence is made of **flaps**, and a flap can hold **text, icons and images**. Blank flaps wait upside down above a rod, then swing down over the previous sentence, bounce, and settle. You write the sentences, style every flap, and watch it play, all in the page itself.

![Word Rolodex Animation demo](demo.gif)

**Live demo:** [mariorista.github.io/rolodex-worder](https://mariorista.github.io/rolodex-worder/) — the full interactive app, no download needed.

- **No install, no build, no dependencies.** Plain HTML, CSS and JavaScript.
- **Works offline.** Nothing is loaded from the internet and nothing is sent anywhere, unless you choose to show an image from a web address.
- **Built-in editor.** Change anything live and see it immediately.
- **Batch import.** Paste dozens of sentences, with their settings, in one go.

## Run it

Download or clone the folder and open `index.html` in a browser. That is all.

```
rolodex-worder/
  index.html   page structure and the playback controls
  style.css    all styling
  app.js       all logic, plus your starting sentences at the very top
```

To put it online, upload the folder to any static host (GitHub Pages works).

Works in current versions of Chrome, Edge, Firefox and Safari. It uses CSS 3D transforms, the Web Animations API, `<canvas>`, and ordinary `<img>`/SVG elements for icons and images.

## What it can do

- Show any number of **sentences**, each with any number of **flaps**.
- Style every flap on its own: **font, weight, italic, underline, strikethrough, text colour, flap colour, text size, flap width and height**.
- Put **icons and images** on flaps, alone or next to words.
- Style **individual words** inside a flap — bold, italic, underline, strikethrough, colour, size and font — without changing the whole flap (see below).
- Control the timing of every flap: **when it falls, how long it falls, how long it bounces**.
- Control each sentence: **gap between flaps** and **how long it stays on view** before the next one falls over it.
- Show the flaps hanging from a **rod with rings** (real 3D wire loops and a ball at each end) or a **classic plain rod**.
- **Tilt the whole rod** from -45° to +45° to see it from an angle.
- **Dim the earlier sentences** so the newest one stands out.
- Jump between **paragraphs** with the dots beside the board — clicking a dot rolls through the sentences in between.
- Assign every sentence to a **paragraph**, and move a sentence to any **number** in the list.
- **Paste one sentence's JSON** straight back in: insert it after any sentence or replace that sentence.
- **Pause for real** while you edit: changes show as a still, already-fallen preview and nothing plays until you press play.
- Use a **predefined colour set** for random and imported looks, applied per flap, per sentence or per paragraph.
- **Scroll by hand** with wheel or finger (when allowed), then let go: after 5 seconds the normal roll resumes by itself.
- **Randomize** the look of a flap or a whole sentence, or reset it to your defaults.
- **Import** many sentences at once from plain text.
- **Copy your settings** as code, so nothing you built is lost.

A flap shows text (optionally underlined or struck through as a whole flap, with individual words styled separately — see Styling individual words), icons and images. There are no maths formulas or super/subscripts.

## The pieces, visually

**Flap → sentence → paragraph.** A flap is one card on the rod. A sentence is a row of flaps. A paragraph is a block of consecutive sentences (one dot). You move between paragraphs with the dots, and you assign sentences to paragraphs with the paragraph chooser in the editor.

```
PARAGRAPH 1 = a block of consecutive sentences
|
+-- SENTENCE 1 (one line of import text, or one entry in the list)
|     +-- FLAP: "hello"          (text, icon or image)
|     +-- FLAP: "[icon:star]"
|     +-- FLAP: "world"
+-- SENTENCE 2
|
PARAGRAPH 2 = the next block (blank line on import, or the paragraph chooser)
+-- SENTENCE 3
```

**One line of text → one sentence.** In import and in the sentence box, what is in quotes stays together in one flap, and every unquoted word becomes its own flap. Settings after a `|` apply to the whole sentence:

```
"hello brave"  new  world  | hold=3000 gap=14
      |         |     |    |
      v         v     v    +-- sentence settings (hold, gap)
[hello brave] [new] [world]
  ^ quotes: words stay together in ONE flap
              ^ no quotes: one flap per word
```

**Where a flap's look comes from.** The Default settings panel supplies every value. The Random and Default menus rework a flap or sentence, but only the settings you tick — and they never touch values you set by hand (the ● marker):

```
DEFAULT SETTINGS panel
   |  starting values for everything you have NOT set by hand
   v
COLOUR SET (optional) --> RANDOM menu -->+
DEFAULT menu --------------------------> +--> FLAP / SENTENCE LOOK
SET BY HAND (dot) ---------------------->+
   typed, picked or imported by you: always wins —
   Random and Default skip these completely
```

**Importing a colour set, for later use.** A colour set is your list of flap colours (with a name and a hex value each) that Random and import's random look draw from, assigned per flap, per sentence or per paragraph. There are two ways to get one:

```
ROUTE 1 — build it here
  Default settings panel
        |
        v
  "Add colours…" button
        |
        v
  type one colour per line:  Name #HEX   (or just #HEX)
        |
        v
  "Add these colours" button
        |
        v
  "Assign set colours:"  [x] per flap  [ ] per sentence  [ ] per paragraph
        |
        v
  DONE — swatches appear on the flap colour pickers, and Random uses the set

ROUTE 2 — bring one in with Copy settings code
  var COLOURS=[{"name":"Highlight","hex":"#f5c84b"}];
  var COLOUR_SCOPE="flap";        ("sentence" or "paragraph" also possible)
        |
        v
  Import sentences… -> JSON import box -> paste -> Replace all sentences
        |
        v
  DONE — the same colour set, with its assignment restored

Plain import lines ("hello" | card=red) cannot carry a colour set — JSON only.
Nothing is stored between visits: keep a colour set permanently with
Copy settings + "Save your work" below.
```

## The page controls

| Control | What it does |
|---|---|
| **Replay all** | Starts again from the first sentence and plays through all of them |
| **Slow motion** | Plays 3 times slower, to inspect the movement |
| **Pause / Resume** | Freezes the animation and keeps it frozen while you edit. Edits made while paused show the edited sentence already fallen and still on the board; nothing plays again until you press Resume (which then plays what you edited), a sentence's **▶ Play**, or **Replay all** |
| **Loop sentences** | Keeps going round the sentences forever instead of stopping on the last one |
| **≡ menu button** (top right of this box) | Hides all the settings below the animation so the animation fills the view without clutter. The button shrinks to three lines fixed at the bottom right of the screen; click it again and the settings return to their place |
| **Scroll** | Permission checkbox for manual scrolling (on by default). While on, wheel or finger over the animation scrubs forwards/backwards immediately (no hold or bounce dead travel in the finite timeline: auto-play stops on the last sentence, scrolling forward at the end restarts from the beginning, scrolling backward at the beginning wraps to the end and rewinds from there). Left alone for 5 seconds after scrolling, the current sentence finishes and the normal roll resumes from the next sentence with its full timings. While off, manual scrolling is never applied and the page scrolls normally over the animation |
| **Scroll → Flaps slider** | Gear ratio for manual scrolling: multiplies wheel/touch deltas (0.5×–12×, default 10×) |
| **Full fall visible** | Falling flaps stay fully opaque (no front fade-in or shade darkening) in both modes (on by default) |
| **Axis: With rings / Classic** | Switches between the ring rod and the plain thin rod |
| **Axis angle** | Tilts the rod, -45° to +45°. Negative brings the right end toward you |
| **Dim earlier sentences** | 0 to 100%. How much the older fallen sentences fade |
| **Paragraph dots** | Show or hide the dots beside the board (one per paragraph; the current one is lit, earlier ones brighter). Clicking a dot rolls to that paragraph |
| **Dots Left / Right** | Which side of the board the paragraph dots sit on |

Playback rule: three sentences always wait standing behind each other above the rod. The last three that fell stay on view (the newest in front, the two before it dimmed). Anything older fades away.

## The editor (below the animation)

Click a sentence to open it.

- **Sentence box**: type the sentence. Words in `"quotes"` become one flap. Words without quotes get a flap each. Write `/"` for a quote mark inside a flap. Splitting one flap shares its original width between the pieces in proportion to their text; joining flaps adds their widths; editing a flap's text re-fits its width unless you set the width by hand. The **Style selection** controls above the box wrap selected words in word-style tags (see below).
- **Flap chips**: click a flap to open its settings (icon and image, font, colours, size, timing...). Text size and flap size couple softly at the fit limit — see the settings reference below.
- **Play**, **up/down arrows** (reorder), **+** (duplicate this sentence after this one), **Copy** (this sentence as JSON), **Paste** (paste one sentence's JSON here), **Remove**.
- **Paste** opens a box under the sentence: paste the `{...}` code from a sentence's **Copy** (one sentence only; lists and whole configurations go in **Import sentences...**), then **Insert after this sentence** or **Replace this sentence** (needs a second click). The box also has a paragraph chooser for the pasted sentence: join the paragraph above (default), join the paragraph below, start a new paragraph here, or use the paragraph from the pasted JSON.
- **Sentence number** (the circle at the left): click it, type another number within the list, and press Enter. The sentence is taken out and becomes that numbered position in the order.
- **Paragraph chooser** in the open sentence shows "Paragraph N of M" and lets you join the paragraph above or below, or start a new paragraph at this sentence (the sentence and the rest of its paragraph become the new paragraph). A small ¶ badge in each sentence header shows its paragraph. Paragraphs are always blocks of consecutive sentences, numbered 1, 2, 3… in the order they appear.
- **Random** and **Default** menus, on both sentences and flaps: pick which settings to randomize or reset (see "Where a flap's look comes from" above).
- **+ Add sentence**, **Import sentences...**, **Copy settings** at the bottom.
- **Default settings** panel: the values used for everything you have not set by hand.
- **Colour set** (in the Default settings panel): predefined flap colours used by Random and by import's random look, applied per flap, per sentence, or per paragraph. When the set is not empty, swatches appear on the flap colour picker. See "Importing a colour set, for later use" above for both ways to fill it.

### "Set by hand" (the ● marker)

When you change a value yourself, it is marked **set by hand** and is protected. Random, Default and "Apply defaults" never touch it. Everything else follows the Default settings. Imported values count as set by hand.

## Settings reference

Per flap:

| Setting | Meaning | Unit | Default | Editor range |
|---|---|---|---|---|
| `text` | The words on the flap, including any `[icon:name]` / `[img:…]` tokens (see Icons and images) | text | | |
| `size` | Text size. At render it only shrinks if it does not fit the flap; in the editor it couples with flap size at the fit limit (see below) | px | 44 | 12-140 |
| `font` | Font stack. Built in: Sans, Serif, Mono, Impact, Trebuchet, Verdana, Times | CSS font-family | Sans (Helvetica) | |
| `weight` | Boldness | 300 400 500 700 900 | 700 | |
| `italic` | Slanted text | true/false | false | |
| `underline` | Underlined text (whole flap) | true/false | false | |
| `strike` | Struck-through text (whole flap) | true/false | false | |
| `color` | Text colour | `#rrggbb` | `#f6f3ec` | |
| `card` | Flap colour | `#rrggbb` | `#1c1c20` | |
| `fw` | Flap width (see the coupling note below) | px | 0 = fit to the content when created | 20-1600 |
| `fh` | Flap height (see the coupling note below) | px | 0 = fit to the content when created | 20-600 |
| `start` | Delay before this flap falls, counted from when its sentence starts | ms | 0 (then 450 more per flap) | 0-8000 |
| `fall` | How long the swing down takes | ms | 1500 | 200-5000 |
| `jiggle` | How long the bounce after landing lasts. 0 = no bounce | ms | 700 | 0-3000 |

Per sentence:

| Setting | Meaning | Unit | Default | Editor range |
|---|---|---|---|---|
| `hold` | How long the sentence stays on view before the next one falls over it | ms | 2600 | 0-10000 |
| `gap` | Space between its flaps | px | 10 | 0-80 |

Default-only:

| Setting | Meaning | Unit | Default |
|---|---|---|---|
| `stagger` | Extra delay between flaps when new flaps are created by writing more words | ms | 450 |

**Universal timing:** at the bottom of **Playback and view** there are four drag sliders — **Fall time**, **Bounce length**, **Time on view** and **Between flaps** (25–300%). They multiply every stored time at runtime, proportionally, whatever value each flap or sentence has; the stored values themselves never change, and 100% plays them exactly as written (time on view and between flaps start at 110%). The slider values travel with **Copy settings** (`var TIME_SCALE=...`) and with exports, which apply them over the stored times. Within a sentence, flaps may start falling while the previous one is still falling; the next sentence only begins after the previous one has fully landed plus its time on view.

### Flap size and text size: independent until they meet

A flap has its own width and height, and its text its own size. While the text comfortably fits inside the flap, changing one never changes the other. In the flap editor controls they couple at the limit: raising the text size beyond what fits grows the flap dimension that is in the way (width or height), and shrinking the flap below what the text needs writes the text size down to fit. While the sentence stays open, the sizes you set yourself are remembered as the intended ones: those coupled adjustments are temporary, and growing the flap back (or bringing the text back down) restores toward the intended sizes as far as they fit. Closing or switching away from the sentence forgets them — whatever the boxes show at that point is what stays stored. Media-only flaps are exempt. At render time the text still never clips: it is **shrunk to fit** whenever board scaling, imports or the editor maxima leave it too big for its flap. `fw` and `fh` set to 0 in the Default settings mean "fit the flap to its content when the flap is created" (a picture's flap takes the picture's shape once it has loaded).

## Styling individual words

Words inside a flap can carry their own style without changing the flap's overall style, using square‑bracket tags around the word or phrase:

```
"[b]important[/b] and [color:#38bdf8][u]this[/u][/color] stays"
"[size:150%]big[/size] [font:Georgia]serif[/font] [s]old[/s]"
```

- `[b]` bold (weight 900), `[i]` italic, `[u]` underline, `[s]` strikethrough
- `[color:#rrggbb]` text colour (a CSS colour name such as `red` also works)
- `[size:150%]` size as a percentage of the flap's text size (clamped to 50–300%; still shrunk to fit the flap)
- `[font:Georgia]` font family (single names work best; put the phrase in quotes as usual)

Tags can nest (`[color:red][u]word[/u][/color]`) and unclosed tags close automatically at the end of the flap. `\[` and `\]` produce literal brackets. `[br]` inside a flap starts a new line on the same flap (repeat for more lines; a real line break in JSON text does the same) — `/[br]` prints `[br]` literally. In the editor, select text in the Sentence box and use the **Style selection** controls (B / I / U / S, colour, size, font) to wrap it for you. Icons and images can sit inside a styled run and take its colour/size.

## Icons and images

A flap can show icons and images as well as words. They are written inside the flap's text, in square brackets:

```
"[icon:star]"                  a flap that shows only a star
"[icon:heart] Love it"         an icon, then words, on one flap
"[img:logo.png]"               an image from a file next to index.html
"[img:https://example.com/a.png]"   an image from the web
"[img:mylogo]"                 an image you uploaded in the editor
"[img:logo*2]"                 the same image twice as big
```

You do not have to type this. Open a flap in the editor and use **Icon or image**: click an icon to add it, choose an image file from your computer, or drag the **Image size** slider to resize the flap's image(s) independently of the flap. (A web address or file path still works when typed as `[img:...]` in the flap text.)

**Icons** (38 built in) use the colour of the flap's text. Names: `star`, `heart`, `bolt`, `moon`, `play`, `pause`, `check`, `cross`, `plus`, `minus`, `arrow-right`, `arrow-left`, `arrow-up`, `arrow-down`, `help`, `info`, `warning`, `sun`, `globe`, `smile`, `laugh`, `sad`, `clock`, `home`, `mail`, `search`, `lock`, `user`, `bell`, `camera`, `bookmark`, `flag`, `eye`, `pin`, `chat`, `code`, `window`, `image`.

**Images** can come from three places:

- **Uploaded in the editor.** The image is made smaller if it is big (longest side 640 px) and kept inside your settings under a name, so it works anywhere, with no files to carry around. **Copy settings** includes it as `var ASSETS=...`. Large photos make the settings code long, so prefer small images.
- **A file path** such as `images/logo.png`, relative to `index.html`. Best for a project in a folder or on GitHub. It works only where the file exists next to the page.
- **A web address** (`https://...`). Needs an internet connection, and the other site must allow it.

How they are sized:

- **Next to words**, an icon or image is a little taller than the text and follows the text size.
- **Alone on a flap** (nothing but icons and images), it **fills the flap**, keeping its shape, with a small margin. Resize the flap to resize the picture. The text size is not used.
- `*number` after the name scales one item: `[icon:star*2]`, and the editor's **Image size** slider sets it for the flap's image(s). On a picture-only flap, 1 or more fills the flap and less than 1 shrinks the picture inside it, independently of the flap size; next to words it scales the picture against the text. Anything that does not fit is shrunk to fit.
- If a flap's size is set to fit its content (the default), it takes the picture's shape once the image has loaded.

Safety: only icon names, uploaded image names, web addresses, file paths and embedded images are accepted. Anything else (scripts, raw SVG or HTML code) is refused. A name that cannot be used shows a faint picture frame instead.

Limits: an uploaded animated GIF becomes a still picture (a web address or file path keeps the animation). Uploaded SVG files must be under about 400 KB.

## Import many sentences at once

Click **Import sentences...** at the bottom of the editor, paste text, then **Add to the end** or **Replace all sentences** (needs a second click).

One sentence per line:

```
# lines starting with # are notes
"hello" "[icon:star]" "world"
"Fast" "and" "simple" | hold=3000 gap=14
* card=#14746f color=#ffffff font=serif italic
"Lines under a star line share its settings"
"This one has its own colour" | card=#d9453b size=50
"[icon:star]" "[icon:heart] and text" | card=#7a3fb0
```

Rules:

- A line is a sentence, written like the sentence box (`"quotes"` group words).
- After a `|` come settings for that line, as `name=value` pairs. A bare `italic`, `underline`, `strike` or `bold` also works.
- A line starting with `*` sets shared settings for the lines below it. A lone `*` clears them.
- Lines starting with `#` or `//` are notes. Empty lines are ignored.
- Values with spaces need quotes: `font="Times New Roman"`.
- Anything you leave out follows the Default settings. Anything you set is protected as set by hand.
- Icons and images go inside the quotes: `"[icon:star]"`, `"[img:logo.png]"`. An unknown icon name is reported with its line number.
- **Plain text mode** (choose it in the panel): each line is a sentence and each comma-separated part is a flap. Write `,,` to keep a comma inside a flap. Everything else is literal, including quotes, `|` and lines starting with `#` or `*` — do not escape anything yourself in this mode, the app handles quotes. `[icon:…]`/`[img:…]` written as text stays text here; word-style tags such as `[b]` still take effect.
- **Paragraphs:** in text import a blank line starts a new paragraph. With **Add to the end**, imported text continues the paragraph of your last sentence and then follows its blank lines; imported JSON starts new paragraphs after your last one, keeping its own paragraph breaks. With **Replace all sentences**, imported paragraph breaks are kept. Paragraphs are renumbered 1, 2, 3… in order.

Settings you can use: `size`, `font`, `weight`, `italic`, `underline`, `strike`, `color`, `card`, `fw`, `fh`, `fall`, `jiggle`, `start`, `stagger`, `hold`, `gap`.

Also accepted: `colour`, `ink` (= `color`), `bg`, `background` (= `card`), `width` (= `fw`), `height` (= `fh`), `bounce` (= `jiggle`), `delay` (= `start`), `fontsize` (= `size`), `strikethrough` (= `strike`). Fonts: `sans`, `serif`, `mono` or any font name. Colours: names (`tomato`), `#hex`, or `rgb(...)`. `bold` means weight 700.

Options in the panel: how each line becomes flaps (**a flap per word**, **the whole line in one flap**, or **plain text: commas split flaps**), and **a random look** for every sentence (also applies in plain text mode).

Numbers outside the allowed range are limited to it. Anything it cannot understand is skipped and reported with its line number, and the rest still imports.

You can also paste the code made by **Copy settings**. "Replace all sentences" then restores your sentences, your default settings, your predefined colour set and its assignment, your uploaded images, and your universal timing, exactly.

## Export a standalone player

The white **Export Rolodex ▾** button at the bottom right of the editor is a dropdown with two choices, both with your current sentences and settings baked in and **no settings UI** — just the Rolodex rolling, keeping the full playback behaviour: auto-play with the baked timings, wheel/touch scrubbing over the animation while scrolling is allowed (`scrollAllowed` in the config; there is no checkbox in the exported player), a seamless return to the normal roll after 5 seconds idle, wrap-around at both ends while scrubbing, automatic pausing while off screen, and the paragraph dots beside the board if they are showing (their side is baked in too). **One file** downloads a single self-contained `rolodex.html`. **Multiple files** downloads a single `rolodex.zip` containing `rolodex.html` plus separate `rolodex.css`, `rolodex.js` (the `RolodexPlayer` factory) and `rolodex-config.js` (the baked-in sentences/settings as `window.RolodexConfig`) — unzip it into one folder, open the HTML, and edit each file separately as you like.

The file also exposes `window.RolodexPlayer(container, config)` — the same factory the page itself uses — so you can run several independent Rolodexes on one page: create a container element per instance and call `RolodexPlayer` on each with its own `{sets, assets, defaults, dim, scrollScale, scrollAllowed, fullFall, tilt, eye, loop, rings}` config. Instances pause independently off screen; lay them out non-overlapping so scroll capture stays unambiguous.

Exporting also works from `file://`: the exporter fetches fresh copies of its own `app.js`/`style.css` when served over http/preview, and otherwise falls back to a built-in snapshot of the player core and styles embedded in `app.js`. The downloaded `rolodex.html` works standalone, including from `file://`.

## Save your work (make it permanent)

Nothing is stored between visits. To keep your sentences:

1. Click **Copy settings**. You get `var SETS=...;`, `var START_DEFAULTS=...;`, `var COLOURS=...;` and `var COLOUR_SCOPE=...;` (your predefined colour set and how it is assigned), plus `var ASSETS=...;` if you uploaded images, and `var TIME_SCALE=...;` for the universal timing sliders. Colours applied to individual words (`[color:#ff0000]` in a sentence) are kept inside the sentence text in `SETS`.
2. Open `app.js`. Near the top, replace the existing `var SETS=[ ... ];` block, the `var START_DEFAULTS={};` line and the `var ASSETS={};` line with the copied code.
3. Reload the page.

## How it works (short version)

- The rod and flaps are real **CSS 3D** elements under one perspective. Each flap swings on its own rotation axis.
- The **rings** and the **balls at the ends** are drawn on two flat `<canvas>` layers using the same 3D maths, so they follow the tilt exactly. The half of each ring behind the rod sits under the flaps, the half in front sits over them.
- The fall is a **Web Animations** keyframe animation with a bounce.
- Each sentence scales to fit the screen on its own, so one long sentence never shrinks the others. The rod, rings and end balls scale with the flaps and stay thinner than half the smallest flap height.
- Icons are small built-in SVG drawings. Images are ordinary `<img>` elements. Both are measured before drawing, so the flap-fitting logic treats them like text.
- Playback pauses automatically while the animation is off screen, and resumes when it returns (a manual pause is never overridden).

## Known limits

- No super/subscript or maths formatting.
- Images from a web address or a file path only show where the page is allowed to load them. In an embedded or sandboxed host, use uploaded images.
- Settings are not saved automatically (see above).
- No video or GIF export.

## Contributing

Ideas and fixes are welcome. Keep it dependency-free and buildless. See `AGENTS.md` for a technical map of the code, the rules that keep it working, and a checklist for adding a new setting.

