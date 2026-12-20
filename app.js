/* ================= STARTING FLAPS =================
   You can edit everything on the page itself: write a sentence in its box, click a flap to change it.
   (Use "Copy settings" at the bottom to get the result as code to paste back here.)
   text = the sentence. "quotes" group words into one flap, words without quotes get a flap each, /" is a quote mark inside a flap.
   Values written here count as set by hand; the Default settings panel only fills in the rest.
   hold = ms this sentence stays on view before the next one falls over it, gap = px between its flaps
   per flap: size (text px), font, weight, italic, underline, strike, color (text), card (flap colour),
   fw / fh (flap width and height in px, independent of the text size; the text only shrinks if it no longer fits inside the flap),
   start (ms before it falls, from when its sentence starts), fall (ms), jiggle (bounce ms, 0 = none)
   a flap's text can also hold [icon:name] and [img:name-or-address] tokens (see "Icons and images" in README.md)
   ================================================== */
/*__CORE_START__*/
var SH="Helvetica Neue, Arial, sans-serif", SG="Georgia, serif", SM="Courier New, monospace";
var SETS=[
 {
  "hold": 2600,
  "gap": 10,
  "para": 0,
  "text": "\"***REMOVED***\" \"?\" \"its a ***REMOVED***\"",
  "flaps": [
   {
    "text": "***REMOVED***",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "?",
    "size": 72,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": true,
    "underline": false,
    "strike": false,
    "color": "#1c1c20",
    "card": "#f5c84b",
    "fw": 104,
    "fh": 187,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "its a ***REMOVED***",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fh": 114,
    "start": 900,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 0,
  "text": "\"that helps you ***REMOVED***\"",
  "flaps": [
   {
    "text": "that helps you ***REMOVED***",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#F6F3EC",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 0,
  "text": "\"***REMOVED***\" \"***REMOVED***\"",
  "flaps": [
   {
    "text": "***REMOVED***",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#E39A2D",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "***REMOVED***",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 0,
  "text": "\"You can install it from\" \"***REMOVED***\"",
  "flaps": [
   {
    "text": "You can install it from",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#14746F",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "***REMOVED***",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 0,
  "text": "\"and use it with all the ***REMOVED***\"",
  "flaps": [
   {
    "text": "and use it with all the ***REMOVED***",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#F5C84B",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 1,
  "text": "\"What problem does it solve\" \"?\"",
  "flaps": [
   {
    "text": "What problem does it solve",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "?",
    "size": 72,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": true,
    "underline": false,
    "strike": false,
    "color": "#1c1c20",
    "card": "#f5c84b",
    "fw": 104,
    "fh": 187,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 1,
  "text": "\"Few long-format videos are entire gold\"",
  "flaps": [
   {
    "text": "Few long-format videos are entire gold",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#8A8578",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 1,
  "text": "\"Most of them\" \"might have a few good moments\"",
  "flaps": [
   {
    "text": "Most of them",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#F6F3EC",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "might have a few good moments",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1F5F6E",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 1,
  "text": "\"then are filled with:\"",
  "flaps": [
   {
    "text": "then are filled with:",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#3E4A4F",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 1,
  "text": "\"intros\" \"outros\" \"sponsors segments\" \"recaps\"",
  "flaps": [
   {
    "text": "intros",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#F5C84B",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "outros",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "sponsors segments",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#6B7C3F",
    "fh": 114,
    "start": 900,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "recaps",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#22303E",
    "fh": 114,
    "start": 1350,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 1,
  "text": "\"and of curse\" \"someones ***REMOVED***\"",
  "flaps": [
   {
    "text": "and of curse",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#C65D3B",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "someones ***REMOVED***",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#9A6B8A",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 1,
  "text": "\"with ***REMOVED***\" \"say ***REMOVED*** to all of those\"",
  "flaps": [
   {
    "text": "with ***REMOVED***",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": true,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#14746F",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "say ***REMOVED*** to all of those",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#D9453B",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 2,
  "text": "\"What do i get\" \"?\"",
  "flaps": [
   {
    "text": "What do i get",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "?",
    "size": 72,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": true,
    "underline": false,
    "strike": false,
    "color": "#1c1c20",
    "card": "#f5c84b",
    "fw": 104,
    "fh": 187,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 2,
  "text": "\"You get...\" \"The tightly scripted\"",
  "flaps": [
   {
    "text": "You get...",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#E39A2D",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "The tightly scripted",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#9A6B8A",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 2,
  "text": "\"neat concise video\" \"that it could have been\"",
  "flaps": [
   {
    "text": "neat concise video",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#6B7C3F",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "that it could have been",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#22303E",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 2,
  "text": "\"No Fluff\" \"No Fillers\" \"No cute comments\"",
  "flaps": [
   {
    "text": "No Fluff",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#5E3A5E",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "No Fillers",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1F5F6E",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "No cute comments",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#D9A404",
    "fh": 114,
    "start": 900,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 2,
  "text": "\"Straight to the good points\"",
  "flaps": [
   {
    "text": "Straight to the good points",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#F6F3EC",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 2,
  "text": "\"You get the essence\" \"AND\" \"the points of the video\"",
  "flaps": [
   {
    "text": "You get the essence",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#14746F",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "AND",
    "size": 44,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fw": 180,
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "the points of the video",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#3E4A4F",
    "fh": 114,
    "start": 900,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 2,
  "text": "\"OR\" \"if you are tight for time\"",
  "flaps": [
   {
    "text": "OR",
    "size": 44,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fw": 180,
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "if you are tight for time",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#6B7C3F",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 2,
  "text": "\"you can get the most important points\"",
  "flaps": [
   {
    "text": "you can get the most important points",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#6B4A3A",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 2,
  "text": "\"that fit in your time window\"",
  "flaps": [
   {
    "text": "that fit in your time window",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#C65D3B",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 3,
  "text": "\"Do I need it\" \"?\" \"I can skip on my own\"",
  "flaps": [
   {
    "text": "Do I need it",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "?",
    "size": 72,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": true,
    "underline": false,
    "strike": false,
    "color": "#1c1c20",
    "card": "#f5c84b",
    "fw": 104,
    "fh": 187,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "I can skip on my own",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1F5F6E",
    "fh": 114,
    "start": 900,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 3,
  "text": "\"You could\" \"you might even get lucky\" \"like that\"",
  "flaps": [
   {
    "text": "You could",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#22303E",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "you might even get lucky",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#F2D492",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "like that",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#7A2E3F",
    "fh": 114,
    "start": 900,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 3,
  "text": "\"but generally speaking\" \"you'd be going in blind\"",
  "flaps": [
   {
    "text": "but generally speaking",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#D9453B",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "you'd be going in blind",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#5E3A5E",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 3,
  "text": "\"/\"metaphorically speaking/\"\"",
  "flaps": [
   {
    "text": "\"metaphorically speaking\"",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#3E4A4F",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 3,
  "text": "\"However\" \"what ***REMOVED*** shows you\"",
  "flaps": [
   {
    "text": "However",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#F6F3EC",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "what ***REMOVED*** shows you",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": true,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#14746F",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 3,
  "text": "\"has already been examined\" \"and\" \"decided\"",
  "flaps": [
   {
    "text": "has already been examined",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#3E4A4F",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "and",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "decided",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#5E3A5E",
    "fh": 114,
    "start": 900,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 3,
  "text": "\"that it's probably\" \"worth your while\"",
  "flaps": [
   {
    "text": "that it's probably",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#14746F",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "worth your while",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#D9A404",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 4,
  "text": "\"Why not use some other AI ***REMOVED***\" \"?\"",
  "flaps": [
   {
    "text": "Why not use some other AI ***REMOVED***",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "?",
    "size": 72,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": true,
    "underline": false,
    "strike": false,
    "color": "#1c1c20",
    "card": "#f5c84b",
    "fw": 104,
    "fh": 187,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 4,
  "text": "\"Other ***REMOVED*** -> tell\" \"***REMOVED*** -> shows\"",
  "flaps": [
   {
    "text": "Other ***REMOVED*** -> tell",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "***REMOVED*** -> shows",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": true,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#14746F",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 4,
  "text": "\"Other ***REMOVED*** gives you text to read.\"",
  "flaps": [
   {
    "text": "Other ***REMOVED*** gives you text to read.",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#C65D3B",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 4,
  "text": "\"You are on ***REMOVED***\"",
  "flaps": [
   {
    "text": "You are on ***REMOVED***",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#6E8CA8",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 4,
  "text": "\"you are here to watch not read\"",
  "flaps": [
   {
    "text": "you are here to watch not read",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#D9453B",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 4,
  "text": "\"Probably\"",
  "flaps": [
   {
    "text": "Probably",
    "size": 40,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#F5C84B",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 5,
  "text": "\"How do i use it\" \"?\"",
  "flaps": [
   {
    "text": "How do i use it",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "?",
    "size": 72,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": true,
    "underline": false,
    "strike": false,
    "color": "#1c1c20",
    "card": "#f5c84b",
    "fw": 104,
    "fh": 187,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 5,
  "text": "\"open the video.\"",
  "flaps": [
   {
    "text": "open the video.",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#22303E",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 5,
  "text": "\"open the extension.\"",
  "flaps": [
   {
    "text": "open the extension.",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#E5D9C5",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 5,
  "text": "\"click process.\"",
  "flaps": [
   {
    "text": "click process.",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 5,
  "text": "\"Done!\"",
  "flaps": [
   {
    "text": "Done!",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#C96F4A",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 5,
  "text": "\"And\" \"In moments\" \"your cut is ready\"",
  "flaps": [
   {
    "text": "And",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#6B7C3F",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "In moments",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#F5C84B",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "your cut is ready",
    "size": 40,
    "font": "Helvetica Neue, Arial, sans-serif",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#D9453B",
    "fh": 114,
    "start": 900,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 6,
  "text": "\"How does it work\" \"?\"",
  "flaps": [
   {
    "text": "How does it work",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "?",
    "size": 72,
    "font": "Georgia, serif",
    "weight": 700,
    "italic": true,
    "underline": false,
    "strike": false,
    "color": "#1c1c20",
    "card": "#f5c84b",
    "fw": 104,
    "fh": 187,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 6,
  "text": "\"AI gets the transcript\"",
  "flaps": [
   {
    "text": "AI gets the transcript",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#7A2E3F",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 6,
  "text": "\"processes it\"",
  "flaps": [
   {
    "text": "processes it",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#22303E",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 6,
  "text": "\"and\" \"returns the timestamps\" \"that say\"",
  "flaps": [
   {
    "text": "and",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#6B7C3F",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "returns the timestamps",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#7A2E3F",
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "that say",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#C48B8B",
    "fh": 114,
    "start": 900,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 },
 {
  "hold": 2600,
  "gap": 10,
  "para": 6,
  "text": "\"what to keep\" \"AND\" \"what to skip\"",
  "flaps": [
   {
    "text": "what to keep",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#1C1C20",
    "card": "#D9A404",
    "fh": 114,
    "start": 0,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "AND",
    "size": 44,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#1C1C20",
    "fw": 180,
    "fh": 114,
    "start": 450,
    "fall": 1500,
    "jiggle": 700
   },
   {
    "text": "what to skip",
    "size": 40,
    "font": "Courier New, monospace",
    "weight": 700,
    "italic": false,
    "underline": false,
    "strike": false,
    "color": "#FFFFFF",
    "card": "#6E8CA8",
    "fh": 114,
    "start": 900,
    "fall": 1500,
    "jiggle": 700
   }
  ]
 }
];
var TILT=0;   // tilt of the board around the vertical axis. Negative: the right end comes toward you. Positive: the left end does.
var EYE=50;     // where you look from: 0 = left edge, 50 = straight in front of the middle, 100 = right edge
var HOLD=2600;  // default hold for new sentences
var GAP=10;     // default gap between flaps, px
var START_DEFAULTS={}; // the default settings ("Copy settings" gives you this line too)
var STAGGER=450;// ms between flaps when new flaps are created by writing more words
var ASSETS={};  // images you added in the editor, by name ("Copy settings" gives you this line too). Used in a flap as [img:name]
var COLOURS=[];  // your predefined flap colours, added by you in Default settings (empty by default; "Copy settings" gives you this line too)
var COLOUR_SCOPE="flap";  // how set colours are assigned by randomness/import: "flap" | "sentence" | "paragraph"
/* ======================================================== */

var speed=1, token=0, k=1, maxH=0, curIdx=0, openIdx=-1, selFlap=-1, typeTimer=0, paused=false, loopOn=false, lastAll=true, dimAmt=85, anims=[], rows=[], fallen=[], ringN=0, ringsOn=true, hang=0, boardW=0,setK=[],setH=[],boardH=0,axisScale=1,maxSH=0,scrollMode=false,scrollPos=0,scrollTarget=0,scrollStarts=[],scrollTotal=0,scrollRows={},scrollRaf=0,scrollLastT=0,scrollIdleT=0,scrollWinSig="",scrollScale=10,fullFall=true,offPaused=false,scrollAllowed=true,scrollFinishing=false,scrollFinishPos=0,scrollFinishIdx=0,pausedIntent=false,pausedEditIdx=-1;
var HANG=18;   // distance from the axis centre to the top edge of a flap when rings are on, px (the rod is 14px from its centre)
var RC=26;     // radius of the ring wire from the axis centre, px. The slot in the flap sits exactly there.
var RS=48, WIRE=5;   // line pieces per ring (drawn on canvas, not in the page), thickness of the wire in px
var CAM=900;    // distance from the eye to the board, px (the stage perspective)
var ringXs=[];  // x of every ring, from the left edge of the board
var stage=document.getElementById("stage"), board=document.getElementById("board"), rod=document.getElementById("rod"), editor=document.getElementById("editor");
var zoneEl=stage.parentElement;   // the sticky stage area: wheel/touch here scrubs in scroll mode
rod.insertAdjacentHTML("afterbegin",'<i class="rd t"></i><i class="rd b"></i>');
var cvBack=document.createElement("canvas"), cvFront=document.createElement("canvas");
cvBack.className=cvFront.className="ringcv";
stage.insertBefore(cvBack,board);stage.appendChild(cvFront);
var meter=document.createElement("span");
meter.style.cssText="position:absolute;visibility:hidden;white-space:nowrap";
board.appendChild(meter);
function div(c){var d=document.createElement("div");d.className=c;return d}
// a timer that stands still while paused
function sleep(ms){return new Promise(function(res){
 var left=ms,last=performance.now();
 function tick(now){
  if(!paused)left-=now-last;
  last=now;
  if(left<=0)res();else requestAnimationFrame(tick);
 }
 requestAnimationFrame(tick);
})}
var pauseBtn=document.getElementById("pause");
function setPaused(p){
 paused=p;
 anims.forEach(function(a){try{if(p)a.pause();else a.play()}catch(e){}});
 Array.prototype.forEach.call(document.querySelectorAll("[data-pause]"),function(b){b.textContent=p?"Resume":"Pause"});
}
function clone(o){return JSON.parse(JSON.stringify(o))}
var NORM_KEYS=["text","size","font","weight","italic","underline","strike","color","card","fw","fh","start","fall","jiggle"];
var FACTORY={text:"",size:44,font:SH,weight:700,italic:false,underline:false,strike:false,color:"#f6f3ec",card:"#1c1c20",fw:0,fh:0,start:0,fall:1500,jiggle:700,stagger:STAGGER,gap:GAP,hold:HOLD};
var DEFAULT=Object.assign({},FACTORY,START_DEFAULTS);   // the live default settings
delete DEFAULT.flapW;delete DEFAULT.flapH;   // older settings used % of the text size; flap size is now in px (0 = fit to the text when it is set)
// manual = which values were set by hand. Values written in the config count as hand-set. Random and Default clear the mark.
/* ---------- icons and images inside a flap ----------
   A flap's text can hold [icon:name] and [img:name] next to ordinary words, e.g. "[icon:star] Favourite". They are drawn at the size of the text.
   A flap that holds only icons / images fills the flap instead. Icons take the text colour. [img:name*2] makes one twice as big.
   An image is the name of an uploaded image (ASSETS), a web address, or a file path. Only these forms are accepted, never raw markup. */
var CIRC="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0";
var ICONS={   // "f" = solid shape, "s" = line drawing; every path is on a 24 x 24 grid
 star:["f","M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.7L12 17.5l-5.9 3.3 1.3-6.7-4.9-4.6 6.6-.8z"],
 heart:["f","M12 20.7C5.2 15.8 3 12.4 3 9.1 3 6.3 5.1 4.3 7.6 4.3c1.7 0 3.3.9 4.4 2.5 1.1-1.6 2.7-2.5 4.4-2.5 2.5 0 4.6 2 4.6 4.8 0 3.3-2.2 6.7-9 11.6z"],
 bolt:["f","M13.5 2L4.5 13.5h6.2L9.5 22l9-11.5h-6.2z"],
 moon:["f","M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"],
 play:["f","M7 4.5v15l13-7.5z"],
 pause:["f","M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z"],
 check:["s","M4.5 12.5l5 5 10-11"],
 cross:["s","M5.5 5.5l13 13M18.5 5.5l-13 13"],
 plus:["s","M12 4.5v15M4.5 12h15"],
 minus:["s","M4.5 12h15"],
 "arrow-right":["s","M4 12h15M13 6l6 6-6 6"],
 "arrow-left":["s","M20 12H5M11 6l-6 6 6 6"],
 "arrow-up":["s","M12 20V5M6 11l6-6 6 6"],
 "arrow-down":["s","M12 4v15M6 13l6 6 6-6"],
 help:["s",CIRC,"M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.1 1-1.1 1.8","M12 16.6h.01"],
 info:["s",CIRC,"M12 11v5.5","M12 7.8h.01"],
 warning:["s","M12 3.5l9.5 17h-19z","M12 10v5","M12 17.8h.01"],
 sun:["s","M16 12a4 4 0 1 0-8 0a4 4 0 1 0 8 0","M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"],
 globe:["s",CIRC,"M3 12h18","M12 3c2.8 2.6 4.2 5.6 4.2 9s-1.4 6.4-4.2 9c-2.8-2.6-4.2-5.6-4.2-9S9.2 5.6 12 3z"],
 smile:["s",CIRC,"M8.5 14.5c1 1.5 2.2 2.2 3.5 2.2s2.5-.7 3.5-2.2","M9 9.5h.01","M15 9.5h.01"],
 laugh:["s",CIRC,"M7.5 10.2c.8-1.1 1.7-1.1 2.5 0M14 10.2c.8-1.1 1.7-1.1 2.5 0","M8 13.5h8c0 2.8-1.8 4.5-4 4.5s-4-1.7-4-4.5z","M9.8 16.1c.6.8 1.4 1.2 2.2 1.2s1.6-.4 2.2-1.2"],
 sad:["s",CIRC,"M9 9.5h.01","M15 9.5h.01","M8.5 17c1-1.8 2.2-2.7 3.5-2.7s2.5.9 3.5 2.7","M17.6 9.2c.7 1 1.1 1.6 1.1 2.3a1.1 1.1 0 1 1-2.2 0c0-.7.4-1.3 1.1-2.3z"],
 clock:["s",CIRC,"M12 7v5l3.5 2"],
 home:["s","M3.5 11L12 3.5l8.5 7.5","M5.5 9.5v11h4.5v-6h4v6h4.5v-11"],
 mail:["s","M3 6h18v12H3z","M3.5 7l8.5 6.5L20.5 7"],
 search:["s","M16.5 10.5a6 6 0 1 0-12 0a6 6 0 1 0 12 0","M15 15l5.5 5.5"],
 lock:["s","M5.5 11h13v9.5h-13z","M8.5 11V8a3.5 3.5 0 0 1 7 0v3"],
 user:["s","M15.5 8a3.5 3.5 0 1 0-7 0a3.5 3.5 0 1 0 7 0","M4.5 20.5c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5"],
 bell:["s","M6 17v-6a6 6 0 0 1 12 0v6l1.5 2h-15z","M10 21.5h4"],
 camera:["s","M3 8h4l1.5-2.5h7L17 8h4v12H3z","M16 14a4 4 0 1 0-8 0a4 4 0 1 0 8 0"],
 bookmark:["s","M6 3.5h12v17.5l-6-4.5-6 4.5z"],
 flag:["s","M5.5 21V4","M5.5 4.5h12l-2.5 4 2.5 4h-12"],
 eye:["s","M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z","M15 12a3 3 0 1 0-6 0a3 3 0 1 0 6 0"],
 pin:["s","M12 21.5s-6.5-6-6.5-11.5a6.5 6.5 0 0 1 13 0c0 5.5-6.5 11.5-6.5 11.5z","M14.5 10a2.5 2.5 0 1 0-5 0a2.5 2.5 0 1 0 5 0"],
 chat:["s","M4 5h16v11h-9.5L6 20v-4H4z"],
 code:["s","M8 7l-5 5 5 5","M16 7l5 5-5 5"],
 window:["s","M3 5h18v14H3z","M3 9.5h18"],
 image:["s","M3 5h18v14H3z","M3 16.5l5-5 4 4 3-3 6 5","M9.5 9.2a1.2 1.2 0 1 0-2.4 0a1.2 1.2 0 1 0 2.4 0"]
};
var SVGNS="http://www.w3.org/2000/svg",INLINE_EM=1.2,MAX_SIDE=640;
var MEDIA_TEST=/\[(icon|img|image):/i,STYLE_TEST=/\[(?:\/?(?:b|i|u|s|color|size|font)(?::[^\]]+)?)\]/i,IMGINFO={},mediaVer=0,mediaTimer=0;
function iconDef(name){var k=String(name).trim().toLowerCase().replace(/\s+/g,"-");return Object.prototype.hasOwnProperty.call(ICONS,k)?ICONS[k]:null}
// a web address (https), an embedded image, or a plain file path. Anything else (javascript:, blob:, markup...) is refused.
function safeSrc(s){
 s=String(s).trim();
 if(/^data:image\/(png|jpe?g|gif|webp|avif|bmp|svg\+xml)[;,]/i.test(s))return s;
 if(/^https?:\/\//i.test(s))return s;
 if(/^[a-z][a-z0-9+.-]*:/i.test(s)||/^\/\//.test(s)||/[<>"'`\\\s]/.test(s))return "";
 return s;
}
function mediaRef(name){
 if(Object.prototype.hasOwnProperty.call(ASSETS,name))return {key:"a:"+name,src:ASSETS[name]};
 var s=safeSrc(name);return s?{key:"u:"+s,src:s}:null;
}
// aspect of an SVG from its viewBox: browsers report wildly different natural sizes for a viewBox-only SVG
// (300x70, 300x150, 0x0...), so the viewBox ratio is the only reliable one. Data URLs only; 0 = unknown.
function svgAspect(src){
 var s=String(src||""),m;
 if(!/^data:image\/svg\+xml/i.test(s))return 0;
 if(/;base64,/.test(s)){try{s=atob(s.slice(s.indexOf(",")+1))}catch(e){return 0}}
 else{try{s=decodeURIComponent(s.slice(s.indexOf(",")+1))}catch(e){return 0}}
 m=s.match(/<svg[^>]*\bviewBox\s*=\s*["']?\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)/i);
 if(!m)return 0;
 var w=parseFloat(m[3]),h=parseFloat(m[4]);
 return w>0&&h>0?w/h:0;
}
function imgInfo(ref){
 var i=IMGINFO[ref.key];if(i)return i;
 i=IMGINFO[ref.key]={w:1,h:1,ok:false,done:false};
 var im=new Image();
 im.onload=function(){i.w=im.naturalWidth||1;i.h=im.naturalHeight||1;var a=svgAspect(ref.src);if(a){if(im.naturalWidth)i.h=Math.max(1,Math.round(im.naturalWidth/a));else{i.w=Math.round(a*100);i.h=100}}i.ok=true;i.done=true;mediaReady()};
 im.onerror=function(){i.done=true;mediaReady()};
 im.src=ref.src;return i;
}
// an image finished loading: flaps whose size is "fit to the content" are fitted again, and the board is redrawn
function mediaReady(){
 clearTimeout(mediaTimer);
 mediaTimer=setTimeout(function(){
  mediaVer++;
  SETS.forEach(function(s){s.flaps.forEach(function(f){
   if(!MEDIA_TEST.test(f.text))return;
   if(!f.manual.fw&&DEFAULT.fw<=0)f.fw=defVal(f,"fw");
   if(!f.manual.fh&&DEFAULT.fh<=0)f.fh=defVal(f,"fh");
  })});
  Array.prototype.forEach.call(document.querySelectorAll(".chip"),function(c){if(c.__f)fillChip(c,c.__f)});
  refreshRows();
 },40);
}
// "a [icon:star] b [img:logo*2]" -> [{t:"text"},{t:"icon",name,mult},...]
function mediaParts(text){
 var out=[],last=0,m,mm,name,mult,stack=[],re=/\/[\[\]]|\[(icon|img|image):([^\]]+)\]|\[\/(b|i|u|s|color|size|font)\]|\[(b|i|u|s|color|size|font)(?::([^\]]+))?\]/gi;
 function eff(){var s={},u=false,st=false;stack.forEach(function(e){Object.keys(e.o).forEach(function(k){if(k!=="_u"&&k!=="_s")s[k]=e.o[k]});if(e.o._u)u=true;if(e.o._s)st=true});if(u||st)s.textDecoration=((u?"underline ":"")+(st?"line-through":"")).trim();return s}
 function pushText(str){if(str)out.push({t:"text",s:str,style:eff()})}
 while((m=re.exec(text))){
  if(m[0].charAt(0)==="/"){pushText(text.slice(last,m.index));pushText(m[0].charAt(1));last=m.index+2;continue}   // /[ and /] are literal brackets
  pushText(text.slice(last,m.index));
  if(m[1]){
   name=m[2].trim();mult=1;mm=name.match(/^(.*?)\s*\*\s*(\d+(?:\.\d+)?)$/);
   if(mm){name=mm[1];mult=Math.max(.2,Math.min(10,parseFloat(mm[2])))}
   out.push({t:m[1].toLowerCase()==="icon"?"icon":"img",name:name,mult:mult,style:eff()});
  }else if(m[3]){
   var tag=m[3].toLowerCase(),i;
   for(i=stack.length-1;i>=0;i--)if(stack[i].tag===tag){stack.length=i;break}
  }else{
   var tag2=m[4].toLowerCase(),val=(m[5]||"").trim(),o={},sv;
   if(tag2==="b")o.fontWeight="900";
   else if(tag2==="i")o.fontStyle="italic";
   else if(tag2==="u")o._u=true;
   else if(tag2==="s")o._s=true;
   else if(tag2==="color"&&val&&!/["';{}<>]|url\s*\(|expression/i.test(val))o.color=val;
   else if(tag2==="size"&&(sv=val.match(/^(\d+(?:\.\d+)?)%?$/)))o.fontSize=Math.max(50,Math.min(300,parseFloat(sv[1])))+"%";
   else if(tag2==="font"&&/^[a-zA-Z0-9 ,.'-]+$/.test(val))o.fontFamily=val;
   stack.push({tag:tag2,o:o});
  }
  last=m.index+m[0].length;
 }
 pushText(text.slice(last));
 return out;
}
function isMediaOnly(ps){var any=false,i;for(i=0;i<ps.length;i++){if(ps[i].t==="text"){if(ps[i].s.trim())return false}else any=true}return any}
function iconSvg(def,em){
 var svg=document.createElementNS(SVGNS,"svg"),fill=def[0]==="f",i,pa;
 svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");svg.setAttribute("class","mx ic");
 svg.style.width=svg.style.height=em+"em";
 svg.setAttribute("fill",fill?"currentColor":"none");svg.setAttribute("stroke","currentColor");
 svg.setAttribute("stroke-width",fill?"1.2":"2");svg.setAttribute("stroke-linecap","round");svg.setAttribute("stroke-linejoin","round");
 for(i=1;i<def.length;i++){pa=document.createElementNS(SVGNS,"path");pa.setAttribute("d",def[i]);svg.appendChild(pa)}
 return svg;
}
// one icon or image. When only measuring, an empty box of the same size stands in for it.
function mediaEl(p,measure){
 var h=INLINE_EM*p.mult,w=h,def=null,ref=null,info=null,e,broken=false;
 if(p.t==="icon"){def=iconDef(p.name);if(!def)broken=true}
 else{ref=mediaRef(p.name);if(!ref)broken=true;else{info=imgInfo(ref);if(info.ok)w=h*info.w/info.h;else if(info.done)broken=true}}
 if(measure||(!broken&&p.t==="img"&&!info.done)){e=document.createElement("span");e.className="mx";e.style.width=w+"em";e.style.height=h+"em";return e}
 if(broken){e=iconSvg(ICONS.image,h);e.style.opacity=".45";return e}
 if(p.t==="icon")return iconSvg(def,h);
 e=document.createElement("img");e.className="mx";e.src=ref.src;e.alt=p.name;e.draggable=false;
 e.style.width=w+"em";e.style.height=h+"em";return e;
}
// put a flap's text (with its icons and images) into an element
function fillContent(el,text,measure){
 text=text||" ";
 if(!MEDIA_TEST.test(text)&&!STYLE_TEST.test(text)){el.textContent=text.replace(/\/([\[\]])/g,"$1");el.classList.remove("mo");el.__ck="";return}
 var key=(measure?"m":"r")+"\u0001"+mediaVer+"\u0001"+text,ps,mo;
 if(el.__ck===key)return;
 el.__ck=key;el.textContent="";
 ps=mediaParts(text);mo=isMediaOnly(ps);el.classList.toggle("mo",mo);
 ps.forEach(function(p){
  var node;
  if(p.t==="text"){if(mo&&!p.s.trim())return;node=document.createTextNode(p.s)}
  else node=mediaEl(p,measure);
  var st=p.style;
  if(st&&Object.keys(st).length){
   var sp=document.createElement("span");
   Object.keys(st).forEach(function(k){sp.style[k]=st[k];if(sp.style[k]==="")sp.style.removeProperty(k)});
   sp.appendChild(node);el.appendChild(sp);
  }else el.appendChild(node);
 });
}
// names of the images that the sentences actually use (only those are saved by "Copy settings")
function usedAssets(){
 var out={};
 SETS.forEach(function(s){s.flaps.forEach(function(f){mediaParts(f.text).forEach(function(p){if(p.t==="img"&&Object.prototype.hasOwnProperty.call(ASSETS,p.name))out[p.name]=ASSETS[p.name]})})});
 return out;
}
function uniqueAssetName(file){
 var base=String(file||"image").replace(/\.[^.]*$/,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40)||"image",n=base,i=2;
 while(Object.prototype.hasOwnProperty.call(ASSETS,n))n=base+"-"+(i++);
 return n;
}
var lastCsp="";
document.addEventListener("securitypolicyviolation",function(e){lastCsp=e.blockedURI||e.violatedDirective||"blocked"});
// load an address once to see whether it really shows: cb(true) or cb(false, reason in plain words)
function testImage(src,cb){
 var im=new Image();lastCsp="";
 im.onload=function(){cb(true)};
 im.onerror=function(){setTimeout(function(){
  cb(false,lastCsp
   ?"This page is not allowed to show pictures from other websites, so web addresses cannot work here. Upload the picture from your computer instead. (In the downloadable project folder, web addresses work.)"
   :"That image could not be loaded. Check the address, or the website may not let other pages use its pictures. You can save the picture and upload it instead.");
 },60)};
 im.src=src;
}
// an image picked in the editor: made smaller if it is big, then kept inside the settings as text
function addImageFile(file,done){
 if(!/^image\//.test(file.type)){done(null,"That file is not an image.");return}
 var rd=new FileReader();
 rd.onerror=function(){done(null,"The file could not be read.")};
 rd.onload=function(){
  var url=String(rd.result),im=new Image(),name;
  im.onerror=function(){done(null,"That image could not be opened.")};
  im.onload=function(){
   var cv,c,s,w,h,jpg=/jpe?g/.test(file.type),out;
   if(/svg/.test(file.type)){
    if(url.length>400000){done(null,"That SVG is too large (limit about 400 KB).");return}
    out=url;w=im.naturalWidth||100;h=im.naturalHeight||100;var sAsp=svgAspect(url);if(sAsp){w=Math.round(sAsp*100);h=100}   // viewBox ratio, not the browser's natural size (see svgAspect)
   }else{
    s=Math.min(1,MAX_SIDE/Math.max(im.naturalWidth,im.naturalHeight,1));
    w=Math.max(1,Math.round(im.naturalWidth*s));h=Math.max(1,Math.round(im.naturalHeight*s));
    cv=document.createElement("canvas");cv.width=w;cv.height=h;c=cv.getContext("2d");
    if(jpg){c.fillStyle="#ffffff";c.fillRect(0,0,w,h)}
    c.drawImage(im,0,0,w,h);
    out=jpg?cv.toDataURL("image/jpeg",.86):cv.toDataURL("image/webp",.86);
    if(!jpg&&out.indexOf("data:image/webp")!==0)out=cv.toDataURL("image/png");
   }
   name=uniqueAssetName(file.name);ASSETS[name]=out;
   IMGINFO["a:"+name]={w:w,h:h,ok:true,done:true};
   done(name);
  };
  im.src=url;
 };
 rd.readAsDataURL(file);
}

function norm(f){
 // older settings: flap size was a % of the size fitted to the text. Turn it into px once.
 if(f.flapW!==undefined||f.flapH!==undefined){
  var ft=fitBox(f);
  if(f.fw===undefined&&f.flapW!==undefined)f.fw=Math.round(ft.w*f.flapW/100);
  if(f.fh===undefined&&f.flapH!==undefined)f.fh=Math.round(ft.h*f.flapH/100);
  if(f.manual){if(f.manual.flapW)f.manual.fw=true;if(f.manual.flapH)f.manual.fh=true}
  delete f.flapW;delete f.flapH;
  if(f.manual){delete f.manual.flapW;delete f.manual.flapH}
 }
 if(!f.manual){f.manual={};NORM_KEYS.forEach(function(k){if(k!=="text"&&f[k]!==undefined)f.manual[k]=true})}
 NORM_KEYS.forEach(function(k){if(f[k]===undefined)f[k]=defVal(f,k,0)});
}
// the flap size that fits the text at its current text size and font: width = text + padding, height = 2.6 x text size
function fitBox(f){return {w:Math.round(cardWidth(f,1)),h:Math.round(f.size*2.6)}}
// the default value of one setting for one flap. Flap width / height: the default if one is set, otherwise fitted to the text.
function defVal(f,k,j){
 if(k==="start")return j*DEFAULT.stagger;
 if(k==="fw"||k==="fh")return DEFAULT[k]>0?DEFAULT[k]:fitBox(f)[k==="fw"?"w":"h"];
 return DEFAULT[k];
}
function newFlap(text){var f={manual:{}};NORM_KEYS.forEach(function(k){if(k!=="fw"&&k!=="fh")f[k]=DEFAULT[k]});f.text=text;f.fw=defVal(f,"fw");f.fh=defVal(f,"fh");return f}
// "a b" c d  ->  ["a b","c","d"]   (quotes group words, /" is a literal quote)
function parseSentence(str){
 var out=[],cur="",inQ=false,p,ch;
 function push(){cur=cur.trim();if(cur)out.push(cur);cur=""}
 for(p=0;p<str.length;p++){
  ch=str[p];
  if(ch==="/"&&str[p+1]==='"'){cur+='"';p++;continue}
  if(ch==='"'){push();inQ=!inQ;continue}
  if(!inQ&&/\s/.test(ch)){push();continue}
  cur+=ch;
 }
 push();return out;
}
// plain text lines: a comma ends a flap, a double comma is a literal comma. Everything else is kept as written.
function plainSplit(str){
 var out=[],cur="",p,ch;
 function push(){cur=cur.replace(/\s+/g," ").trim();if(cur)out.push(cur);cur=""}
 for(p=0;p<str.length;p++){
  ch=str[p];
  if(ch===","&&str[p+1]===","){cur+=",";p++;continue}
  if(ch===","){push();continue}
  cur+=ch;
 }
 push();return out;
}
function serialize(flaps){return flaps.map(function(f){return '"'+f.text.replace(/"/g,'/"')+'"'}).join(" ")}
// new list of flaps for the written parts; flaps that are still there keep their style
function reconcile(old,parts){
 var n=old.length,m=parts.length,L=[],i,j;
 for(i=0;i<=n;i++){L.push([]);for(j=0;j<=m;j++)L[i].push(0)}
 for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)L[i][j]=old[i].text===parts[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 var out=[],go=[],gn=[];
 function flush(){
  if(go.length===1&&gn.length>1){   // one flap cut into pieces: share its width in proportion to each piece's text
   var o=go[0],used=0,tot=0,totalW=o.fw,fits=gn.map(function(t){var tf=clone(o);tf.text=t;return cardWidth(tf,1)});
   fits.forEach(function(w){tot+=w});
   gn.forEach(function(t,x){
    var wf=x<gn.length-1?Math.max(20,Math.round(totalW*fits[x]/tot)):Math.max(20,totalW-used);used+=wf;
    var c=x?clone(o):o;c.text=t;c.fw=wf;
    if(x){c.start=out[out.length-1].start+DEFAULT.stagger;delete c.manual.start;if(!o.manual.fw)delete c.manual.fw}
    out.push(c);
   });
  }else if(go.length>1&&gn.length===1){   // pieces joined into one flap: the widths add up, first piece keeps its style
   var m=go[0],sum=0;go.forEach(function(g){sum+=g.fw});
   m.text=gn[0];m.fw=sum;if(!go.every(function(g){return g.manual&&g.manual.fw}))delete m.manual.fw;
   out.push(m);
  }else{
   gn.forEach(function(t,x){
    if(go[x]){var p=go[x];p.text=t;if(!p.manual.fw)p.fw=defVal(p,"fw");out.push(p)}
    else{var tp=out.length?out[out.length-1]:old[0],c=tp?clone(tp):newFlap(t);c.text=t;if(tp){c.start=tp.start+DEFAULT.stagger;delete c.manual.start;delete c.manual.fw;delete c.manual.fh;c.fw=defVal(c,"fw");c.fh=defVal(c,"fh")}out.push(c)}
   });
  }
  go=[];gn=[];
 }
 i=0;j=0;
 while(i<n&&j<m){
  if(old[i].text===parts[j]&&L[i][j]===L[i+1][j+1]+1){flush();out.push(old[i]);i++;j++}
  else if(L[i+1][j]>=L[i][j+1])go.push(old[i++]);
  else gn.push(parts[j++]);
 }
 while(i<n)go.push(old[i++]);while(j<m)gn.push(parts[j++]);
 flush();return out;
}
function prepSet(set){
 set.flaps.forEach(norm);
 if(!set.manual){set.manual={};["gap","hold"].forEach(function(k){if(set[k]!==undefined)set.manual[k]=true})}
 if(set.gap===undefined)set.gap=DEFAULT.gap;if(set.hold===undefined)set.hold=DEFAULT.hold;
 if(typeof set.text!=="string")set.text=serialize(set.flaps);
 else{var pr=parseSentence(set.text);if(pr.length)set.flaps=reconcile(set.flaps,pr)}
}
SETS.forEach(prepSet);
function styleText(el,f,px){
 el.style.fontFamily=f.font;el.style.fontWeight=f.weight;el.style.fontStyle=f.italic?"italic":"normal";
 el.style.textDecoration=(f.underline?"underline ":"")+(f.strike?"line-through":"");
 el.style.fontSize=px+"px";el.style.color=f.color;
}
function cardWidth(f,scale){
 styleText(meter,f,f.size*scale);fillContent(meter,f.text,true);
 return Math.ceil(meter.offsetWidth)+f.size*scale*.9;
}
// size of the flap itself: its own width and height, not tied to the text size
function dims(f,scale){return {w:f.fw*scale,h:f.fh*scale}}
// the text size to draw: the chosen size, made smaller only when the text would not fit inside the flap
function fitPx(f,d,scale){
 var px=f.size*scale,pad=Math.min(.9*d.h/2.6,d.w*.3);   // side padding follows the flap, not the text size, so a bigger text size never makes the text smaller
 fillContent(meter,f.text,true);
 if(meter.classList.contains("mo")){   // only icons / images: they fill the flap (a margin of 2% all round) instead of following the text size
  styleText(meter,f,100);
  if(meter.offsetWidth>0&&meter.offsetHeight>0)return Math.max(4,100*Math.min(d.w*.96/meter.offsetWidth,d.h*.96/meter.offsetHeight));
  return px;
 }
 styleText(meter,f,px);
 var tw=meter.offsetWidth,th=meter.offsetHeight,sc=1;
 if(tw>0)sc=Math.min(sc,(d.w-pad)/tw);
 if(th>0)sc=Math.min(sc,d.h*.8/th);
 return px*Math.max(.05,sc);
}
/* ---------- board ---------- */
function applySizes(){
 rows.forEach(function(r){
  r.el.style.paddingTop=((maxSH||maxH*k)+hang)+"px";   // every row hangs from the same rod line, whatever its own scale
  r.slots.forEach(function(s){
   var d=dims(s.f,setK[r.i]||1);
   styleText(s.txt,s.f,fitPx(s.f,d,setK[r.i]||1));
   s.el.style.height=d.h+"px";
   s.el.style.width=d.w+"px";
   s.el.style.margin="0 "+(r.set.gap/2*(setK[r.i]||1))+"px";
  });
 });
 if(ringsOn)rows.forEach(placeHoles);
}
// the slot each ring passes through, on both faces of a flap, at the height of the ring wire
function placeHoles(r){
 r.slots.forEach(function(s){
  Array.prototype.forEach.call(s.el.querySelectorAll(".hole"),function(h){h.remove()});
  var l=s.el.offsetLeft,w=s.el.offsetWidth;
  ringXs.forEach(function(x){
   var rel=x-l;
   if(rel<10||rel>w-10)return;
   [["front",s.front],["back",s.back]].forEach(function(pair){
    var h=document.createElement("i");h.className="hole "+pair[0];h.style.left=rel+"px";h.style.width=Math.max(4,13*axisScale)+"px";h.style.height=Math.max(3,8*axisScale)+"px";h.style.marginLeft=(-Math.max(4,13*axisScale)/2)+"px";var ht=Math.max(1,(RC-HANG)*axisScale-4);if(pair[0]==="front")h.style.top=ht+"px";else h.style.bottom=ht+"px";
    pair[1].insertBefore(h,pair[1].firstChild);
   });
  });
 });
}
function layout(){
 board.appendChild(rod);
 board.style.transform="rotateY("+TILT+"deg)";
 stage.style.perspectiveOrigin=EYE+"% 10%";
 var widest=0;maxH=0;setK=[];setH=[];
 SETS.forEach(function(set,i){
  var t=0,mh=0;set.flaps.forEach(function(f){var d=dims(f,1);t+=d.w+set.gap;mh=Math.max(mh,d.h)});
  setH[i]=mh;maxH=Math.max(maxH,mh);widest=Math.max(widest,Math.min(t,window.innerWidth-48-(paraDotsOn?128:0)));
  setK[i]=Math.min(1,(window.innerWidth-48-(paraDotsOn?128:0))/Math.max(1,t));
 });
 k=1;
 // the angle swings one end toward you and makes it bigger: shrink every sentence by the same extra factor until both ends of the axis stay on screen
 var avail=(document.documentElement.clientWidth-16)/2;
 while(k>.12&&extent(Math.ceil(widest*k)+36)>avail)k*=.97;
 SETS.forEach(function(set,i){setK[i]*=k});
 maxSH=0;var minSH=1e9;SETS.forEach(function(set,i){var sh=setH[i]*setK[i];maxSH=Math.max(maxSH,sh);minSH=Math.min(minSH,sh)});
 boardW=Math.ceil(widest*k);
 axisScale=Math.max(.15,Math.min(k,.5*minSH/(ringsOn?28:16)));
 hang=ringsOn?HANG*axisScale:0;
 board.style.setProperty("--hang",hang+"px");
 board.style.setProperty("--rest",ringsOn?"186deg":"180deg");   // with rings the flaps lean back a little while they wait
 board.classList.toggle("rings",ringsOn);
 board.style.width=boardW+"px";
 boardH=2*maxSH+hang;board.style.height=boardH+"px";
 rod.classList.toggle("classic",!ringsOn);
 rod.style.height=((ringsOn?28:16)*axisScale)+"px";
 rod.style.setProperty("--rr",((ringsOn?14:8)*axisScale)+"px");
 rod.style.left=(-((ringsOn?18:12)*axisScale))+"px";
 rod.style.right=(-((ringsOn?18:12)*axisScale))+"px";
 rod.style.top=(maxSH-(ringsOn?14:8)*axisScale)+"px";
 // follow the angle: the shadow of the rod slides with the light
 rod.style.setProperty("--shx",(-TILT*.1).toFixed(1)+"px");
 // the end that comes toward you gets taller too: leave room for it above and below
 var Tr=TILT*Math.PI/180,zn=Math.abs((boardW/2+18)*Math.sin(Tr)),mag=CAM/Math.max(200,CAM-zn);
 stage.style.margin=Math.round(Math.max(0,(mag-1)*boardH/2))+"px 0";
 buildRings();
 applySizes();
}
// how far from the middle of the page the axis (with its end balls) reaches once it is turned and seen in perspective
function extent(W){
 var T=TILT*Math.PI/180,ex=(EYE/100-.5)*W,m=0;
 [-1,1].forEach(function(sd){var x=sd*(W/2+22),xw=x*Math.cos(T),zw=-x*Math.sin(T),d=Math.max(200,CAM-zw);m=Math.max(m,Math.abs(ex+(xw-ex)*CAM/d))});
 return m;
}
// rings: about one every 75px along the whole axis, the first and last close to the ends
function buildRings(){
 var n=ringsOn?Math.max(6,Math.min(18,Math.round(boardW/75)+1)):0,ex=(ringsOn?18:12)*axisScale,rodW=boardW+2*ex;
 ringN=n;ringXs=[];
  for(var j=0;j<n;j++)ringXs.push(-ex+(8+84*j/(n-1))/100*rodW);
 drawRings();
}
function sizeCanvas(c,x0,y0,w,h){
 var d=window.devicePixelRatio||1,x;
 c.style.left=x0+"px";c.style.top=y0+"px";c.style.width=w+"px";c.style.height=h+"px";
 c.width=Math.max(1,Math.round(w*d));c.height=Math.max(1,Math.round(h*d));
 x=c.getContext("2d");x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);x.lineCap="round";return x;
}
function mixHex(a,b,t){
 var r=[1,3,5].map(function(o){var x=parseInt(a.substr(o,2),16),y=parseInt(b.substr(o,2),16);return Math.round(x+(y-x)*t)});
 return "rgb("+r[0]+","+r[1]+","+r[2]+")";
}
// Everything on the axis is placed in the board's own 3D frame, turned by the tilt and seen through the same perspective as the board,
// then drawn on two flat canvases. Every ring is a circle of radius RC around the axis, standing across it: the half behind the axis
// goes under the board, the half in front over it. Each end ball is a real sphere whose centre lies on the axis line just past the rod end:
// it moves, grows and shrinks with the tilt like the rod does, and the rod runs into it.
function drawRings(){
 var H=boardH||2*maxH*k+hang,T=TILT*Math.PI/180,cT=Math.cos(T),sT=Math.sin(T),ox=EYE/100*boardW,oy=.1*H,q,m,bb={x0:0,y0:0,x1:boardW,y1:H};
 function proj(x,y,z){
  var xr=x*cT+z*sT,zr=-x*sT+z*cT,s=CAM/Math.max(200,CAM-zr);
  return {x:ox+(boardW/2+xr-ox)*s,y:oy+(H/2+y-oy)*s,s:s};
 }
 function grow(x,y,r){bb.x0=Math.min(bb.x0,x-r);bb.x1=Math.max(bb.x1,x+r);bb.y0=Math.min(bb.y0,y-r);bb.y1=Math.max(bb.y1,y+r)}
 var ay=-hang/2;   // the axis, relative to the middle of the board
 // the loops of wire
 var loops=[];
 if(ringsOn&&ringN)for(q=0;q<ringN;q++){
  var bx=ringXs[q]-boardW/2,pts=[];
  for(m=0;m<=RS;m++){
   var am=m/RS*2*Math.PI,pp=proj(bx,ay-RC*axisScale*Math.cos(am),RC*axisScale*Math.sin(am));
   pts.push(pp);grow(pp.x,pp.y,WIRE*axisScale*pp.s);
  }
  loops.push(pts);
 }
 // the balls: one on each end of the axis. The rod runs into the sphere, so the sphere is cut where the rod's own surface meets it.
 var rodR=(ringsOn?14:8)*axisScale,ballR=(ringsOn?20:11)*axisScale,endX=(ringsOn?18:12)*axisScale,cd=Math.sqrt(ballR*ballR-rodR*rodR),balls=[];
 [-1,1].forEach(function(sd){
  var xc=(sd<0?-endX:boardW+endX)-boardW/2,c=proj(xc,ay,0),ct=proj(xc-sd*cd,ay,0),r=ballR*c.s;
  var dx=ct.x-c.x,dy=ct.y-c.y,dl=Math.sqrt(dx*dx+dy*dy)||1;
  balls.push({c:c,r:r,ix:dx/dl,iy:dy/dl,ct:ct});grow(c.x,c.y,r+6);
 });
 var x0=Math.floor(bb.x0)-6,y0=Math.floor(bb.y0)-6,cw=Math.ceil(bb.x1-bb.x0)+12,ch=Math.ceil(bb.y1-bb.y0)+12;
 var cb=sizeCanvas(cvBack,x0,y0,cw,ch),cf=sizeCanvas(cvFront,x0,y0,cw,ch);
 loops.forEach(function(pts){
  [[2,"#2c2f35",1],[1,"#aab0b8",.72],[0,"#ffffff",.26]].forEach(function(pass){
   for(m=0;m<RS;m++){
    var sa=Math.sin((m+.5)/RS*2*Math.PI),d=Math.max(0,Math.min(1,.5-.5*sa))*.5;
    var ctx=sa>0?cf:cb,a=pts[m],b=pts[m+1];
    ctx.strokeStyle=mixHex(pass[1],"#080a0e",d);
    ctx.globalAlpha=pass[0]===0?.85:1;
    ctx.lineWidth=WIRE*axisScale*(a.s+b.s)/2*pass[2];
    ctx.beginPath();ctx.moveTo(a.x-x0,a.y-y0);ctx.lineTo(b.x-x0,b.y-y0);ctx.stroke();
   }
  });
 });
 cb.globalAlpha=1;cf.globalAlpha=1;
 balls.forEach(function(bl){
  var cx=bl.c.x-x0,cy=bl.c.y-y0,px=-bl.iy,py=bl.ix,tx=bl.ct.x-x0,ty=bl.ct.y-y0,B=bl.r*4,dpr=window.devicePixelRatio||1,g;
  cf.save();
  // keep only the side of the sphere that faces away from the rod: beyond the line where the rod's surface meets it
  cf.beginPath();
  cf.moveTo(tx+px*B,ty+py*B);cf.lineTo(tx-px*B,ty-py*B);cf.lineTo(tx-px*B-bl.ix*B,ty-py*B-bl.iy*B);cf.lineTo(tx+px*B-bl.ix*B,ty+py*B-bl.iy*B);cf.closePath();cf.clip();
  g=cf.createRadialGradient(cx-.3*bl.r,cy-.4*bl.r,0,cx-.3*bl.r,cy-.4*bl.r,1.9*bl.r);
  g.addColorStop(0,"#ffffff");g.addColorStop(.28,"#d4d7dc");g.addColorStop(.65,"#8b8f96");g.addColorStop(1,"#555860");
  cf.fillStyle=g;cf.shadowColor="rgba(0,0,0,.4)";cf.shadowBlur=4*dpr;cf.shadowOffsetY=2*dpr;
  cf.beginPath();cf.arc(cx,cy,bl.r,0,2*Math.PI);cf.fill();
  // where the rod goes into the ball the sphere is shaded, so the two read as one piece
  cf.shadowColor="transparent";
  g=cf.createLinearGradient(tx,ty,tx-bl.ix*bl.r*.7,ty-bl.iy*bl.r*.7);
  g.addColorStop(0,"rgba(18,20,26,.42)");g.addColorStop(1,"rgba(18,20,26,0)");
  cf.fillStyle=g;cf.beginPath();cf.arc(cx,cy,bl.r,0,2*Math.PI);cf.fill();
  cf.restore();
 });
}

// live update of what is already on the board (text, colours, size...)
function refreshRows(){
 rows.forEach(function(r){r.slots.forEach(function(s){fillContent(s.txt,s.f.text);s.el.style.setProperty("--c",s.f.card)})});
 layout();
}

// a set of flaps standing up above the axis, back side to us. "behind" = placed under that row, hidden until the flaps in front of it fall away
function buildRow(i,behind,still){
 var el=div("row");
 var list=SETS[i].flaps.map(function(f){
  var slot=div("slot"),flap=div("flap"),front=div("face front"),back=div("face back"),shade=div("shade"),veil=div("veil");
  slot.style.setProperty("--c",f.card);
  var t=document.createElement("span");fillContent(t,f.text);front.appendChild(t);front.appendChild(shade);front.appendChild(veil);
  flap.appendChild(front);flap.appendChild(back);slot.appendChild(flap);el.appendChild(slot);
  return {f:f,el:slot,flap:flap,front:front,back:back,shade:shade,veil:veil,txt:t};
 });
 board.insertBefore(el,behind||rod);
 var r={el:el,slots:list,i:i,set:SETS[i]};rows.push(r);
 applySizes();
 var rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(!scrollMode&&!still)list.forEach(function(s){
  var eb=s.back.animate([{opacity:0},{opacity:1}],{duration:900*speed,easing:"cubic-bezier(0.42,0,0.58,1)"});s.enterB=eb;anims.push(eb);eb.finished.catch(function(){}).then(function(){anims=anims.filter(function(x){return x!==eb})});
  if(!rm){var ea=s.flap.animate([{transform:"rotateX("+(ringsOn?210:204)+"deg)"},{transform:"rotateX("+(ringsOn?186:180)+"deg)"}],{duration:900*speed,easing:"cubic-bezier(0.23,1,0.32,1)"});s.enter=ea;anims.push(ea);ea.finished.catch(function(){}).then(function(){anims=anims.filter(function(x){return x!==ea})})}
 });
 return r;
}
function fadeRow(r){rows=rows.filter(function(x){return x!==r});var a=r.el.animate([{opacity:1},{opacity:0}],{duration:1700*speed,easing:"linear",fill:"forwards"});anims.push(a);a.finished.catch(function(){}).then(function(){try{r.el.remove()}catch(e){}anims=anims.filter(function(x){return x!==a})})}
// earlier fallen sentences are veiled in grey; the latest one stays as it is. Strength comes from the slider.
function applyDim(){
 var a=dimAmt/100*.8;
 fallen.forEach(function(r,x){
  var depth=fallen.length-x,v=depth===1?a*.85:a;   // counted from the sentence now falling: earlier ones start dimming with its first flap
  r.slots.forEach(function(sl){sl.veil.style.opacity=v});
 });
}

async function fall(s){
 var fl=Math.max(50,s.f.fall), jg=Math.max(0,s.f.jiggle), total=fl+jg, p=fl/total;
 var frames,rest=ringsOn?186:180;
 if(jg>0){
  var r=1-p;
  frames=[
   {transform:"rotateX("+rest+"deg)",easing:"cubic-bezier(.4,0,.8,.55)",offset:0},
   {transform:"rotateX(0deg)",easing:"ease-out",offset:p},
   {transform:"rotateX(12deg)",easing:"ease-in",offset:p+.3*r},
   {transform:"rotateX(0deg)",easing:"ease-out",offset:p+.6*r},
   {transform:"rotateX(3deg)",easing:"ease-in",offset:p+.8*r},
   {transform:"rotateX(0deg)",offset:1}
  ];
 }else{
  frames=[{transform:"rotateX("+rest+"deg)",easing:"cubic-bezier(.4,0,.8,.55)"},{transform:"rotateX(0deg)"}];
 }
 if(s.enter){try{s.enter.cancel()}catch(e){}anims=anims.filter(function(x){return x!==s.enter})}if(s.enterB){try{s.enterB.cancel()}catch(e){}anims=anims.filter(function(x){return x!==s.enterB})}
 var D=total*speed;
 var a=s.flap.animate(frames,{duration:D,fill:"both"});
 var b=fullFall?null:s.shade.animate([{opacity:.75},{opacity:0,offset:p},{opacity:0}],{duration:D,fill:"both"});
 var c=fullFall?null:s.front.animate([{opacity:0},{opacity:0,offset:p*.55},{opacity:1,offset:p},{opacity:1}],{duration:D});
 anims.push(a);if(b)anims.push(b);if(c)anims.push(c);
 await a.finished.catch(function(){});
 try{a.commitStyles();a.cancel();b.cancel();c.cancel()}catch(e){}   // keep the landed look as plain styles
 anims=anims.filter(function(x){return x!==a&&x!==b&&x!==c});
}

// paused editing: the board is rebuilt statically, the edited sentence already fallen and completely still.
// Nothing plays again until the user presses play (pausedIntent).
function posePaused(i){
 var idx=typeof i==="number"&&i>=0&&i<SETS.length?i:(curIdx>=0&&curIdx<SETS.length?curIdx:0);
 token++;
 anims.forEach(function(a){try{a.cancel()}catch(e){}});anims=[];
 rows.forEach(function(r){r.el.remove()});rows=[];fallen=[];scrollRows={};scrollWinSig="";
 layout();
 var r=buildRow(idx,null,true);
 r.slots.forEach(function(s){s.flap.style.transform="rotateX(0deg)";s.front.style.opacity=1;s.back.style.opacity=1;s.shade.style.opacity=0;s.veil.style.opacity=0});
 fallen=[r];curIdx=idx;pausedEditIdx=idx;
 setPaused(true);markPlaying();
}
// a hand-back from scrubbing while paused: keep the rows exactly as they were posed, frozen
function freezeScrollRows(i){
 token++;
 anims.forEach(function(a){try{a.cancel()}catch(e){}});anims=[];
 rows=Object.keys(scrollRows).map(function(k){return scrollRows[k]});
 scrollRows={};scrollWinSig="";
 curIdx=typeof i==="number"&&i>=0&&i<SETS.length?i:curIdx;
 pausedEditIdx=curIdx;
 setPaused(true);markPlaying();
}
function cyclePaused(from,keep){if(keep)freezeScrollRows(from);else posePaused(from)}

// from = first sentence to play. all = go on through the following sentences (Replay all); otherwise just that sentence.
// Three sentences always wait, standing behind each other above the axis. The last three that fell stay on view
// (the latest in front, the two before it dimmed); anything older fades away. Without "Loop sentences" the
// last sentence simply stays down when it has landed.
async function cycle(from,all,keep){
 if(scrollMode&&!keep){recomputeScroll();poseScroll(true);return}   // scroll mode owns the board; structural changes just re-pose it
 if(pausedIntent){cyclePaused(from,keep);return}   // paused: edits and hand-backs only re-pose the board, frozen
 var my=++token;
 lastAll=!!all;
 setPaused(false);
 var i=typeof from==="number"&&from>=0&&from<SETS.length?from:0;
 var cur,queue=[];
 if(keep&&scrollRows[i]){
  // seamless handoff after a paragraph-dot roll: adopt the rows the roll posed instead of rebuilding them (no vanish/reappear)
  cur=scrollRows[i];
  [i+1,i+2].forEach(function(k){if(scrollRows[k])queue.push(scrollRows[k])});
  fallen=[i-3,i-2,i-1].map(function(k){return scrollRows[k]}).filter(Boolean);
  var adopted=fallen.concat([cur],queue);
  Object.keys(scrollRows).forEach(function(k){var r=scrollRows[k];if(adopted.indexOf(r)<0){r.el.remove();rows=rows.filter(function(x){return x!==r})}});
  adopted.forEach(function(r){r.el.style.opacity="";r.slots.forEach(function(s){s.veil.style.transition="";s.back.style.opacity="";s.front.style.opacity="";s.shade.style.opacity=""})});
  rows=adopted.slice();scrollRows={};scrollWinSig="";
 }else{
  if(rows.length){await Promise.all(rows.map(function(r){var a=r.el.animate([{opacity:1},{opacity:0}],{duration:250*speed,easing:"cubic-bezier(0.23,1,0.32,1)",fill:"forwards"});anims.push(a);return a.finished.catch(function(){})}));if(my!==token)return;anims=[]}
  rows.forEach(function(r){r.el.remove()});rows=[];fallen=[];
  cur=buildRow(i);
 }
 function enqueue(){   // another sentence behind the farthest one standing
  var far=queue.length?queue[queue.length-1]:cur;
  if(!(loopOn||(all&&far.i<SETS.length-1)))return false;
  queue.push(buildRow((far.i+1)%SETS.length,far.el));
  return true;
 }
 while(queue.length<2&&enqueue());
 await sleep(900*speed);
 while(my===token){
  curIdx=cur.i;markPlaying();
  enqueue();    // a replacement is already waiting behind the others while this one falls
    await Promise.all(cur.slots.map(function(s){
   return sleep(s.f.start*speed).then(function(){return my===token&&fall(s)}).then(function(){if(s===cur.slots[0])applyDim()});   // earlier sentences start dimming once this sentence's first flap has landed
  }));
  if(my!==token)return;
  // landed: in front of the older fallen ones, behind the sets still standing. Fallen sets never move.
  board.insertBefore(cur.el,queue.length?queue[queue.length-1].el:rod);
  fallen.push(cur);
  while(fallen.length>3)fadeRow(fallen.shift());
  if(!queue.length)return;          // finished: everything stays down
  var hold=cur.set.hold;
  cur=queue.shift();
  await sleep(hold*speed);
 }
}

/* ---------- scroll mode: progress-driven playback (wheel/touch scrub while allowed; 5s idle finishes the sentence and hands back to the normal roll) ---------- */
function recomputeScroll(){
 scrollStarts=[];scrollTotal=0;
 SETS.forEach(function(s){scrollStarts.push(scrollTotal);var m=0;s.flaps.forEach(function(f){m=Math.max(m,f.start+f.fall)});scrollTotal+=m});   // no hold dead travel while scrubbing
 if(scrollTotal>0){scrollPos=Math.max(0,Math.min(scrollTotal,scrollPos));scrollTarget=scrollPos}
}
function scrollAngle(u,f){
 return (ringsOn?186:180)*(1-u);   // straight rest->0 while scrubbing: no bounce dead travel
}
function poseScroll(force){
 if(!scrollTotal||!SETS.length)return;
 var N=SETS.length,frac=Math.min(scrollTotal,Math.max(0,scrollPos)),ci=0;
 while(ci<N-1&&frac>=scrollStarts[ci+1])ci++;
 var curAbs=ci,spanCi=(ci+1<N?scrollStarts[ci+1]:scrollTotal)-scrollStarts[ci],frac01=Math.min(1,Math.max(0,(frac-scrollStarts[ci])/Math.max(1,spanCi)));
 function extStart(k){return scrollStarts[k]}
 var want=[],k;
 for(k=Math.max(0,curAbs-4);k<=Math.min(N-1,curAbs+2);k++)want.push(k);
 var sig=want.map(function(k){return k+":"+SETS[k].flaps.length}).join(",");
 if(force||sig!==scrollWinSig){
  scrollWinSig=sig;
  Object.keys(scrollRows).forEach(function(kk){var k2=+kk;if(want.indexOf(k2)<0||scrollRows[k2].slots.length!==SETS[k2].flaps.length){var r=scrollRows[k2];r.el.remove();rows=rows.filter(function(x){return x!==r});delete scrollRows[k2]}});
  want.forEach(function(k2){if(!scrollRows[k2]){scrollRows[k2]=buildRow(k2);scrollRows[k2].slots.forEach(function(s){s.veil.style.transition="none"})}});
  [curAbs-4,curAbs-3,curAbs-2,curAbs-1,curAbs+2,curAbs+1,curAbs].forEach(function(k2){if(scrollRows[k2])board.insertBefore(scrollRows[k2].el,rod)});
 }
 var aDim=dimAmt/100*.8,curRowL=scrollRows[curAbs],curLanded=false;
 if(curRowL){var ff0=curRowL.slots[0].f;curLanded=(scrollPos-extStart(curAbs))>=ff0.start+ff0.fall}
 Object.keys(scrollRows).forEach(function(kk){
  var k2=+kk,r=scrollRows[k2],local=scrollPos-extStart(k2);
  r.el.style.opacity=k2===curAbs-4?(1-frac01).toFixed(3):"";
  var depth=k2<curAbs?curAbs-k2-(curLanded?0:1):-1;   // dimming shifts only after the current sentence's first flap has landed   // counted from the sentence now falling, as in applyDim
  r.slots.forEach(function(s){
   var f=s.f,u=f.fall>0?Math.min(1,Math.max(0,(local-f.start)/f.fall)):(local>=f.start?1:0);
   s.flap.style.transform="rotateX("+scrollAngle(u,f)+"deg)";
   s.shade.style.opacity=fullFall?0:(0.75*(1-u)).toFixed(3);
   s.front.style.opacity=fullFall?1:u<.55?0:u<1?((u-.55)/.45).toFixed(3):1;
   if(k2===curAbs+2)s.back.style.opacity=(.35+.65*frac01).toFixed(3);
   s.veil.style.opacity=depth<=0?0:depth===1?aDim*.85:aDim;
  });
 });
 if(curAbs!==curIdx){curIdx=curAbs;markPlaying()}
}
// idle hand-back: finish the sentence being scrubbed, then return to the normal roll at the next sentence (or immediately if already standing at a sentence start)
function scrollBoundary(){
 if(!scrollStarts.length)return {pos:scrollPos,idx:curIdx};
 var i=0;while(i<SETS.length-1&&scrollPos>=scrollStarts[i+1])i++;
 if(scrollPos<=scrollStarts[i]+0.5)return {pos:scrollStarts[i],idx:i};
 return {pos:i+1<SETS.length?scrollStarts[i+1]:scrollTotal,idx:i+1<SETS.length?i+1:SETS.length-1};
}
function startScrollFinish(){var b=scrollBoundary();scrollFinishPos=b.pos;scrollFinishIdx=b.idx;scrollFinishing=true}
function scrollLoop(ts){
 if(!scrollMode||offPaused){scrollRaf=0;return}
 var dt=Math.min(100,ts-(scrollLastT||ts));scrollLastT=ts;
 var handOff=false;
 if(scrollFinishing){   // transport runs even while paused: the hand-back lands frozen instead of rolling on
  scrollTarget=Math.min(scrollFinishPos,scrollTarget+dt/speed);
  if(scrollTarget>=scrollFinishPos)handOff=true;
 }else if(ts-scrollIdleT>5000&&scrollPos<scrollTotal-0.5){   // at the very end there is nothing to finish: stay landed
  startScrollFinish();
  if(scrollFinishPos<=scrollPos+0.5)handOff=true;
 }
 scrollPos=scrollTarget;   // direct: pose follows scroll input on the very next frame, no lag
 if(handOff){scrollFinishing=false;scrollTarget=scrollPos=scrollFinishPos;curIdx=scrollFinishIdx;poseScroll(true);setScrollMode(false,true);return}
 poseScroll();
 scrollRaf=requestAnimationFrame(scrollLoop);
}
function applyScrollDelta(d){
 scrollFinishing=false;   // touching the scroll again cancels the idle hand-back
 if(rollAnim){cancelAnimationFrame(rollAnim);rollAnim=0}
 if(scrollTotal<=0)return;
 scrollTarget+=d;
 if(scrollTarget>=scrollTotal||scrollTarget<0){scrollTarget=((scrollTarget%scrollTotal)+scrollTotal)%scrollTotal;scrollPos=scrollTarget}   // past either end wraps, keeping the excess (forward: restart at beginning; backward: rewind from the end)
 scrollIdleT=performance.now();
}
function setScrollMode(on,keep){
 scrollMode=on;zoneEl.classList.toggle("scrolling",on);
 if(on){
  recomputeScroll();
  scrollPos=scrollTarget=scrollStarts.length&&curIdx<SETS.length?scrollStarts[curIdx]:0;
  scrollFinishing=false;scrollIdleT=performance.now();scrollLastT=0;token++;
  rows.forEach(function(r){r.el.remove()});rows=[];fallen=[];scrollRows={};scrollWinSig="";
  poseScroll(true);
  cancelAnimationFrame(scrollRaf);scrollRaf=requestAnimationFrame(scrollLoop);
 }else{
  scrollFinishing=false;cancelAnimationFrame(scrollRaf);scrollRaf=0;if(!keep)scrollRows={};
  cycle(curIdx,keep?true:lastAll,keep);
 }
}

/* paragraph dots: one dot per paragraph beside the board; the current sentence's paragraph is lit */
var paraDotsOn=true,paraDotsSide="left",paraDotsEl=null,paraDotsSig="";
function paraKey(s){return typeof s.para==="number"?s.para:0}
function paraKeys(){var out=[];SETS.forEach(function(s){var k=paraKey(s);if(out.indexOf(k)<0)out.push(k)});return out}
function applyParaDots(refresh){
 if(!paraDotsEl){paraDotsEl=document.createElement("div");paraDotsEl.onclick=function(e){if(e.target.tagName==="SPAN"){e.stopPropagation();gotoParagraph(e.target.dataset.k)}};stage.appendChild(paraDotsEl)}
 if(refresh)layout();
 paraDotsEl.className="paradots "+(paraDotsSide==="right"?"right":"left");
 paraDotsEl.style.display=paraDotsOn?"":"none";
 if(!paraDotsOn)return;
 var keys=paraKeys(),sig=keys.join(",");
 if(sig!==paraDotsSig){paraDotsSig=sig;paraDotsEl.textContent="";keys.forEach(function(k,ki){var d=document.createElement("span");d.dataset.k=k;d.title="Paragraph "+(ki+1);paraDotsEl.appendChild(d)})}
 var ci=keys.indexOf(SETS.length&&SETS[curIdx]?paraKey(SETS[curIdx]):keys[0]);
 Array.prototype.forEach.call(paraDotsEl.children,function(d,i){d.className=i===ci?"cur":i<ci?"past":""});
}
function updateParaDots(){if(paraDotsOn)applyParaDots()}
var rollAnim=0,rollWasScroll=false,rollIdx=0;
function gotoParagraph(k){
 var idx=-1;SETS.forEach(function(s,i){if(idx<0&&paraKey(s)===+k)idx=i});
 if(idx<0)return;
 if(!scrollMode&&!rollAnim&&idx===curIdx)return;   // already there: nothing to roll
 rollIdx=idx;
 var wasScroll=rollAnim?rollWasScroll:scrollMode;
 if(!scrollMode)setScrollMode(true);   // roll through the sentences in between, like a fast hand-scroll, then land
 scrollFinishing=false;
 recomputeScroll();
 var from=scrollPos,to=idx+1<SETS.length?scrollStarts[idx+1]:scrollTotal;   // land at the END of the paragraph's first sentence: already fallen and visible
 cancelAnimationFrame(rollAnim);rollWasScroll=wasScroll;
 if(Math.abs(to-from)<1){scrollTarget=to;scrollPos=to;scrollIdleT=performance.now();poseScroll(true);if(!wasScroll&&idx<SETS.length-1){curIdx=idx+1;setScrollMode(false,true)}return}
 var dur=Math.max(500,Math.min(1600,Math.abs(to-from)/70)),t0=performance.now();
 function step(ts){
  if(!scrollMode){rollAnim=0;return}
  var u=Math.min(1,(ts-t0)/dur),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
  scrollTarget=scrollPos=from+(to-from)*e;
  scrollIdleT=ts;   // hold the 5s auto-advance off until the roll lands
  poseScroll();
  if(u<1)rollAnim=requestAnimationFrame(step);
  else{rollAnim=0;if(!rollWasScroll){if(rollIdx<SETS.length-1){curIdx=rollIdx+1;setScrollMode(false,true)}else{scrollIdleT=ts;poseScroll(true)}}else if(rollIdx===SETS.length-1)scrollIdleT=ts}   // seamless: auto-play adopts the very rows the roll posed, first sentence already down
 }
 rollAnim=requestAnimationFrame(step);
}

/*__CORE_END__*/
/* ---------- editor ---------- */
function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function btn(label,fn,cls,title,off){
 var b=mk("button","sbtn"+(cls?" "+cls:""),label);b.type="button";if(title)b.title=title;if(off)b.disabled=true;
 b.onclick=function(e){e.stopPropagation();fn(b)};return b;
}
function field(label,ctrl,wide,hand){var l=mk("label","fld"+(wide?" wide":""));l.appendChild(mk("span",hand?"hand":"",label));l.appendChild(ctrl);return l}
// remember that a value was set by hand, and mark its label
function handMark(o,key,el){
 if(!o.manual)return;
 o.manual[key]=true;
 var l=el.closest?el.closest(".fld"):null,sp=l&&l.querySelector("span");
 if(sp)sp.classList.add("hand");
}
function txt(v,fn){var e=document.createElement("input");e.type="text";e.value=v;e.oninput=function(){fn(this.value)};return e}
function hex(c){return /^#[0-9a-f]{3}$/i.test(c)?"#"+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c}
function col(o,key,fn){var e=document.createElement("input");e.type="color";e.value=hex(o[key]);e.oninput=function(){o[key]=this.value;handMark(o,key,e);fn()};return e}
function dd(opts,cur,fn,hand){
 var e=document.createElement("select");
 opts.forEach(function(o){var op=document.createElement("option");op.value=o[0];op.textContent=o[1];e.appendChild(op)});
 e.value=String(cur);e.onchange=function(){if(hand)handMark(hand[0],hand[1],e);fn(this.value)};return e;
}
function chk(label,v,fn,hand){
 var l=mk("label","fld check"),e=document.createElement("input");e.type="checkbox";e.checked=v;
 e.onchange=function(){if(hand)handMark(hand[0],hand[1],e);fn(this.checked)};
 l.appendChild(e);l.appendChild(mk("span",hand&&hand[0].manual&&hand[0].manual[hand[1]]?"hand":"",label));return l;
}
// slider + number box; after(commit): commit is true when the person lets go / confirms
function num(o,key,min,max,step,after){
 var w=mk("div","numwrap"),r=document.createElement("input"),n=document.createElement("input");
 r.type="range";r.min=min;r.max=max;r.step=step;r.value=o[key];
 n.type="number";n.min=min;n.step=step;n.value=o[key];
 function put(v,from){v=+v;if(isNaN(v))return;o[key]=v;handMark(o,key,w);if(from!==r)r.value=v;if(from!==n)n.value=v;after(false)}
 r.oninput=function(){put(this.value,r)};n.oninput=function(){put(this.value,n)};
 r.onchange=n.onchange=function(){after(true)};
 w.appendChild(r);w.appendChild(n);return w;
}
var FONTS=[[SH,"Sans (Helvetica)"],[SG,"Serif (Georgia)"],[SM,"Mono (Courier)"],["Impact, Haettenschweiler, sans-serif","Impact"],["Trebuchet MS, sans-serif","Trebuchet"],["Verdana, sans-serif","Verdana"],["Times New Roman, serif","Times"]];
var WEIGHTS=[["300","Light"],["400","Regular"],["500","Medium"],["700","Bold"],["900","Black"]];

function iconPicker(pick){
 var box=mk("div","ipick");
 Object.keys(ICONS).forEach(function(n){
  var b=mk("button","ibtn");b.type="button";b.title=n;b.setAttribute("aria-label","Add icon "+n);
  b.appendChild(iconSvg(ICONS[n],1.2));b.onclick=function(){pick(n)};box.appendChild(b);
 });
 return box;
}
function fillChip(c,f){
 c.__f=f;fillContent(c,f.text||"\u2026");c.style.background=f.card;c.style.color=f.color;
 c.style.fontFamily=f.font;c.style.fontWeight=f.weight;c.style.fontStyle=f.italic?"italic":"normal";
 c.style.textDecoration=(f.underline?"underline ":"")+(f.strike?"line-through":"");
}
function fillChips(box,set){box.textContent="";set.flaps.forEach(function(f){var c=mk("span","chip");fillChip(c,f);box.appendChild(c)})}
function markPlaying(){
 Array.prototype.forEach.call(editor.querySelectorAll(".set"),function(e){e.classList.toggle("playing",+e.dataset.i===curIdx)});
 updateParaDots();
}
function rnd(a,b){return a+Math.random()*(b-a)}
function rint(a,b,step){step=step||1;return Math.round(rnd(a,b)/step)*step}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function hsl2hex(h,sa,l){
 sa/=100;l/=100;var a=sa*Math.min(l,1-l);
 function c(n){var q=(n+h/30)%12,v=l-a*Math.max(-1,Math.min(q-3,9-q,1));return Math.round(255*v).toString(16).padStart(2,"0")}
 return "#"+c(0)+c(8)+c(4);
}
function lum(h){h=hex(h);return .299*parseInt(h.substr(1,2),16)+.587*parseInt(h.substr(3,2),16)+.114*parseInt(h.substr(5,2),16)}
function inkFor(h){return lum(h)>150?"#1c1c20":"#ffffff"}
function randCard(){return Math.random()<.25?hsl2hex(rint(0,359),rint(65,90),rint(72,84)):hsl2hex(rint(0,359),rint(50,85),rint(28,55))}
// predefined colour set: randomness draws card colours from here when the set is not empty
function setColour(){return COLOURS.length?COLOURS[Math.floor(Math.random()*COLOURS.length)].hex:null}
function applySetColours(sets,scope){
 if(!COLOURS.length||!sets.length)return false;
 function paint(f,hex){f.card=hex;f.color=inkFor(hex)}
 if(scope==="sentence")sets.forEach(function(s){var hex=setColour();s.flaps.forEach(function(f){paint(f,hex)})});
 else if(scope==="paragraph"){var byPara={};sets.forEach(function(s){var k=paraKey(s);if(!byPara[k])byPara[k]=setColour();s.flaps.forEach(function(f){paint(f,byPara[k])})})}
 else sets.forEach(function(s){s.flaps.forEach(function(f){paint(f,setColour())})});
 return true;
}
// three checkboxes behaving like radio buttons: ticking one unticks the others, the ticked one cannot be unticked
function scopeBoxes(current,onPick){
 var wrap=mk("div","scopeboxes"),boxes=[];
 [["flap","per flap"],["sentence","per sentence"],["paragraph","per paragraph"]].forEach(function(x){
  var l=mk("label","chkline"),cb=document.createElement("input");cb.type="checkbox";cb.checked=(current===x[0]);
  cb.onchange=function(){if(this.checked){boxes.forEach(function(b){b.checked=(b===cb)});onPick(x[0])}else this.checked=true};
  boxes.push(cb);l.appendChild(cb);l.appendChild(document.createTextNode(" "+x[1]));wrap.appendChild(l);
 });
 return wrap;
}
function swatchRow(hex,onPick){
 var wrap=mk("div","swset");
 COLOURS.forEach(function(c){
  var b=document.createElement("button");b.type="button";b.className="swatch"+((hex||"").toLowerCase()===c.hex.toLowerCase()?" sel":"");
  b.style.background=c.hex;b.title=(c.name?c.name+" ":"")+c.hex;b.setAttribute("aria-label","Use colour "+(c.name||c.hex));
  b.onclick=function(){onPick(c.hex,b)};wrap.appendChild(b);
 });
 return wrap;
}

// the things that can be randomised or put back to default (key, label)
var FLAP_KEYS=[["color","Text colour"],["card","Flap colour"],["font","Font"],["weight","Weight"],["italic","Italic"],["underline","Underline"],["strike","Strikethrough"],["size","Text size"],["fw","Flap width"],["fh","Flap height"],["start","Start time"],["fall","Fall time"],["jiggle","Bounce length"]];
var SET_KEYS=[["gap","Gap between flaps"],["hold","Time on view"]];
var OPT={random:{},reset:{},apply:{}};   // what is ticked in each list; remembered between uses
FLAP_KEYS.concat(SET_KEYS).forEach(function(x){OPT.random[x[0]]=true;OPT.reset[x[0]]=true;OPT.apply[x[0]]=true});

// random look, kept inside limits so the result stays readable and the motion stays pleasant. o = which items are ticked
function randomFlap(f,o,start){
 if(o.card){var sc=setColour();if(sc)f.card=sc;else{var c,n=0;do{c=randCard();n++}while(!o.color&&n<40&&Math.abs(lum(c)-lum(f.color))<110);f.card=c}}
 if(o.color)f.color=inkFor(f.card);
 if(o.font)f.font=pick(FONTS)[0];
 if(o.weight)f.weight=+pick(["400","700","900"]);
 if(o.italic)f.italic=Math.random()<.3;
 if(o.underline)f.underline=Math.random()<.2;
 if(o.strike)f.strike=Math.random()<.15;
 if(o.size)f.size=rint(32,64);
 if(o.fw||o.fh){var fb=fitBox(f);if(o.fw)f.fw=Math.round(fb.w*rint(90,130,5)/100);if(o.fh)f.fh=Math.round(fb.h*rint(90,125,5)/100)}
 if(o.start)f.start=start===undefined?rint(0,1800,50):start;
 if(o.fall)f.fall=rint(1000,2200,50);
 if(o.jiggle)f.jiggle=rint(400,1200,50);
 FLAP_KEYS.forEach(function(x){if(o[x[0]])delete f.manual[x[0]]});   // random values are not hand-set
}
function randomSet(set,o){
 var t=0;
 var useSet=o.card&&COLOURS.length;
 if(useSet&&(COLOUR_SCOPE==="sentence"||COLOUR_SCOPE==="paragraph")){
  var o2={};Object.keys(o).forEach(function(k){if(k!=="card")o2[k]=o[k]});
  set.flaps.forEach(function(f){randomFlap(f,o2,t);t+=rint(250,800,50)});
  var hex=setColour();
  var group=COLOUR_SCOPE==="paragraph"?SETS.filter(function(s){return paraKey(s)===paraKey(set)}):[set];
  group.forEach(function(s){s.flaps.forEach(function(f){f.card=hex;if(o.color)f.color=inkFor(hex);delete f.manual.card})});
 }else set.flaps.forEach(function(f){randomFlap(f,o,t);t+=rint(250,800,50)});
 if(o.gap){set.gap=rint(6,24);delete set.manual.gap}
 if(o.hold){set.hold=rint(2000,3500,100);delete set.manual.hold}
}
function resetFlap(f,j,o){FLAP_KEYS.forEach(function(x){var key=x[0];if(!o||o[key]){f[key]=defVal(f,key,j);delete f.manual[key]}})}
function resetSet(set,o){
 set.flaps.forEach(function(f,j){resetFlap(f,j,o)});
 if(!o||o.gap){set.gap=DEFAULT.gap;delete set.manual.gap}
 if(!o||o.hold){set.hold=DEFAULT.hold;delete set.manual.hold}
}
// rebuild the editor after a random / default and play the sentence, keeping the scroll position
function refreshAll(i){clearTimeout(typeTimer);if(sizeMem&&sizeMem.i===i)sizeMem.wants={};var y=window.scrollY;layout();renderEditor();window.scrollTo(0,y);cycle(i)}

function closeMenus(){Array.prototype.forEach.call(document.querySelectorAll(".pop"),function(e){e.hidden=true})}
document.addEventListener("click",closeMenus);
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeMenus()});
// drop-down with a tick list. One click opens the list; a double-click applies right away with the current ticks.
function menu(label,kind,keys,apply,tip){
 var wrap=mk("div","menu"),pop=mk("div","pop"),list=mk("div","popgrid"),head=mk("div","pophead"),boxes=[];
 pop.hidden=true;pop.onclick=function(e){e.stopPropagation()};
 var b=btn(label+" \u25be",function(){
  var was=pop.hidden;closeMenus();
  if(was){
   pop.hidden=false;pop.style.left="";pop.style.right="";
   if(pop.getBoundingClientRect().right>window.innerWidth-8){pop.style.left="auto";pop.style.right="0"}
  }
 },"",tip);
 b.ondblclick=function(e){e.stopPropagation();closeMenus();apply(OPT[kind])};
 function setAll(v){boxes.forEach(function(x){x.checked=v;OPT[kind][x.dataset.key]=v})}
 head.appendChild(mk("span","","Tick what to change"));
 head.appendChild(btn("All",function(){setAll(true)},"mini"));
 head.appendChild(btn("None",function(){setAll(false)},"mini"));
 keys.forEach(function(x){
  var l=mk("label"),cb=document.createElement("input");
  cb.type="checkbox";cb.checked=!!OPT[kind][x[0]];cb.dataset.key=x[0];
  cb.onchange=function(){OPT[kind][x[0]]=this.checked};
  boxes.push(cb);l.appendChild(cb);l.appendChild(mk("span","",x[1]));list.appendChild(l);
 });
 pop.appendChild(head);pop.appendChild(list);
 pop.appendChild(btn("Apply",function(){closeMenus();apply(OPT[kind])},"add"));
 pop.appendChild(mk("p","poptip","Tip: double-click the button to apply right away, without opening the list."));
 wrap.appendChild(b);wrap.appendChild(pop);return wrap;
}
// ---------- the Default settings controller ----------
var defOpen=false;
function fontOpts(cur){var fo=FONTS.slice();if(!fo.some(function(x){return x[0]===cur}))fo.push([cur,cur.split(",")[0]]);return fo}
// every value that was not set by hand (default, random or never touched) takes the current default
function applyDefaults(o){
 SETS.forEach(function(set){
  set.flaps.forEach(function(f,j){FLAP_KEYS.forEach(function(x){var k=x[0];if(o[k]&&!f.manual[k])f[k]=defVal(f,k,j)})});
  if(o.gap&&!set.manual.gap)set.gap=DEFAULT.gap;
  if(o.hold&&!set.manual.hold)set.hold=DEFAULT.hold;
 });
}
function afterDefaults(){var y=window.scrollY;clearTimeout(typeTimer);layout();renderEditor();window.scrollTo(0,y);cycle(0,true)}
function renderDefaults(){
 var box=document.getElementById("defaults"),none=function(){};
 box.textContent="";box.className="set"+(defOpen?" open":"");
 var head=mk("div","sethead");
 head.onclick=function(){closeMenus();defOpen=!defOpen;renderDefaults()};
 head.appendChild(mk("strong","","Default settings"));
 head.appendChild(mk("span","poptip","Used for everything you have not set by hand"));
 box.appendChild(head);
 if(!defOpen)return;
 var body=mk("div","setbody"),g=mk("div","grid");
 body.appendChild(mk("p","syntax","Choose the defaults here, then apply them. Values you set by hand (marked \u25cf in the flap and sentence settings) are never changed. Everything else follows the defaults, including values that came from Random. The Default buttons on a flap or sentence use these settings too."));
 g.appendChild(mk("div","gh","Text"));
 g.appendChild(field("Font",dd(fontOpts(DEFAULT.font),DEFAULT.font,function(v){DEFAULT.font=v})));
 g.appendChild(field("Weight",dd(WEIGHTS,DEFAULT.weight,function(v){DEFAULT.weight=+v})));
 g.appendChild(field("Text size (px)",num(DEFAULT,"size",12,140,1,none)));
 g.appendChild(chk("Italic",DEFAULT.italic,function(v){DEFAULT.italic=v}));
 g.appendChild(chk("Underline",DEFAULT.underline,function(v){DEFAULT.underline=v}));
 g.appendChild(chk("Strikethrough",DEFAULT.strike,function(v){DEFAULT.strike=v}));
 g.appendChild(mk("div","gh","Flap size"));
 g.appendChild(field("Flap width (px, 0 = fit to the text)",num(DEFAULT,"fw",0,1600,5,none)));
 g.appendChild(field("Flap height (px, 0 = fit to the text)",num(DEFAULT,"fh",0,600,5,none)));
 g.appendChild(mk("div","gh","Colours"));
 g.appendChild(field("Text colour",col(DEFAULT,"color",none)));
 g.appendChild(field("Flap colour",col(DEFAULT,"card",none)));
  if(COLOURS.length)g.appendChild(field("Preset flap colours",swatchRow(DEFAULT.card,function(hex){DEFAULT.card=hex;renderDefaults()}),true));
 g.appendChild(mk("div","gh","Timing"));
 g.appendChild(field("Start delay between flaps (ms)",num(DEFAULT,"stagger",0,2000,50,none)));
 g.appendChild(field("Fall time (ms)",num(DEFAULT,"fall",200,5000,50,none)));
 g.appendChild(field("Bounce length (ms)",num(DEFAULT,"jiggle",0,3000,50,none)));
 g.appendChild(mk("div","gh","Whole sentence"));
 g.appendChild(field("Gap between flaps (px)",num(DEFAULT,"gap",0,80,1,none)));
 g.appendChild(field("Time on view (ms)",num(DEFAULT,"hold",0,10000,100,none)));
 body.appendChild(g);
 var cs=mk("div","colset");
 cs.appendChild(mk("div","gh","My predefined colours (used by Random and imports)"));
 COLOURS.forEach(function(c,i){
  var row=mk("div","colrow");
  var nameIn=document.createElement("input");nameIn.type="text";nameIn.value=c.name||"";nameIn.placeholder="Name (optional)";nameIn.oninput=function(){c.name=this.value};
  var colIn=document.createElement("input");colIn.type="color";colIn.value=c.hex;
  var hexIn=document.createElement("input");hexIn.type="text";hexIn.value=c.hex;hexIn.spellcheck=false;
  colIn.oninput=function(){c.hex=this.value;hexIn.value=this.value};
  hexIn.oninput=function(){var h=toHex(this.value);if(h){c.hex=h;colIn.value=h}};
  var rm=btn("Remove",function(){COLOURS.splice(i,1);renderDefaults()});
  row.appendChild(nameIn);row.appendChild(colIn);row.appendChild(hexIn);row.appendChild(rm);
  cs.appendChild(row);
 });
 var addRow=mk("div","bar");addRow.style.marginTop="0";
 addRow.appendChild(btn("+ Add colour",function(){COLOURS.push({name:"",hex:"#888888"});renderDefaults()}));
 cs.appendChild(addRow);
 var scRow=mk("div","colrow");scRow.appendChild(mk("span","","Assign set colours:"));scRow.appendChild(scopeBoxes(COLOUR_SCOPE,function(v){COLOUR_SCOPE=v}));
 cs.appendChild(scRow);
 body.appendChild(cs);
 var bar=mk("div","bar");bar.style.marginTop="0";
 bar.appendChild(menu("Apply to everything not set by hand","apply",FLAP_KEYS.concat(SET_KEYS),function(o){applyDefaults(o);afterDefaults()},"Fills in every value you did not set by hand, including Random ones"));
 bar.appendChild(btn("Restore factory defaults",function(){Object.assign(DEFAULT,FACTORY);renderDefaults()}));
 body.appendChild(bar);
 box.appendChild(body);
}
// the last play/pause command the user gave. Edits never change it (see cycle's paused gate).
function playCycle(a,b,c){pausedIntent=false;pausedEditIdx=-1;return cycle(a,b,c)}
function togglePause(){
 pausedIntent=!pausedIntent;
 if(pausedIntent)setPaused(true);
 else if(pausedEditIdx>=0&&pausedEditIdx<SETS.length)playCycle(pausedEditIdx,false);   // play what was edited while paused
 else setPaused(false);   // nothing edited: continue where it froze
}
function pauseButton(){var b=btn(paused?"Resume":"Pause",function(){togglePause()},"","Pause or resume the animation");b.dataset.pause="1";return b}

// paragraphs are contiguous blocks of sentences: renumber them 1, 2, 3... in the order they appear.
// A sentence without a paragraph joins the one in front of it.
function tidyParas(){
 var n=-1,prev=null;
 SETS.forEach(function(s,i){
  var k=typeof s.para==="number"?s.para:(i?prev:0);
  if(i===0||k!==prev)n++;
  s.para=n;prev=k;
 });
}
function paraCount(){var n=0;SETS.forEach(function(s,i){if(i===0||s.para!==SETS[i-1].para)n++});return n}
// the paragraph at a position when nothing special is chosen: the one in front; at the very top, the first below
function adoptPara(s,pos){
 var above=pos>0?SETS[pos-1]:null,below=pos<SETS.length-1?SETS[pos+1]:null;
 s.para=above?above.para:(below?below.para:0);
}
// start a new paragraph at index i: that sentence and the rest of its block form the new paragraph.
// A sentence that already starts its paragraph has nothing to split.
function splitParaAt(i){
 var old=SETS[i].para;
 if(i<=0||SETS[i-1].para!==old)return false;
 var key=SETS[i-1].para+0.5;
 for(var j=i;j<SETS.length&&SETS[j].para===old;j++)SETS[j].para=key;
 return true;
}
// paragraph for a sentence inserted at index "at"; choice: above (default) | below | new | json.
// "new": joining the block above, then applyPaste's splitParaAt(at) starts the new paragraph at the inserted sentence
// (at the very top there is no block above, so the inserted sentence simply goes before the first paragraph).
function paraForInsert(at,choice,jsonPara){
 var above=at>0?SETS[at-1]:null,below=at<SETS.length?SETS[at]:null;
 if(choice==="json"&&typeof jsonPara==="number")return jsonPara;
 if(choice==="below"&&below)return below.para;
 if(choice==="new")return above?above.para:(below?below.para-0.5:0);
 return above?above.para:(below?below.para:0);
}
function paraChanged(i){tidyParas();var y=window.scrollY;layout();renderEditor();window.scrollTo(0,y);cycle(i)}
// move an existing sentence to a 1-based position within the current list; it adopts the paragraph at its destination
function moveSet(from,to){
 if(!(to>=0&&to<SETS.length)||to===from)return false;
 var s=SETS.splice(from,1)[0];
 SETS.splice(to,0,s);
 adoptPara(s,to);
 structural(to);
 return true;
}

// structure changed (add/remove/move a sentence): rebuild the editor and play that sentence (or pose it if paused)
function structural(i){clearTimeout(typeTimer);selFlap=-1;openIdx=i;tidyParas();layout();renderEditor();cycle(i)}
function blankSet(){var f=newFlap("new sentence");return {hold:DEFAULT.hold,gap:DEFAULT.gap,manual:{},text:serialize([f]),flaps:[f]}}

// soft coupling between text size and flap size in the flap controls: while the text comfortably fits, neither affects the other;
// past capacity, raising the text size grows the binding flap dimension, and shrinking the flap writes the text size down to fit.
// While a sentence is open, those coupled moves are remembered as temporary: the values you set yourself are kept as the intended
// sizes, and whenever room allows the other values restore toward them. Closing the sentence forgets the intended sizes;
// whatever the boxes then show stays written.
var sizeMem=null;
function fitNeed(f,fw,fh,size){
 fw=fw==null?f.fw:fw;fh=fh==null?f.fh:fh;size=size==null?f.size:size;
 var pad=Math.min(.9*fh/2.6,fw*.3);
 fillContent(meter,f.text,true);
 if(meter.classList.contains("mo"))return null;   // media-only flaps fill the flap; text size does not drive them
 styleText(meter,f,size);
 var tw=meter.offsetWidth,th=meter.offsetHeight;
 if(!tw||!th)return null;
 return {w:tw/Math.max(1,fw-pad),h:th/Math.max(1,fh*.8),pad:pad,tw:tw,th:th};
}
function sizeWant(f,j){
 if(!sizeMem)sizeMem={i:-1,set:null,wants:{}};
 if(!sizeMem.wants[j])sizeMem.wants[j]={size:f.size,fw:f.fw,fh:f.fh};
 return sizeMem.wants[j];
}
function reconcileSizes(f,j,explicit){
 var want=sizeWant(f,j);
 if(explicit==="size")want.size=f.size;
 if(explicit==="fw")want.fw=f.fw;
 if(explicit==="fh")want.fh=f.fh;
 for(var n=0;n<2;n++){
  ["fw","fh"].forEach(function(k){   // restore a grown flap dimension toward its intended size when the text fits there
   if(f[k]<=want[k])return;
   var nd=fitNeed(f,k==="fw"?want.fw:f.fw,k==="fh"?want.fh:f.fh);
   if(nd&&nd.w<=1&&nd.h<=1){f[k]=want[k];f.manual[k]=true}
  });
  if(f.size<want.size){   // restore a reduced text size toward its intended size as far as the flap allows
   var nd2=fitNeed(f);
   if(nd2){var m2=Math.max(nd2.w,nd2.h);if(m2<=1){var ns=Math.min(want.size,Math.max(f.size,Math.floor(f.size/m2)));if(ns!==f.size){f.size=ns;f.manual.size=true}}}
  }
  var need=fitNeed(f);
  if(!need||Math.max(need.w,need.h)<=1)break;
  if(explicit==="size"){   // chosen text size does not fit: grow the binding flap dimensions (intended sizes unchanged)
   var grew=false;
   if(need.w>1){var w=Math.min(1600,Math.max(20,Math.round(need.tw+need.pad)));if(w!==f.fw){f.fw=w;f.manual.fw=true;grew=true}}
   if(need.h>1){var h=Math.min(600,Math.max(20,Math.round(need.th/.8)));if(h!==f.fh){f.fh=h;f.manual.fh=true;grew=true}}
   if(!grew)break;
  }else{   // shrunk flap does not fit the text: write the text size down to fit (intended size remembered above)
   var m3=Math.max(need.w,need.h),ns2=Math.max(12,Math.min(140,Math.floor(f.size/m3)));
   if(ns2===f.size)break;
   f.size=ns2;f.manual.size=true;
  }
 }
}

function flapCard(set,i,f,j,chips,fillSelf){
 var c=mk("div","fcard"),g=mk("div","grid");
 function live(){refreshRows();fillSelf();fillChips(chips,set);if(pausedIntent){if(!rows.some(function(r){return r.i===i}))posePaused(i);else pausedEditIdx=i}}
 function replay(commit){if(commit)cycle(i)}
 var fh=mk("div","fhead");
 fh.appendChild(mk("span","ftitle","Flap "+(j+1)+": "+f.text));
 fh.appendChild(menu("Random flap","random",FLAP_KEYS,function(o){randomFlap(f,o);refreshAll(i)},"Random values for the ticked items"));
 fh.appendChild(menu("Default flap","reset",FLAP_KEYS,function(o){resetFlap(f,j,o);refreshAll(i)},"Back to default for the ticked items"));
 c.appendChild(fh);
 g.appendChild(mk("div","gh","Text"));
 var fonts=FONTS.slice();if(!fonts.some(function(x){return x[0]===f.font}))fonts.push([f.font,f.font.split(",")[0]]);
 g.appendChild(field("Font",dd(fonts,f.font,function(v){f.font=v;live()},[f,"font"]),false,f.manual.font));
 g.appendChild(field("Weight",dd(WEIGHTS,f.weight,function(v){f.weight=+v;live()},[f,"weight"]),false,f.manual.weight));
 g.appendChild(field("Text size (px)",num(f,"size",12,140,1,function(){reconcileSizes(f,j,"size");live()}),false,f.manual.size));
 g.appendChild(chk("Italic",f.italic,function(v){f.italic=v;live()},[f,"italic"]));
 g.appendChild(chk("Underline",f.underline,function(v){f.underline=v;live()},[f,"underline"]));
 g.appendChild(chk("Strikethrough",f.strike,function(v){f.strike=v;live()},[f,"strike"]));
 g.appendChild(mk("div","gh","Icon or image"));
 var mst=mk("div","syntax","");
 function say(t,bad){mst.textContent=t;mst.style.color=bad?"#c0392b":"";mst.style.fontWeight=bad?"600":""}
 function addToken(tok){
  f.text=(f.text&&!/\s$/.test(f.text)?f.text+" ":f.text||"")+tok;
  if(!f.manual.fw)f.fw=defVal(f,"fw");if(!f.manual.fh)f.fh=defVal(f,"fh");
  set.text=serialize(set.flaps);refreshAll(i);
 }
 g.appendChild(field("Add an icon (in the colour of the text)",iconPicker(function(n){addToken("[icon:"+n+"]")}),true));
 var up=mk("div","upl"),fin=document.createElement("input");
 fin.type="file";fin.accept="image/*,.jpg,.jpeg,.png,.gif,.webp,.svg";
 fin.onchange=function(){var fl=fin.files&&fin.files[0];if(!fl)return;say("Adding\u2026");addImageFile(fl,function(name,err){if(err){say(err,true);return}addToken("[img:"+name+"]")})};
 up.appendChild(fin);
 g.appendChild(field("Add an image from your computer",up,true));
 var wa=mk("div","upl"),win=document.createElement("input");
 win.type="text";win.placeholder="images/logo.png  or  https://...";win.spellcheck=false;
 function addAddress(){
  var v=win.value.trim().replace(/^[\s"'\u201c\u201d\u2018\u2019]+|[\s"'\u201c\u201d\u2018\u2019]+$/g,"").replace(/ /g,"%20");   // quotes around a pasted address are ignored
  if(!v)return;
  if(!safeSrc(v)||/[\]*]/.test(v)){say("That is not an address this page can use. Use a web address starting with https:// or a file path.",true);return}
  say("Checking the image\u2026");
  testImage(v,function(ok,why){if(ok){say("");win.value="";addToken("[img:"+v+"]")}else say(why,true)});
 }
 win.onkeydown=function(e){if(e.key==="Enter"){e.preventDefault();addAddress()}};
 wa.appendChild(win);
 wa.appendChild(btn("Add",addAddress));
 g.appendChild(field("Or add an image by web address or file path",wa,true));
 mst.style.gridColumn="1 / -1";g.appendChild(mst);
 g.appendChild(mk("div","gh","Flap size"));
 g.appendChild(field("Flap width (px)",num(f,"fw",20,1600,5,function(){reconcileSizes(f,j,"fw");live()}),false,f.manual.fw));
 g.appendChild(field("Flap height (px)",num(f,"fh",20,600,5,function(){reconcileSizes(f,j,"fh");live()}),false,f.manual.fh));
 g.appendChild(mk("div","gh","Colours"));
 g.appendChild(field("Text colour",col(f,"color",live),false,f.manual.color));
 g.appendChild(field("Flap colour",col(f,"card",live),false,f.manual.card));
  if(COLOURS.length)g.appendChild(field("Preset flap colours",swatchRow(f.card,function(hex,btnEl){f.card=hex;handMark(f,"card",btnEl);live()}),true));
 g.appendChild(mk("div","gh","Timing"));
 var s1=field("Starts after (ms)",num(f,"start",0,8000,50,replay),false,f.manual.start);s1.title="Delay before this flap starts falling, counted from when its sentence starts";
 g.appendChild(s1);
 g.appendChild(field("Fall time (ms)",num(f,"fall",200,5000,50,replay),false,f.manual.fall));
 g.appendChild(field("Bounce length (ms)",num(f,"jiggle",0,3000,50,replay),false,f.manual.jiggle));
 c.appendChild(g);
 return c;
}

// the flaps of one sentence as individual clickable words; the clicked one opens its settings
function renderFlapArea(fa,set,i,chips){
 fa.textContent="";
 fa.appendChild(mk("div","gh","Flaps: click one to change it"));
 var row=mk("div","chips big"),els=[];
 set.flaps.forEach(function(f,j){
  var c=mk("button","chip"+(j===selFlap?" sel":""));c.type="button";fillChip(c,f);els.push(c);
  c.onclick=function(){selFlap=selFlap===j?-1:j;renderFlapArea(fa,set,i,chips)};
  row.appendChild(c);
 });
 fa.appendChild(row);
 if(selFlap>=0&&selFlap<set.flaps.length){
  var f=set.flaps[selFlap],j2=selFlap;
  fa.appendChild(flapCard(set,i,f,j2,chips,function(){fillChip(els[j2],f)}));
 }
}

function setBody(set,i,chips){
 if(!sizeMem||sizeMem.i!==i||sizeMem.set!==set)sizeMem={i:i,set:set,wants:{}};
 var body=mk("div","setbody"),fa=mk("div","fa");
 var ta=document.createElement("textarea");ta.rows=2;ta.spellcheck=false;ta.value=set.text;
 ta.oninput=function(){
  set.text=this.value;
  var parts=parseSentence(this.value);
  if(!parts.length)return;
  set.flaps=reconcile(set.flaps,parts);
  if(sizeMem&&sizeMem.i===i)sizeMem.wants={};   // flap texts changed: intended sizes re-baseline from what is stored now
  if(selFlap>=set.flaps.length)selFlap=-1;
  renderFlapArea(fa,set,i,chips);fillChips(chips,set);refreshRows();
  clearTimeout(typeTimer);typeTimer=setTimeout(function(){layout();cycle(i)},700);   // plays when you pause typing
 };
 function wrapSel(before,after){
  var a=ta.selectionStart,b=ta.selectionEnd,v=ta.value;
  if(a==null){a=b=v.length}
  if(a===b){while(a>0&&/\S/.test(v.charAt(a-1)))a--;while(b<v.length&&/\S/.test(v.charAt(b)))b++}
  var mid=v.slice(a,b);
  ta.value=v.slice(0,a)+before+mid+after+v.slice(b);
  ta.focus();ta.selectionStart=a+before.length;ta.selectionEnd=a+before.length+mid.length;
  ta.dispatchEvent(new Event("input"));
 }
 function wbtn(label,title,fn){var b=mk("button","sbtn",label);b.type="button";b.title=title;b.onclick=function(e){e.stopPropagation();fn()};return b}
 var tools=mk("div","bar");
 tools.appendChild(mk("span","","Style selection:"));
 tools.appendChild(wbtn("B","Bold selection",function(){wrapSel("[b]","[/b]")}));
 tools.appendChild(wbtn("I","Italic selection",function(){wrapSel("[i]","[/i]")}));
 tools.appendChild(wbtn("U","Underline selection",function(){wrapSel("[u]","[/u]")}));
 tools.appendChild(wbtn("S","Strikethrough selection",function(){wrapSel("[s]","[/s]")}));
 var col=document.createElement("input");col.type="color";col.value="#38bdf8";col.title="Text colour for selection";col.onchange=function(){wrapSel("[color:"+this.value+"]","[/color]")};tools.appendChild(col);
 var sz=document.createElement("select");sz.title="Size for selection (% of flap text size)";["75%","125%","150%","200%"].forEach(function(x){var o=document.createElement("option");o.value=x;o.textContent=x;sz.appendChild(o)});sz.onchange=function(){wrapSel("[size:"+this.value+"]","[/size]")};tools.appendChild(sz);
 var fo=document.createElement("select");fo.title="Font for selection";FONTS.forEach(function(f){var o=document.createElement("option");o.value=f[0].split(",")[0].trim();o.textContent=f[1];fo.appendChild(o)});fo.onchange=function(){wrapSel("[font:"+this.value+"]","[/font]")};tools.appendChild(fo);
 var wrap=mk("div","bar");wrap.style.flexDirection="column";wrap.style.gap=".4rem";
 wrap.appendChild(tools);
 wrap.appendChild(field("Sentence",ta,true));
 wrap.appendChild(mk("p","syntax",'Put "quotes" around words that share one flap. Words without quotes get a flap each. Use /" for a quote mark inside a flap. Style words inside a flap: [b]bold[/b], [i]italic[/i], [u]underline[/u], [s]strike[/s], [color:#38bdf8]colour[/color], [size:150%]bigger[/size], [font:Georgia]font[/font].'));
 body.appendChild(wrap);
 renderFlapArea(fa,set,i,chips);
 body.appendChild(fa);
 var sg=mk("div","grid");
 sg.appendChild(mk("div","gh","Whole sentence"));
 sg.appendChild(field("Gap between flaps (px)",num(set,"gap",0,80,1,function(){layout()}),false,set.manual.gap));
 sg.appendChild(field("Stays on view before the next one falls (ms)",num(set,"hold",0,10000,100,function(){}),false,set.manual.hold));
 body.appendChild(sg);
 var pbar=mk("div","bar");pbar.style.marginTop="0";
 pbar.appendChild(mk("span","","Paragraph "+(set.para+1)+" of "+paraCount()+":"));
 if(i>0)pbar.appendChild(btn("Same as above",function(){set.para=SETS[i-1].para;paraChanged(i)},"","Join the paragraph of the sentence above"));
 if(i<SETS.length-1)pbar.appendChild(btn("Same as below",function(){set.para=SETS[i+1].para;paraChanged(i)},"","Join the paragraph of the sentence below"));
 pbar.appendChild(btn("New paragraph here",function(){if(splitParaAt(i))paraChanged(i)},"","Start a new paragraph at this sentence (this sentence and the rest of its paragraph)"));
 body.appendChild(pbar);
 var sb=mk("div","bar");
 sb.style.marginTop="0";
 var allKeys=FLAP_KEYS.concat(SET_KEYS);
 sb.appendChild(menu("Random sentence","random",allKeys,function(o){randomSet(set,o);refreshAll(i)},"Random values for the ticked items, on every flap of this sentence"));
 sb.appendChild(menu("Default sentence","reset",allKeys,function(o){resetSet(set,o);refreshAll(i)},"Back to default for the ticked items, on every flap of this sentence"));
 body.appendChild(sb);
 return body;
}

function renderEditor(){
 editor.textContent="";
 editor.appendChild(mk("p","hint","Click a sentence to open it. Write it in the box and the quotes decide how it is divided into flaps."));
 SETS.forEach(function(set,i){
  var card=mk("div","set"+(i===openIdx?" open":"")),head=mk("div","sethead"),chips=mk("div","chips"),acts=mk("div","acts");
  card.dataset.i=i;fillChips(chips,set);
  head.onclick=function(){clearTimeout(typeTimer);selFlap=-1;if(openIdx===i){openIdx=-1;sizeMem=null;renderEditor()}else{openIdx=i;renderEditor();cycle(i)}};
  acts.appendChild(btn("\u25b6 Play",function(){pausedEditIdx=-1;pausedIntent=false;if(scrollMode)setScrollMode(false);clearTimeout(typeTimer);cycle(i)},"","Play this sentence (exits scroll mode)"));
  acts.appendChild(pauseButton());
  acts.appendChild(btn("\u2191",function(){var t=SETS[i];SETS[i]=SETS[i-1];SETS[i-1]=t;structural(openIdx===i?i-1:i-1)},"","Move up",i===0));
  acts.appendChild(btn("\u2193",function(){var t=SETS[i];SETS[i]=SETS[i+1];SETS[i+1]=t;structural(i+1)},"","Move down",i===SETS.length-1));
  acts.appendChild(btn("+",function(){SETS.splice(i+1,0,clone(set));structural(i+1)},"","Duplicate this sentence after this one"));
  acts.appendChild(btn("Copy",function(b){copySentenceJSON(b,set,i)},"","Copy this sentence as JSON code (with description)"));
  acts.appendChild(btn("Paste",function(){pasteIdx=pasteIdx===i?-1:i;pasteText="";pasteMsg="";renderEditor()},"","Paste one sentence's JSON here: insert it after this sentence or replace this one"));
  acts.appendChild(btn("Remove",function(){SETS.splice(i,1);structural(Math.min(i,SETS.length-1))},"","Delete this sentence",SETS.length===1));
  var numIn=document.createElement("input");
  numIn.className="num";numIn.type="text";numIn.inputMode="numeric";numIn.value=String(i+1);
  numIn.title="Sentence number: type a new number and press Enter to move this sentence there";
  numIn.onclick=numIn.onmousedown=function(e){e.stopPropagation()};
  numIn.onkeydown=function(e){
   if(e.key==="Enter"){e.preventDefault();var v=parseInt(this.value,10);if(!moveSet(i,v-1)){this.value=String(i+1);this.blur()}}
   else if(e.key==="Escape"){this.value=String(i+1);this.blur()}
  };
  head.appendChild(numIn);
  var pnum=mk("span","pnum","\u00b6"+(set.para+1));pnum.title="Paragraph "+(set.para+1)+" of "+paraCount();
  head.appendChild(pnum);
  head.appendChild(chips);head.appendChild(acts);
  card.appendChild(head);
  if(i===openIdx)card.appendChild(setBody(set,i,chips));
  if(pasteIdx===i)card.appendChild(renderPaste(set,i));
  editor.appendChild(card);
 });
 var foot=mk("div","bar");
 foot.appendChild(btn("+ Add sentence",function(){SETS.push(blankSet());structural(SETS.length-1)},"","Add a new sentence at the end"));
 var cb=btn("Copy settings",function(){copyConfig(cb)},"","Copy the sentences and the default settings as code to paste over SETS and START_DEFAULTS at the top");
 foot.appendChild(cb);
 foot.appendChild(btn("Import sentences\u2026",function(){importOpen=!importOpen;importMsg=[];renderEditor()},importOpen?"add":"","Add many sentences at once from a block of text"));
 foot.appendChild(btn("Add colours\u2026",function(){coloursOpen=!coloursOpen;coloursMsg=[];renderEditor()},coloursOpen?"add":"","Add colours to your predefined set"));
 var expWrap=mk("div","exportmenu"),expPop=mk("div","exportpop"),expBtn=btn("Export Rolodex \u25bc",function(){},"exportbtn","Choose how to export the standalone Rolodex (no settings)");
 expBtn.setAttribute("aria-haspopup","menu");expBtn.setAttribute("aria-expanded","false");expPop.hidden=true;expPop.setAttribute("role","menu");
 function expClose(){expPop.hidden=true;expBtn.setAttribute("aria-expanded","false")}
 function expItem(label,desc,mode){var it=mk("button","",label);it.type="button";it.setAttribute("role","menuitem");it.appendChild(mk("small","",desc));it.onclick=function(e){e.stopPropagation();expClose();exportPlayer(expBtn,mode)};return it}
 expPop.appendChild(expItem("One file","Everything in a single rolodex.html file","single"));
 expPop.appendChild(expItem("Multiple files","rolodex.html, rolodex.css, rolodex.js and rolodex-config.js in one rolodex.zip","multiple"));
 expPop.onkeydown=function(e){if(e.key==="Escape"){expClose();expBtn.focus()}};
 expBtn.onclick=function(e){e.stopPropagation();var open=expPop.hidden;expPop.hidden=!open;expBtn.setAttribute("aria-expanded",String(open));if(open){var docClick=function(ev){if(!expWrap.contains(ev.target)){expClose();document.removeEventListener("click",docClick)}};document.addEventListener("click",docClick)}};
 expWrap.appendChild(expBtn);expWrap.appendChild(expPop);foot.appendChild(expWrap);
 editor.appendChild(foot);
 if(importOpen)editor.appendChild(renderImport());
 if(coloursOpen)editor.appendChild(renderColours());
 markPlaying();
}
/* ---------- paste one sentence's JSON onto a sentence ---------- */
var pasteIdx=-1,pasteText="",pastePara="above",pasteMsg="";
// accepts only one sentence object (the {...} code from a sentence's Copy button)
function parseOneSentence(text){
 var t=String(text||"").trim();
 if(!t)return {err:"Paste a sentence first: the {...} code from a sentence's Copy button."};
 t=t.replace(/^\s*(?:\/\/[^\n]*\r?\n)+/,"").trim();
 if(t.charAt(0)!=="{"||t.charAt(t.length-1)!=="}")return {err:"This box takes one sentence only: the {...} code from a sentence's Copy button. For several sentences use Import sentences\u2026"};
 var obj;try{obj=JSON.parse(t)}catch(e){return {err:"The JSON could not be read ("+e.message+")."}}
 if(!obj||typeof obj!=="object"||Array.isArray(obj))return {err:"That is not one sentence. For a list or a whole configuration use Import sentences\u2026"};
 if(obj.sets||obj.sentences)return {err:"That is a whole configuration or a list. Use Import sentences\u2026 for those; this box takes one sentence."};
 var c=cleanSet(obj);
 if(!c)return {err:"The pasted sentence has no usable text or flaps."};
 prepSet(c);
 return {set:c};
}
function applyPaste(set,i,replace){
 var r=parseOneSentence(pasteText);
 if(r.err){pasteMsg=r.err;renderEditor();return}
 var c=r.set,jp=typeof c.para==="number"?c.para:null;
 if(replace){c.para=set.para;SETS[i]=c;pasteIdx=-1;pasteText="";pasteMsg="";structural(i)}
 else{var at=i+1;c.para=paraForInsert(at,pastePara,jp);SETS.splice(at,0,c);if(pastePara==="new")splitParaAt(at);pasteIdx=-1;pasteText="";pasteMsg="";structural(at)}
}
function renderPaste(set,i){
 var card=mk("div","setbody paste");
 var head=mk("div","bar");head.style.marginTop="0";
 head.appendChild(mk("strong","","Paste one sentence"));
 head.appendChild(btn("Close",function(){pasteIdx=-1;pasteMsg="";renderEditor()}));
 card.appendChild(head);
 var ta=document.createElement("textarea");ta.rows=5;ta.spellcheck=false;ta.value=pasteText;
 ta.placeholder="Paste the {...} code from a sentence's Copy button";
 ta.oninput=function(){pasteText=this.value};
 card.appendChild(field("Sentence JSON (one sentence, as Copy gives it)",ta,true));
 var sel=document.createElement("select");
 [["above","Join the paragraph above (default)"],["below","Join the paragraph below"],["new","Start a new paragraph here"],["json","Use the paragraph in the pasted JSON"]].forEach(function(x){var o=document.createElement("option");o.value=x[0];o.textContent=x[1];sel.appendChild(o)});
 sel.value=pastePara;sel.onchange=function(){pastePara=this.value};
 card.appendChild(field("Paragraph of the pasted sentence (when inserting)",sel));
 var bar=mk("div","bar");bar.style.marginTop="0";
 bar.appendChild(btn("Insert after this sentence",function(){applyPaste(set,i,false)},"add","Add the pasted sentence as a new sentence straight after this one"));
 var armed=false,timer=0,rb=btn("Replace this sentence",function(){
  if(!armed){armed=true;rb.textContent="Click again to replace it";timer=setTimeout(function(){armed=false;rb.textContent="Replace this sentence"},4000);return}
  clearTimeout(timer);applyPaste(set,i,true);
 },"","Replace this sentence with the pasted one, keeping its place and paragraph");
 bar.appendChild(rb);
 card.appendChild(bar);
 pasteMsg.split("\n").forEach(function(t){if(t)card.appendChild(mk("p","syntax",t))});
 return card;
}

/* ---------- import a batch of sentences ---------- */
var importOpen=false,importText={text:"",json:""},importJson="",importWords="words",importRandom=false,importColourScope="flap",importUseSet=false,coloursOpen=false,coloursText="",coloursMsg=[],importMsg=[];
var IMPORT_EXAMPLE='# one sentence per line. "quotes" join words into one flap, words without quotes get a flap each\n'+
 '"***REMOVED***" "?" "it is a ***REMOVED***"\n'+
 '"Fast" "and" "simple" | hold=3000 gap=14\n'+
 '* card=#14746f color=#ffffff font=serif italic\n'+
 '"Lines under a star line share its settings"\n'+
 '"This one has its own colour" | card=#d9453b size=50';
var IMPORT_RANGE={size:[8,300],weight:[100,900],fw:[20,1600],fh:[20,600],start:[0,20000],fall:[100,10000],jiggle:[0,5000],stagger:[0,5000],hold:[0,60000],gap:[0,200]};
var IMPORT_ALIAS={colour:"color",ink:"color",bg:"card",background:"card",width:"fw",height:"fh",bounce:"jiggle",delay:"start",fontsize:"size",strikethrough:"strike"};
var importCtx=document.createElement("canvas").getContext("2d");
// any CSS colour (name, #rgb, rgb()) -> #rrggbb, or null if it is not a colour
function toHex(v){
 var probe="#010203",r,m;
 importCtx.fillStyle=probe;importCtx.fillStyle=String(v);r=importCtx.fillStyle;
 if(r===probe&&String(v).replace(/\s/g,"").toLowerCase()!==probe)return null;
 if(r.charAt(0)==="#")return r;
 m=r.match(/\d+(\.\d+)?/g);if(!m||m.length<3)return null;
 return "#"+m.slice(0,3).map(function(x){var h=Math.round(+x).toString(16);return h.length<2?"0"+h:h}).join("");
}
function toFont(v){
 if(/[;{}<>]/.test(v)||!v.trim())return null;
 var m={sans:SH,helvetica:SH,arial:SH,serif:SG,georgia:SG,mono:SM,monospace:SM,courier:SM,impact:FONTS[3][0],trebuchet:FONTS[4][0],verdana:FONTS[5][0],times:FONTS[6][0]};
 return m[v.trim().toLowerCase()]||v.trim();
}
function clampNum(key,n){var r=IMPORT_RANGE[key];return Math.max(r[0],Math.min(r[1],Math.round(n)))}
// "size=50 card=#d9453b italic font=\"Times New Roman\""  ->  {size:50, card:"#d9453b", italic:true, font:"Times New Roman, serif"...}
function parseSettings(str,ln,warn){
 var o={},re=/([A-Za-z]+)\s*[=:]\s*("[^"]*"|'[^']*'|[^\s]+)|([A-Za-z]+)/g,m,key,val,n,c,f;
 while((m=re.exec(str))){
  if(m[1]){key=m[1];val=m[2].replace(/^["']|["']$/g,"")}else{key=m[3];val=true}
  key=key.toLowerCase();key=IMPORT_ALIAS[key]||key;
  if(key==="bold"&&val===true){o.weight=700;continue}
  if(key==="normal"&&val===true){o.weight=400;o.italic=false;o.underline=false;o.strike=false;continue}
  if(key==="italic"){o.italic=val===true||!/^(0|no|false|off|normal)$/i.test(val);continue}
  if(key==="underline"){o.underline=val===true||!/^(0|no|false|off|normal)$/i.test(val);continue}
  if(key==="strike"){o.strike=val===true||!/^(0|no|false|off|normal)$/i.test(val);continue}
  if(key==="color"||key==="card"){
   c=val===true?null:toHex(val);
   if(c)o[key]=c;else warn.push("Line "+ln+": "+key+" needs a colour, skipped");
   continue;
  }
  if(key==="font"){
   f=val===true?null:toFont(val);
   if(f)o.font=f;else warn.push("Line "+ln+": font needs a name, skipped");
   continue;
  }
  if(key==="weight"&&/^(bold|normal)$/i.test(val)){o.weight=/^bold$/i.test(val)?700:400;continue}
  if(IMPORT_RANGE[key]){
   n=val===true?NaN:parseFloat(val);
   if(isFinite(n))o[key]=key==="weight"?Math.round(clampNum(key,n)/100)*100:clampNum(key,n);
   else warn.push("Line "+ln+": "+key+" needs a number, skipped");
   continue;
  }
  warn.push("Line "+ln+": unknown setting \""+key+"\", ignored");
 }
 return o;
}
// the first | that is not inside "quotes" splits the sentence from its settings
function splitLine(line){
 var inQ=false,p,ch;
 for(p=0;p<line.length;p++){
  ch=line.charAt(p);
  if(ch==="/"&&line.charAt(p+1)==='"'){p++;continue}
  if(ch==='"'){inQ=!inQ;continue}
  if(ch==="|"&&!inQ)return [line.slice(0,p),line.slice(p+1)];
 }
 return [line,""];
}
// one sentence from its words and settings
function buildSet(parts,o,random){
 var set={hold:DEFAULT.hold,gap:DEFAULT.gap,manual:{},flaps:[]};
 var st=o.stagger!==undefined?o.stagger:DEFAULT.stagger,refit=!!(o.font||o.size||o.weight||o.italic!==undefined);
 parts.forEach(function(t,j){set.flaps.push(newFlap(t));set.flaps[j].start=(o.start||0)+j*st});
 if(random)randomSet(set,{card:1,color:1,font:1,weight:1,italic:1,underline:1,strike:1,size:1,fw:1,fh:1});   // a random look; timing stays on the defaults
 set.flaps.forEach(function(f,j){
  ["size","font","weight","italic","underline","strike","color","card","fall","jiggle"].forEach(function(key){if(o[key]!==undefined){f[key]=o[key];f.manual[key]=true}});
  if(o.start!==undefined||o.stagger!==undefined)f.manual.start=true;
  if(refit&&o.fw===undefined)f.fw=defVal(f,"fw");
  if(refit&&o.fh===undefined)f.fh=defVal(f,"fh");
  if(o.fw!==undefined){f.fw=o.fw;f.manual.fw=true}
  if(o.fh!==undefined){f.fh=o.fh;f.manual.fh=true}
 });
 ["hold","gap"].forEach(function(key){if(o[key]!==undefined){set[key]=o[key];set.manual[key]=true}});
 set.text=serialize(set.flaps);
 return set;
}
// code made by "Copy settings" (or just the list of sentences): keep only what is valid
function cleanFlap(f){
 var o={},c;
 if(!f||typeof f!=="object"||typeof f.text!=="string"||!f.text)return null;
 o.text=f.text;
 ["size","weight","fw","fh","start","fall","jiggle","flapW","flapH"].forEach(function(k){if(typeof f[k]==="number"&&isFinite(f[k]))o[k]=f[k]});
 if(typeof f.font==="string"&&toFont(f.font))o.font=f.font;
 if(typeof f.italic==="boolean")o.italic=f.italic;
 if(typeof f.underline==="boolean")o.underline=f.underline;
 if(typeof f.strike==="boolean")o.strike=f.strike;
 ["color","card"].forEach(function(k){if(typeof f[k]==="string"&&(c=toHex(f[k])))o[k]=c});
 if(f.manual&&typeof f.manual==="object"){o.manual={};Object.keys(f.manual).forEach(function(k){if(f.manual[k]===true&&(NORM_KEYS.indexOf(k)>=0||k==="flapW"||k==="flapH"))o.manual[k]=true})}
 return o;
}
function cleanSet(s){
 if(!s||typeof s!=="object")return null;
 var o={flaps:[]};
 if(typeof s.hold==="number"&&isFinite(s.hold))o.hold=clampNum("hold",s.hold);
 if(typeof s.gap==="number"&&isFinite(s.gap))o.gap=clampNum("gap",s.gap);
 if(typeof s.para==="number"&&isFinite(s.para))o.para=Math.max(0,Math.round(s.para));
 if(typeof s.text==="string")o.text=s.text;
 if(Array.isArray(s.flaps))s.flaps.forEach(function(f){var c=cleanFlap(f);if(c)o.flaps.push(c)});
 if(!o.flaps.length){
  var pr=typeof s.text==="string"?parseSentence(s.text):[];
  if(!pr.length)return null;
  o.flaps=pr.map(function(t){return {text:t}});delete o.text;
 }
 if(s.manual&&typeof s.manual==="object"){o.manual={};["gap","hold"].forEach(function(k){if(s.manual[k]===true)o.manual[k]=true})}
 return o;
}
function cleanDefaults(d){
 var o={},c;
 if(!d||typeof d!=="object")return o;
 Object.keys(FACTORY).forEach(function(k){
  var v=d[k];
  if(k==="text"||v===undefined)return;
  if(typeof FACTORY[k]==="number"){if(typeof v==="number"&&isFinite(v))o[k]=v}
  else if(typeof FACTORY[k]==="boolean"){if(typeof v==="boolean")o[k]=v}
  else if(k==="font"){if(typeof v==="string"&&toFont(v))o[k]=v}
  else if(typeof v==="string"&&(c=toHex(v)))o[k]=c;
 });
 return o;
}
function cleanColours(list){
 if(!Array.isArray(list))return [];
 var out=[];
 list.slice(0,64).forEach(function(e){
  if(typeof e==="string"){var h=toHex(e);if(h)out.push({name:"",hex:h});return}
  if(!e||typeof e!=="object")return;
  var h=toHex(e.hex||e.code||e.color||e.colour||e.value||"");
  if(h)out.push({name:String(e.name||"").trim().slice(0,40),hex:h});
 });
 return out;
}
function cleanAssets(o){
 var out={};
 if(!o||typeof o!=="object")return out;
 Object.keys(o).forEach(function(k){if(/^[\w-]{1,60}$/.test(k)&&typeof o[k]==="string"&&/^data:image\//i.test(o[k])&&safeSrc(o[k]))out[k]=o[k]});
 return out;
}
// timing-schema sentences ({flaps:[{text,startMs,fallMs,jiggle}]}) -> ordinary sets the editor understands
function timingsToSets(list){
 return (list||[]).map(function(s){
  var flaps=(s.flaps||[]).map(function(f){
   var o={text:f.text};
   ["size","font","weight","italic","underline","strike","color","card","fw","fh"].forEach(function(k){if(f[k]!==undefined)o[k]=f[k]});
   if(typeof f.start==="number")o.start=f.start; else if(typeof f.startMs==="number")o.start=f.startMs;
   if(typeof f.fall==="number")o.fall=f.fall; else if(typeof f.fallMs==="number")o.fall=f.fallMs;
   if(typeof f.jiggle==="number")o.jiggle=f.jiggle;
   return o;
  });
  var set={flaps:flaps};
  if(typeof s.hold==="number")set.hold=s.hold; else if(typeof s.holdMs==="number")set.hold=s.holdMs;
  if(typeof s.gap==="number")set.gap=s.gap;
  if(typeof s.para==="number")set.para=s.para;
  set.text=flaps.map(function(f){return '"'+String(f.text).replace(/"/g,'/"')+'"'}).join(" ");
  return set;
 });
}
function parseConfigBlock(t,res){
  var re=/(?:^|\n)\s*var\s+(SETS|START_DEFAULTS|ASSETS|COLOURS|COLOUR_SCOPE)\s*=/g,m,marks=[],chunks={},a,d,as,cols,scp;
 try{
  if(/^\s*var\s/.test(t)){
   while((m=re.exec(t)))marks.push({name:m[1],from:m.index+m[0].length,at:m.index});
   marks.forEach(function(k,n){chunks[k.name]=t.slice(k.from,n+1<marks.length?marks[n+1].at:t.length).trim().replace(/;\s*$/,"")});
   if(!chunks.SETS)throw new Error("no var SETS");
   a=JSON.parse(chunks.SETS);
   if(chunks.START_DEFAULTS)d=JSON.parse(chunks.START_DEFAULTS);
   if(chunks.ASSETS)as=JSON.parse(chunks.ASSETS);
   if(chunks.COLOURS)cols=cleanColours(JSON.parse(chunks.COLOURS));
   if(chunks.COLOUR_SCOPE){try{scp=JSON.parse(chunks.COLOUR_SCOPE)}catch(e){scp=chunks.COLOUR_SCOPE.replace(/^["\']|["\']$/g,"")}if(["flap","sentence","paragraph"].indexOf(scp)<0)scp=null}
  }else a=JSON.parse(t);
 }catch(e){
  res.warn.push("The settings code could not be read ("+e.message+"). Paste it exactly as \"Copy settings\" made it.");return res;
 }
 if(!Array.isArray(a)){res.warn.push("The settings code has no list of sentences.");return res}
 if(a.some(function(s){return s.flaps&&s.flaps.some(function(f){return typeof f.startMs==="number"||typeof f.fallMs==="number"})}))a=timingsToSets(a);
 a.forEach(function(s,i){var c=cleanSet(s);if(c)res.sets.push(c);else res.warn.push("Sentence "+(i+1)+" in the code has no usable text, skipped")});
 if(d)res.defaults=cleanDefaults(d);
 if(as)res.assets=cleanAssets(as);
  if(cols)res.colours=cols;
  if(scp)res.colourScope=scp;
  return res;
}
function parseBatch(text){
 var res={sets:[],warn:[],defaults:null},t=text.trim(),shared={},paraIdx=0,prevBlank=true;
 if(!t)return res;
 var jt=t.replace(/^\s*(?:\/\/[^\n]*\r?\n)+/,"");   // leading // description lines (e.g. from sentence Copy) are ignored for JSON detection
 if(/^var\s+SETS\s*=/.test(jt)||(jt.charAt(0)==="["&&jt.charAt(jt.length-1)==="]"&&/^\[\s*[\[{]/.test(jt)))return parseConfigBlock(jt,res);
 if(jt.charAt(0)==="{"&&jt.charAt(jt.length-1)==="}"){   // JSON object: {"sets":[...]}, {"sentences":[...]} (audio timings), or one bare sentence {...}
  var obj=null,jerr=null;try{obj=JSON.parse(jt)}catch(e){jerr=e}
  if(obj&&Array.isArray(obj.sets))return parseConfigBlock(JSON.stringify(timingsToSets(obj.sets)),res);
  if(obj&&Array.isArray(obj.sentences))return parseConfigBlock(JSON.stringify(timingsToSets(obj.sentences)),res);
  if(obj&&Array.isArray(obj.flaps))return parseConfigBlock(JSON.stringify(timingsToSets([obj])),res);
  if(obj){res.warn.push("That JSON has no \"sets\", \"sentences\" list or flaps the Rolodex can use.");return res}
  if(jerr){res.warn.push("The JSON could not be read ("+jerr.message+"). Nothing was imported from it.");return res}
 }
 text.split(/\r?\n/).forEach(function(raw,idx){
  var ln=idx+1,line=raw.trim(),sp,sent,own,parts,plain=importWords==="plain";
  if(!line){if(!prevBlank)paraIdx++;prevBlank=true;return}
   prevBlank=false;
  if(plain){   // plain text: the whole line is literal (no comments, settings or quote grouping); commas split flaps
   parts=plainSplit(line).map(function(t){return t.replace(/\[(?=(icon|img|image):)/gi,"/[")});   // token-shaped brackets stay literal text
   own={};
  }else{
   if(line.charAt(0)==="#"||line.slice(0,2)==="//")return;
   if(line.charAt(0)==="*"){shared=parseSettings(line.slice(1),ln,res.warn);return}   // a star line replaces the shared settings; a lone * clears them
   sp=splitLine(line);sent=sp[0].trim();
   own=sp[1].trim()?parseSettings(sp[1],ln,res.warn):{};
   parts=parseSentence(sent);
   if(importWords==="line"&&sent.indexOf('"')<0&&parts.length>1)parts=[sent.replace(/\s+/g," ")];
  }
  if(!parts.length){res.warn.push("Line "+ln+": no words, skipped");return}
  parts.forEach(function(w){mediaParts(w).forEach(function(p){
   if(p.t==="icon"&&!iconDef(p.name))res.warn.push("Line "+ln+": unknown icon \""+p.name+"\" (see the list in the flap settings)");
   if(p.t==="img"&&!mediaRef(p.name))res.warn.push("Line "+ln+": image \""+p.name+"\" is not an allowed address");
  })});
  var builtSet=buildSet(parts,plain?{}:Object.assign({},shared,own),importRandom);builtSet.para=paraIdx;res.sets.push(builtSet);
 });
 return res;
}
function parseColourLines(text){
 var out={added:0,warn:[]},have={};
 COLOURS.forEach(function(c){have[c.hex.toLowerCase()]=1});
 String(text||"").split(/\r?\n/).forEach(function(raw,idx){
  var line=raw.trim();if(!line||(line.charAt(0)==="#"&&!/^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/.test(line)))return;
  var hex=null,name="";
  var m=line.match(/#[0-9a-fA-F]{6}\s*$|#[0-9a-fA-F]{3}\s*$/);
  if(m){hex=toHex(m[0].trim());name=line.slice(0,m.index).trim().replace(/[\s,:-]+$/,"").trim()}
  else{hex=toHex(line);name=hex?line:""}
  if(!hex){out.warn.push("Colours line "+(idx+1)+": no usable colour code, skipped");return}
  if(have[hex.toLowerCase()])return;
  have[hex.toLowerCase()]=1;COLOURS.push({name:name,hex:hex});out.added++;
 });
 return out;
}
function runImport(replace){
 var textVal=typeof importText==="object"?(importText.text||""):importText;
 var jsonVal=typeof importText==="object"?(importText.json||""):importJson;
 var textR=parseBatch(textVal);
 var jsonR=jsonVal?parseBatch(jsonVal):{sets:[],warn:[],defaults:null,assets:null,colours:null,colourScope:null};
 if(!replace&&SETS.length){   // appended imports: text continues the last paragraph then follows its blank lines; JSON starts new paragraphs after the last
  var base=typeof SETS[SETS.length-1].para==="number"?SETS[SETS.length-1].para:0;
  jsonR.sets.forEach(function(s){s.para=base+1+(typeof s.para==="number"?s.para:0)});
  textR.sets.forEach(function(s){s.para=base+(typeof s.para==="number"?s.para:0)});
 }
 var r={sets:jsonR.sets.concat(textR.sets),warn:[],defaults:jsonR.defaults||textR.defaults,assets:jsonR.assets||textR.assets,colours:(jsonR.colours&&jsonR.colours.length)?jsonR.colours:textR.colours,colourScope:jsonR.colourScope||textR.colourScope};
 jsonR.warn.forEach(function(w){r.warn.push("JSON: "+w)});
 textR.warn.forEach(function(w){r.warn.push("Text: "+w)});
 importMsg=r.warn.slice();
 if(!r.sets.length){if(!r.warn.length)importMsg.unshift("Nothing to import. Provide text and/or JSON.");renderEditor();return}
 if(r.assets){
  if(replace)Object.keys(ASSETS).forEach(function(k){delete ASSETS[k]});
  Object.keys(r.assets).forEach(function(k){
   if(!Object.prototype.hasOwnProperty.call(ASSETS,k))ASSETS[k]=r.assets[k];
   else if(ASSETS[k]!==r.assets[k])importMsg.push('The image "'+k+'" already exists with different content. The existing one was kept.');
  });
 }
 if(r.assets){mediaVer++;Object.keys(r.assets).forEach(function(k){delete IMGINFO["a:"+k]});}
 if(r.colours){COLOURS=r.colours}
 if(r.colourScope)COLOUR_SCOPE=r.colourScope;
 if(replace){SETS.length=0;if(r.defaults){Object.assign(DEFAULT,FACTORY,r.defaults)}}
 else if(r.defaults)importMsg.push("The default settings in the code were not applied. Use \"Replace all sentences\" to apply them too.");
 var scope=importColourScope||COLOUR_SCOPE;
 if(importUseSet){if(COLOURS.length)applySetColours(r.sets,scope);else importMsg.push("No predefined colours are set (Default settings), so imported colours were left as they were.")}
 else if(importRandom&&COLOURS.length)applySetColours(textR.sets,scope);
 var first=SETS.length,nFlaps=0;
 r.sets.forEach(function(s){prepSet(s);nFlaps+=s.flaps.length;SETS.push(s)});
 importMsg.unshift((replace?"Replaced everything with ":"Added ")+r.sets.length+" sentence"+(r.sets.length===1?"":"s")+" ("+nFlaps+" flap"+(nFlaps===1?"":"s")+").");
 // DO NOT clear importText/importJson/importColours - keep them so user can review
 structural(first);
}
function renderColours(){
 var card=mk("div","set open imp"),head=mk("div","sethead"),acts=mk("div","acts"),body=mk("div","setbody");
 head.style.cursor="default";
 head.appendChild(mk("strong",null,"Add colours"));
 acts.style.marginLeft="auto";
 acts.appendChild(btn("Close",function(){coloursOpen=false;coloursMsg=[];renderEditor()}));
 head.appendChild(acts);card.appendChild(head);
 var ta=document.createElement("textarea");
 ta.rows=4;ta.spellcheck=false;ta.value=coloursText||"";ta.placeholder="Mustard #F5C84B\n#14746F\nTomato";
 ta.oninput=function(){coloursText=this.value};
 body.appendChild(field("Colours to add \u2014 one per line (Name #HEX, or just #HEX)",ta,true));
 var bar=mk("div","bar");
 bar.appendChild(btn("Add these colours",function(){var cb=parseColourLines(coloursText);coloursMsg=cb.warn.slice();if(cb.added)coloursMsg.unshift("Added "+cb.added+" colour(s) to your set.");else if(!cb.warn.length)coloursMsg.unshift("Nothing to add: no usable colour lines.");renderDefaults();renderEditor()},"add"));
 body.appendChild(bar);
 coloursMsg.forEach(function(t){body.appendChild(mk("p","syntax",t))});
 card.appendChild(body);return card;
}
function renderImport(){
 var card=mk("div","set open imp"),head=mk("div","sethead"),acts=mk("div","acts"),body=mk("div","setbody");
 head.style.cursor="default";
 head.appendChild(mk("strong",null,"Import sentences"));
 acts.style.marginLeft="auto";
 acts.appendChild(btn("Close",function(){importOpen=false;importMsg=[];renderEditor()}));
 head.appendChild(acts);card.appendChild(head);
 // Text box
 body.appendChild(mk("p","syntax","Text import: one sentence per line. Quotes group words. | adds settings. * line = shared settings. # = note."));
 var taText=document.createElement("textarea");
 taText.rows=6;taText.spellcheck=false;taText.value=(typeof importText==="object"?importText.text:importText)||"";taText.placeholder="Paste or write sentences here (text mode)";
 taText.oninput=function(){importText=typeof importText==="object"?{...importText,text:this.value}:this.value};
 body.appendChild(field("Text import",taText,true));
 // JSON box
 body.appendChild(mk("p","syntax","JSON import: paste code from \"Copy settings\" (var SETS=...; var START_DEFAULTS=...; var COLOURS=...; var COLOUR_SCOPE=...) or an object with {sets:[...], sentences:[...], colours:[...], colourScope:\"flap|sentence|paragraph\"}. JSON imports first, then text."));
 var taJson=document.createElement("textarea");
 taJson.rows=6;taJson.spellcheck=false;taJson.value=importJson||"";taJson.placeholder="Paste JSON here (Copy-settings code or {sets:[...]} object)";
 taJson.oninput=function(){importJson=this.value;importText=typeof importText==="object"?{...importText,json:this.value}:{text:(typeof importText==="object"?importText.text:importText)||"",json:this.value}};
 body.appendChild(field("JSON import",taJson,true));
 // Options
 var opts=mk("div","grid"),sel=document.createElement("select");
 [["words","A flap for each word"],["line","The whole line in one flap"],["plain","Plain text: commas split flaps"]].forEach(function(x){var o=document.createElement("option");o.value=x[0];o.textContent=x[1];sel.appendChild(o)});
 sel.value=importWords;sel.onchange=function(){importWords=this.value};
 opts.appendChild(field("How each TEXT line becomes flaps",sel));
 var l=mk("label","fld check"),cb=document.createElement("input");
 cb.type="checkbox";cb.checked=importRandom;cb.onchange=function(){importRandom=this.checked};
 l.appendChild(cb);l.appendChild(document.createTextNode("Give every sentence a random look"));opts.appendChild(l);
 var l2=mk("label","fld check"),cb2=document.createElement("input");
 cb2.type="checkbox";cb2.checked=importUseSet;cb2.onchange=function(){importUseSet=this.checked};
 l2.appendChild(cb2);l2.appendChild(document.createTextNode("Use my predefined colours for this import"));opts.appendChild(l2);
 // Import scope override
 opts.appendChild(mk("div","gh","Import colour scope (overrides default for this import)"));
 opts.appendChild(scopeBoxes(importColourScope,function(v){importColourScope=v}));
 body.appendChild(opts);
 // Buttons
 var go=mk("div","bar");go.style.marginTop="0";
 go.appendChild(btn("Add to the end",function(){runImport(false)},"add"));
 var armed=false,timer=0,rb=btn("Replace all sentences",function(){
  if(!armed){armed=true;rb.textContent="Click again to replace everything";timer=setTimeout(function(){armed=false;rb.textContent="Replace all sentences"},4000);return}
  clearTimeout(timer);runImport(true);
 },"","Delete the current sentences and use these instead");
 go.appendChild(rb);body.appendChild(go);
 importMsg.forEach(function(t){body.appendChild(mk("p","syntax",t))});
 card.appendChild(body);return card;
}

function copySentenceJSON(b,set,i){
 var head=[
  "// Sentence "+(i+1)+": "+(set.text||set.flaps.map(function(f){return '"'+f.text.replace(/"/g,'/"')+'"'}).join(" ")),
  "// hold="+set.hold+"ms (time on view before the next sentence), gap="+set.gap+"px between flaps"+(typeof set.para==="number"?", paragraph "+(set.para+1):""),
  "// Flap fields: text=words on the flap, size=text px, font, weight, italic, underline, strike, color=text colour, card=flap colour, fw/fh=flap size in px (omitted=fit to text), start=ms after the sentence starts when the flap falls, fall=fall duration ms, jiggle=bounce ms (0=none)"
 ];
 var code=head.join("\n")+"\n"+JSON.stringify(clone(set),null,1);
 function done(){var o=b.textContent;b.textContent="Copied";setTimeout(function(){b.textContent=o},1200)}
 function fb(){var a=document.createElement("textarea");a.value=code;document.body.appendChild(a);a.select();try{document.execCommand("copy");done()}catch(e){}a.remove()}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code).then(done,fb);else fb();
}
var PLAYER_FACTORY="(function(global){\nfunction createRolodex(container,config){\nconfig=config||{};\nvar modeBtn=null,touchLastY=0;function markPlaying(){updateParaDots()}\nvar stageEl=document.createElement(\"div\");stageEl.className=\"stage\";stageEl.innerHTML='<div class=\"board\"><div class=\"rod\"></div></div>';container.appendChild(stageEl);\nvar SH=\"Helvetica Neue, Arial, sans-serif\", SG=\"Georgia, serif\", SM=\"Courier New, monospace\";\r\nvar SETS=config.sets||[];\r\nvar TILT=0;   // tilt of the board around the vertical axis. Negative: the right end comes toward you. Positive: the left end does.\r\nvar EYE=50;     // where you look from: 0 = left edge, 50 = straight in front of the middle, 100 = right edge\r\nvar HOLD=2600;  // default hold for new sentences\r\nvar GAP=10;     // default gap between flaps, px\r\nvar START_DEFAULTS=config.defaults||{}; // the default settings (\"Copy settings\" gives you this line too)\r\nvar STAGGER=450;// ms between flaps when new flaps are created by writing more words\r\nvar ASSETS=config.assets||{};\nvar COLOURS=config.colours||[];  // your predefined flap colours, added by you in Default settings (empty by default; \"Copy settings\" gives you this line too)\r\nvar COLOUR_SCOPE=\"flap\";  // how set colours are assigned by randomness/import: \"flap\" | \"sentence\" | \"paragraph\"\r\n/* ======================================================== */\r\n\r\nvar speed=1, token=0, k=1, maxH=0, curIdx=0, openIdx=-1, selFlap=-1, typeTimer=0, paused=false, loopOn=false, lastAll=true, dimAmt=85, anims=[], rows=[], fallen=[], ringN=0, ringsOn=true, hang=0, boardW=0,setK=[],setH=[],boardH=0,axisScale=1,maxSH=0,scrollMode=false,scrollPos=0,scrollTarget=0,scrollStarts=[],scrollTotal=0,scrollRows={},scrollRaf=0,scrollLastT=0,scrollIdleT=0,scrollWinSig=\"\",scrollScale=10,fullFall=true,offPaused=false,scrollAllowed=true,scrollFinishing=false,scrollFinishPos=0,scrollFinishIdx=0,pausedIntent=false,pausedEditIdx=-1;\r\nvar HANG=18;   // distance from the axis centre to the top edge of a flap when rings are on, px (the rod is 14px from its centre)\r\nvar RC=26;     // radius of the ring wire from the axis centre, px. The slot in the flap sits exactly there.\r\nvar RS=48, WIRE=5;   // line pieces per ring (drawn on canvas, not in the page), thickness of the wire in px\r\nvar CAM=900;    // distance from the eye to the board, px (the stage perspective)\r\nvar ringXs=[];  // x of every ring, from the left edge of the board\r\nvar stage=stageEl, board=stageEl.querySelector(\".board\"), rod=stageEl.querySelector(\".rod\"), editor=null;\r\nvar zoneEl=stage.parentElement;   // the sticky stage area: wheel/touch here scrubs in scroll mode\r\nrod.insertAdjacentHTML(\"afterbegin\",'<i class=\"rd t\"></i><i class=\"rd b\"></i>');\r\nvar cvBack=document.createElement(\"canvas\"), cvFront=document.createElement(\"canvas\");\r\ncvBack.className=cvFront.className=\"ringcv\";\r\nstage.insertBefore(cvBack,board);stage.appendChild(cvFront);\r\nvar meter=document.createElement(\"span\");\r\nmeter.style.cssText=\"position:absolute;visibility:hidden;white-space:nowrap\";\r\nboard.appendChild(meter);\r\nfunction div(c){var d=document.createElement(\"div\");d.className=c;return d}\r\n// a timer that stands still while paused\r\nfunction sleep(ms){return new Promise(function(res){\r\n var left=ms,last=performance.now();\r\n function tick(now){\r\n  if(!paused)left-=now-last;\r\n  last=now;\r\n  if(left<=0)res();else requestAnimationFrame(tick);\r\n }\r\n requestAnimationFrame(tick);\r\n})}\r\nvar pauseBtn=document.getElementById(\"pause\");\r\nfunction setPaused(p){\r\n paused=p;\r\n anims.forEach(function(a){try{if(p)a.pause();else a.play()}catch(e){}});\r\n Array.prototype.forEach.call(document.querySelectorAll(\"[data-pause]\"),function(b){b.textContent=p?\"Resume\":\"Pause\"});\r\n}\r\nfunction clone(o){return JSON.parse(JSON.stringify(o))}\r\nvar NORM_KEYS=[\"text\",\"size\",\"font\",\"weight\",\"italic\",\"underline\",\"strike\",\"color\",\"card\",\"fw\",\"fh\",\"start\",\"fall\",\"jiggle\"];\r\nvar FACTORY={text:\"\",size:44,font:SH,weight:700,italic:false,underline:false,strike:false,color:\"#f6f3ec\",card:\"#1c1c20\",fw:0,fh:0,start:0,fall:1500,jiggle:700,stagger:STAGGER,gap:GAP,hold:HOLD};\r\nvar DEFAULT=Object.assign({},FACTORY,START_DEFAULTS);   // the live default settings\r\ndelete DEFAULT.flapW;delete DEFAULT.flapH;   // older settings used % of the text size; flap size is now in px (0 = fit to the text when it is set)\r\n// manual = which values were set by hand. Values written in the config count as hand-set. Random and Default clear the mark.\r\n/* ---------- icons and images inside a flap ----------\r\n   A flap's text can hold [icon:name] and [img:name] next to ordinary words, e.g. \"[icon:star] Favourite\". They are drawn at the size of the text.\r\n   A flap that holds only icons / images fills the flap instead. Icons take the text colour. [img:name*2] makes one twice as big.\r\n   An image is the name of an uploaded image (ASSETS), a web address, or a file path. Only these forms are accepted, never raw markup. */\r\nvar CIRC=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0\";\r\nvar ICONS={   // \"f\" = solid shape, \"s\" = line drawing; every path is on a 24 x 24 grid\r\n star:[\"f\",\"M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.7L12 17.5l-5.9 3.3 1.3-6.7-4.9-4.6 6.6-.8z\"],\r\n heart:[\"f\",\"M12 20.7C5.2 15.8 3 12.4 3 9.1 3 6.3 5.1 4.3 7.6 4.3c1.7 0 3.3.9 4.4 2.5 1.1-1.6 2.7-2.5 4.4-2.5 2.5 0 4.6 2 4.6 4.8 0 3.3-2.2 6.7-9 11.6z\"],\r\n bolt:[\"f\",\"M13.5 2L4.5 13.5h6.2L9.5 22l9-11.5h-6.2z\"],\r\n moon:[\"f\",\"M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z\"],\r\n play:[\"f\",\"M7 4.5v15l13-7.5z\"],\r\n pause:[\"f\",\"M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z\"],\r\n check:[\"s\",\"M4.5 12.5l5 5 10-11\"],\r\n cross:[\"s\",\"M5.5 5.5l13 13M18.5 5.5l-13 13\"],\r\n plus:[\"s\",\"M12 4.5v15M4.5 12h15\"],\r\n minus:[\"s\",\"M4.5 12h15\"],\r\n \"arrow-right\":[\"s\",\"M4 12h15M13 6l6 6-6 6\"],\r\n \"arrow-left\":[\"s\",\"M20 12H5M11 6l-6 6 6 6\"],\r\n \"arrow-up\":[\"s\",\"M12 20V5M6 11l6-6 6 6\"],\r\n \"arrow-down\":[\"s\",\"M12 4v15M6 13l6 6 6-6\"],\r\n help:[\"s\",CIRC,\"M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.1 1-1.1 1.8\",\"M12 16.6h.01\"],\r\n info:[\"s\",CIRC,\"M12 11v5.5\",\"M12 7.8h.01\"],\r\n warning:[\"s\",\"M12 3.5l9.5 17h-19z\",\"M12 10v5\",\"M12 17.8h.01\"],\r\n sun:[\"s\",\"M16 12a4 4 0 1 0-8 0a4 4 0 1 0 8 0\",\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"],\r\n globe:[\"s\",CIRC,\"M3 12h18\",\"M12 3c2.8 2.6 4.2 5.6 4.2 9s-1.4 6.4-4.2 9c-2.8-2.6-4.2-5.6-4.2-9S9.2 5.6 12 3z\"],\r\n smile:[\"s\",CIRC,\"M8.5 14.5c1 1.5 2.2 2.2 3.5 2.2s2.5-.7 3.5-2.2\",\"M9 9.5h.01\",\"M15 9.5h.01\"],\n laugh:[\"s\",CIRC,\"M7.5 10.2c.8-1.1 1.7-1.1 2.5 0M14 10.2c.8-1.1 1.7-1.1 2.5 0\",\"M8 13.5h8c0 2.8-1.8 4.5-4 4.5s-4-1.7-4-4.5z\",\"M9.8 16.1c.6.8 1.4 1.2 2.2 1.2s1.6-.4 2.2-1.2\"],\n sad:[\"s\",CIRC,\"M9 9.5h.01\",\"M15 9.5h.01\",\"M8.5 17c1-1.8 2.2-2.7 3.5-2.7s2.5.9 3.5 2.7\",\"M17.6 9.2c.7 1 1.1 1.6 1.1 2.3a1.1 1.1 0 1 1-2.2 0c0-.7.4-1.3 1.1-2.3z\"],\r\n clock:[\"s\",CIRC,\"M12 7v5l3.5 2\"],\r\n home:[\"s\",\"M3.5 11L12 3.5l8.5 7.5\",\"M5.5 9.5v11h4.5v-6h4v6h4.5v-11\"],\r\n mail:[\"s\",\"M3 6h18v12H3z\",\"M3.5 7l8.5 6.5L20.5 7\"],\r\n search:[\"s\",\"M16.5 10.5a6 6 0 1 0-12 0a6 6 0 1 0 12 0\",\"M15 15l5.5 5.5\"],\r\n lock:[\"s\",\"M5.5 11h13v9.5h-13z\",\"M8.5 11V8a3.5 3.5 0 0 1 7 0v3\"],\r\n user:[\"s\",\"M15.5 8a3.5 3.5 0 1 0-7 0a3.5 3.5 0 1 0 7 0\",\"M4.5 20.5c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5\"],\r\n bell:[\"s\",\"M6 17v-6a6 6 0 0 1 12 0v6l1.5 2h-15z\",\"M10 21.5h4\"],\r\n camera:[\"s\",\"M3 8h4l1.5-2.5h7L17 8h4v12H3z\",\"M16 14a4 4 0 1 0-8 0a4 4 0 1 0 8 0\"],\r\n bookmark:[\"s\",\"M6 3.5h12v17.5l-6-4.5-6 4.5z\"],\r\n flag:[\"s\",\"M5.5 21V4\",\"M5.5 4.5h12l-2.5 4 2.5 4h-12\"],\r\n eye:[\"s\",\"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z\",\"M15 12a3 3 0 1 0-6 0a3 3 0 1 0 6 0\"],\r\n pin:[\"s\",\"M12 21.5s-6.5-6-6.5-11.5a6.5 6.5 0 0 1 13 0c0 5.5-6.5 11.5-6.5 11.5z\",\"M14.5 10a2.5 2.5 0 1 0-5 0a2.5 2.5 0 1 0 5 0\"],\r\n chat:[\"s\",\"M4 5h16v11h-9.5L6 20v-4H4z\"],\r\n code:[\"s\",\"M8 7l-5 5 5 5\",\"M16 7l5 5-5 5\"],\r\n window:[\"s\",\"M3 5h18v14H3z\",\"M3 9.5h18\"],\r\n image:[\"s\",\"M3 5h18v14H3z\",\"M3 16.5l5-5 4 4 3-3 6 5\",\"M9.5 9.2a1.2 1.2 0 1 0-2.4 0a1.2 1.2 0 1 0 2.4 0\"]\r\n};\r\nvar SVGNS=\"http://www.w3.org/2000/svg\",INLINE_EM=1.2,MAX_SIDE=640;\r\nvar MEDIA_TEST=/\\[(icon|img|image):/i,STYLE_TEST=/\\[(?:\\/?(?:b|i|u|s|color|size|font)(?::[^\\]]+)?)\\]/i,IMGINFO={},mediaVer=0,mediaTimer=0;\r\nfunction iconDef(name){var k=String(name).trim().toLowerCase().replace(/\\s+/g,\"-\");return Object.prototype.hasOwnProperty.call(ICONS,k)?ICONS[k]:null}\r\n// a web address (https), an embedded image, or a plain file path. Anything else (javascript:, blob:, markup...) is refused.\r\nfunction safeSrc(s){\r\n s=String(s).trim();\r\n if(/^data:image\\/(png|jpe?g|gif|webp|avif|bmp|svg\\+xml)[;,]/i.test(s))return s;\r\n if(/^https?:\\/\\//i.test(s))return s;\r\n if(/^[a-z][a-z0-9+.-]*:/i.test(s)||/^\\/\\//.test(s)||/[<>\"'`\\\\\\s]/.test(s))return \"\";\r\n return s;\r\n}\r\nfunction mediaRef(name){\r\n if(Object.prototype.hasOwnProperty.call(ASSETS,name))return {key:\"a:\"+name,src:ASSETS[name]};\r\n var s=safeSrc(name);return s?{key:\"u:\"+s,src:s}:null;\r\n}\r\n// aspect of an SVG from its viewBox: browsers report wildly different natural sizes for a viewBox-only SVG\r\n// (300x70, 300x150, 0x0...), so the viewBox ratio is the only reliable one. Data URLs only; 0 = unknown.\r\nfunction svgAspect(src){\r\n var s=String(src||\"\"),m;\r\n if(!/^data:image\\/svg\\+xml/i.test(s))return 0;\r\n if(/;base64,/.test(s)){try{s=atob(s.slice(s.indexOf(\",\")+1))}catch(e){return 0}}\r\n else{try{s=decodeURIComponent(s.slice(s.indexOf(\",\")+1))}catch(e){return 0}}\r\n m=s.match(/<svg[^>]*\\bviewBox\\s*=\\s*[\"']?\\s*([-\\d.]+)[\\s,]+([-\\d.]+)[\\s,]+([-\\d.]+)[\\s,]+([-\\d.]+)/i);\r\n if(!m)return 0;\r\n var w=parseFloat(m[3]),h=parseFloat(m[4]);\r\n return w>0&&h>0?w/h:0;\r\n}\r\nfunction imgInfo(ref){\r\n var i=IMGINFO[ref.key];if(i)return i;\r\n i=IMGINFO[ref.key]={w:1,h:1,ok:false,done:false};\r\n var im=new Image();\r\n im.onload=function(){i.w=im.naturalWidth||1;i.h=im.naturalHeight||1;var a=svgAspect(ref.src);if(a){if(im.naturalWidth)i.h=Math.max(1,Math.round(im.naturalWidth/a));else{i.w=Math.round(a*100);i.h=100}}i.ok=true;i.done=true;mediaReady()};\r\n im.onerror=function(){i.done=true;mediaReady()};\r\n im.src=ref.src;return i;\r\n}\r\n// an image finished loading: flaps whose size is \"fit to the content\" are fitted again, and the board is redrawn\r\nfunction mediaReady(){\r\n clearTimeout(mediaTimer);\r\n mediaTimer=setTimeout(function(){\r\n  mediaVer++;\r\n  SETS.forEach(function(s){s.flaps.forEach(function(f){\r\n   if(!MEDIA_TEST.test(f.text))return;\r\n   if(!f.manual.fw&&DEFAULT.fw<=0)f.fw=defVal(f,\"fw\");\r\n   if(!f.manual.fh&&DEFAULT.fh<=0)f.fh=defVal(f,\"fh\");\r\n  })});\r\n  Array.prototype.forEach.call(document.querySelectorAll(\".chip\"),function(c){if(c.__f)fillChip(c,c.__f)});\r\n  refreshRows();\r\n },40);\r\n}\r\n// \"a [icon:star] b [img:logo*2]\" -> [{t:\"text\"},{t:\"icon\",name,mult},...]\r\nfunction mediaParts(text){\r\n var out=[],last=0,m,mm,name,mult,stack=[],re=/\\/[\\[\\]]|\\[(icon|img|image):([^\\]]+)\\]|\\[\\/(b|i|u|s|color|size|font)\\]|\\[(b|i|u|s|color|size|font)(?::([^\\]]+))?\\]/gi;\r\n function eff(){var s={},u=false,st=false;stack.forEach(function(e){Object.keys(e.o).forEach(function(k){if(k!==\"_u\"&&k!==\"_s\")s[k]=e.o[k]});if(e.o._u)u=true;if(e.o._s)st=true});if(u||st)s.textDecoration=((u?\"underline \":\"\")+(st?\"line-through\":\"\")).trim();return s}\r\n function pushText(str){if(str)out.push({t:\"text\",s:str,style:eff()})}\r\n while((m=re.exec(text))){\r\n  if(m[0].charAt(0)===\"/\"){pushText(text.slice(last,m.index));pushText(m[0].charAt(1));last=m.index+2;continue}   // /[ and /] are literal brackets\r\n  pushText(text.slice(last,m.index));\r\n  if(m[1]){\r\n   name=m[2].trim();mult=1;mm=name.match(/^(.*?)\\s*\\*\\s*(\\d+(?:\\.\\d+)?)$/);\r\n   if(mm){name=mm[1];mult=Math.max(.2,Math.min(10,parseFloat(mm[2])))}\r\n   out.push({t:m[1].toLowerCase()===\"icon\"?\"icon\":\"img\",name:name,mult:mult,style:eff()});\r\n  }else if(m[3]){\r\n   var tag=m[3].toLowerCase(),i;\r\n   for(i=stack.length-1;i>=0;i--)if(stack[i].tag===tag){stack.length=i;break}\r\n  }else{\r\n   var tag2=m[4].toLowerCase(),val=(m[5]||\"\").trim(),o={},sv;\r\n   if(tag2===\"b\")o.fontWeight=\"900\";\r\n   else if(tag2===\"i\")o.fontStyle=\"italic\";\r\n   else if(tag2===\"u\")o._u=true;\r\n   else if(tag2===\"s\")o._s=true;\r\n   else if(tag2===\"color\"&&val&&!/[\"';{}<>]|url\\s*\\(|expression/i.test(val))o.color=val;\r\n   else if(tag2===\"size\"&&(sv=val.match(/^(\\d+(?:\\.\\d+)?)%?$/)))o.fontSize=Math.max(50,Math.min(300,parseFloat(sv[1])))+\"%\";\r\n   else if(tag2===\"font\"&&/^[a-zA-Z0-9 ,.'-]+$/.test(val))o.fontFamily=val;\r\n   stack.push({tag:tag2,o:o});\r\n  }\r\n  last=m.index+m[0].length;\r\n }\r\n pushText(text.slice(last));\r\n return out;\r\n}\r\nfunction isMediaOnly(ps){var any=false,i;for(i=0;i<ps.length;i++){if(ps[i].t===\"text\"){if(ps[i].s.trim())return false}else any=true}return any}\r\nfunction iconSvg(def,em){\r\n var svg=document.createElementNS(SVGNS,\"svg\"),fill=def[0]===\"f\",i,pa;\r\n svg.setAttribute(\"viewBox\",\"0 0 24 24\");svg.setAttribute(\"aria-hidden\",\"true\");svg.setAttribute(\"class\",\"mx ic\");\r\n svg.style.width=svg.style.height=em+\"em\";\r\n svg.setAttribute(\"fill\",fill?\"currentColor\":\"none\");svg.setAttribute(\"stroke\",\"currentColor\");\r\n svg.setAttribute(\"stroke-width\",fill?\"1.2\":\"2\");svg.setAttribute(\"stroke-linecap\",\"round\");svg.setAttribute(\"stroke-linejoin\",\"round\");\r\n for(i=1;i<def.length;i++){pa=document.createElementNS(SVGNS,\"path\");pa.setAttribute(\"d\",def[i]);svg.appendChild(pa)}\r\n return svg;\r\n}\r\n// one icon or image. When only measuring, an empty box of the same size stands in for it.\r\nfunction mediaEl(p,measure){\r\n var h=INLINE_EM*p.mult,w=h,def=null,ref=null,info=null,e,broken=false;\r\n if(p.t===\"icon\"){def=iconDef(p.name);if(!def)broken=true}\r\n else{ref=mediaRef(p.name);if(!ref)broken=true;else{info=imgInfo(ref);if(info.ok)w=h*info.w/info.h;else if(info.done)broken=true}}\r\n if(measure||(!broken&&p.t===\"img\"&&!info.done)){e=document.createElement(\"span\");e.className=\"mx\";e.style.width=w+\"em\";e.style.height=h+\"em\";return e}\r\n if(broken){e=iconSvg(ICONS.image,h);e.style.opacity=\".45\";return e}\r\n if(p.t===\"icon\")return iconSvg(def,h);\r\n e=document.createElement(\"img\");e.className=\"mx\";e.src=ref.src;e.alt=p.name;e.draggable=false;\r\n e.style.width=w+\"em\";e.style.height=h+\"em\";return e;\r\n}\r\n// put a flap's text (with its icons and images) into an element\r\nfunction fillContent(el,text,measure){\r\n text=text||\" \";\r\n if(!MEDIA_TEST.test(text)&&!STYLE_TEST.test(text)){el.textContent=text.replace(/\\/([\\[\\]])/g,\"$1\");el.classList.remove(\"mo\");el.__ck=\"\";return}\r\n var key=(measure?\"m\":\"r\")+\"\\u0001\"+mediaVer+\"\\u0001\"+text,ps,mo;\r\n if(el.__ck===key)return;\r\n el.__ck=key;el.textContent=\"\";\r\n ps=mediaParts(text);mo=isMediaOnly(ps);el.classList.toggle(\"mo\",mo);\r\n ps.forEach(function(p){\r\n  var node;\r\n  if(p.t===\"text\"){if(mo&&!p.s.trim())return;node=document.createTextNode(p.s)}\r\n  else node=mediaEl(p,measure);\r\n  var st=p.style;\r\n  if(st&&Object.keys(st).length){\r\n   var sp=document.createElement(\"span\");\r\n   Object.keys(st).forEach(function(k){sp.style[k]=st[k];if(sp.style[k]===\"\")sp.style.removeProperty(k)});\r\n   sp.appendChild(node);el.appendChild(sp);\r\n  }else el.appendChild(node);\r\n });\r\n}\r\n// names of the images that the sentences actually use (only those are saved by \"Copy settings\")\r\nfunction usedAssets(){\r\n var out={};\r\n SETS.forEach(function(s){s.flaps.forEach(function(f){mediaParts(f.text).forEach(function(p){if(p.t===\"img\"&&Object.prototype.hasOwnProperty.call(ASSETS,p.name))out[p.name]=ASSETS[p.name]})})});\r\n return out;\r\n}\r\nfunction uniqueAssetName(file){\r\n var base=String(file||\"image\").replace(/\\.[^.]*$/,\"\").toLowerCase().replace(/[^a-z0-9_-]+/g,\"-\").replace(/^-+|-+$/g,\"\").slice(0,40)||\"image\",n=base,i=2;\r\n while(Object.prototype.hasOwnProperty.call(ASSETS,n))n=base+\"-\"+(i++);\r\n return n;\r\n}\r\nvar lastCsp=\"\";\r\ndocument.addEventListener(\"securitypolicyviolation\",function(e){lastCsp=e.blockedURI||e.violatedDirective||\"blocked\"});\r\n// load an address once to see whether it really shows: cb(true) or cb(false, reason in plain words)\r\nfunction testImage(src,cb){\r\n var im=new Image();lastCsp=\"\";\r\n im.onload=function(){cb(true)};\r\n im.onerror=function(){setTimeout(function(){\r\n  cb(false,lastCsp\r\n   ?\"This page is not allowed to show pictures from other websites, so web addresses cannot work here. Upload the picture from your computer instead. (In the downloadable project folder, web addresses work.)\"\r\n   :\"That image could not be loaded. Check the address, or the website may not let other pages use its pictures. You can save the picture and upload it instead.\");\r\n },60)};\r\n im.src=src;\r\n}\r\n// an image picked in the editor: made smaller if it is big, then kept inside the settings as text\r\nfunction addImageFile(file,done){\r\n if(!/^image\\//.test(file.type)){done(null,\"That file is not an image.\");return}\r\n var rd=new FileReader();\r\n rd.onerror=function(){done(null,\"The file could not be read.\")};\r\n rd.onload=function(){\r\n  var url=String(rd.result),im=new Image(),name;\r\n  im.onerror=function(){done(null,\"That image could not be opened.\")};\r\n  im.onload=function(){\r\n   var cv,c,s,w,h,jpg=/jpe?g/.test(file.type),out;\r\n   if(/svg/.test(file.type)){\r\n    if(url.length>400000){done(null,\"That SVG is too large (limit about 400 KB).\");return}\r\n    out=url;w=im.naturalWidth||100;h=im.naturalHeight||100;var sAsp=svgAspect(url);if(sAsp){w=Math.round(sAsp*100);h=100}   // viewBox ratio, not the browser's natural size (see svgAspect)\r\n   }else{\r\n    s=Math.min(1,MAX_SIDE/Math.max(im.naturalWidth,im.naturalHeight,1));\r\n    w=Math.max(1,Math.round(im.naturalWidth*s));h=Math.max(1,Math.round(im.naturalHeight*s));\r\n    cv=document.createElement(\"canvas\");cv.width=w;cv.height=h;c=cv.getContext(\"2d\");\r\n    if(jpg){c.fillStyle=\"#ffffff\";c.fillRect(0,0,w,h)}\r\n    c.drawImage(im,0,0,w,h);\r\n    out=jpg?cv.toDataURL(\"image/jpeg\",.86):cv.toDataURL(\"image/webp\",.86);\r\n    if(!jpg&&out.indexOf(\"data:image/webp\")!==0)out=cv.toDataURL(\"image/png\");\r\n   }\r\n   name=uniqueAssetName(file.name);ASSETS[name]=out;\r\n   IMGINFO[\"a:\"+name]={w:w,h:h,ok:true,done:true};\r\n   done(name);\r\n  };\r\n  im.src=url;\r\n };\r\n rd.readAsDataURL(file);\r\n}\r\n\r\nfunction norm(f){\r\n // older settings: flap size was a % of the size fitted to the text. Turn it into px once.\r\n if(f.flapW!==undefined||f.flapH!==undefined){\r\n  var ft=fitBox(f);\r\n  if(f.fw===undefined&&f.flapW!==undefined)f.fw=Math.round(ft.w*f.flapW/100);\r\n  if(f.fh===undefined&&f.flapH!==undefined)f.fh=Math.round(ft.h*f.flapH/100);\r\n  if(f.manual){if(f.manual.flapW)f.manual.fw=true;if(f.manual.flapH)f.manual.fh=true}\r\n  delete f.flapW;delete f.flapH;\r\n  if(f.manual){delete f.manual.flapW;delete f.manual.flapH}\r\n }\r\n if(!f.manual){f.manual={};NORM_KEYS.forEach(function(k){if(k!==\"text\"&&f[k]!==undefined)f.manual[k]=true})}\r\n NORM_KEYS.forEach(function(k){if(f[k]===undefined)f[k]=defVal(f,k,0)});\r\n}\r\n// the flap size that fits the text at its current text size and font: width = text + padding, height = 2.6 x text size\r\nfunction fitBox(f){return {w:Math.round(cardWidth(f,1)),h:Math.round(f.size*2.6)}}\r\n// the default value of one setting for one flap. Flap width / height: the default if one is set, otherwise fitted to the text.\r\nfunction defVal(f,k,j){\r\n if(k===\"start\")return j*DEFAULT.stagger;\r\n if(k===\"fw\"||k===\"fh\")return DEFAULT[k]>0?DEFAULT[k]:fitBox(f)[k===\"fw\"?\"w\":\"h\"];\r\n return DEFAULT[k];\r\n}\r\nfunction newFlap(text){var f={manual:{}};NORM_KEYS.forEach(function(k){if(k!==\"fw\"&&k!==\"fh\")f[k]=DEFAULT[k]});f.text=text;f.fw=defVal(f,\"fw\");f.fh=defVal(f,\"fh\");return f}\r\n// \"a b\" c d  ->  [\"a b\",\"c\",\"d\"]   (quotes group words, /\" is a literal quote)\r\nfunction parseSentence(str){\r\n var out=[],cur=\"\",inQ=false,p,ch;\r\n function push(){cur=cur.trim();if(cur)out.push(cur);cur=\"\"}\r\n for(p=0;p<str.length;p++){\r\n  ch=str[p];\r\n  if(ch===\"/\"&&str[p+1]==='\"'){cur+='\"';p++;continue}\r\n  if(ch==='\"'){push();inQ=!inQ;continue}\r\n  if(!inQ&&/\\s/.test(ch)){push();continue}\r\n  cur+=ch;\r\n }\r\n push();return out;\r\n}\r\n// plain text lines: a comma ends a flap, a double comma is a literal comma. Everything else is kept as written.\r\nfunction plainSplit(str){\r\n var out=[],cur=\"\",p,ch;\r\n function push(){cur=cur.replace(/\\s+/g,\" \").trim();if(cur)out.push(cur);cur=\"\"}\r\n for(p=0;p<str.length;p++){\r\n  ch=str[p];\r\n  if(ch===\",\"&&str[p+1]===\",\"){cur+=\",\";p++;continue}\r\n  if(ch===\",\"){push();continue}\r\n  cur+=ch;\r\n }\r\n push();return out;\r\n}\r\nfunction serialize(flaps){return flaps.map(function(f){return '\"'+f.text.replace(/\"/g,'/\"')+'\"'}).join(\" \")}\r\n// new list of flaps for the written parts; flaps that are still there keep their style\r\nfunction reconcile(old,parts){\r\n var n=old.length,m=parts.length,L=[],i,j;\r\n for(i=0;i<=n;i++){L.push([]);for(j=0;j<=m;j++)L[i].push(0)}\r\n for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)L[i][j]=old[i].text===parts[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);\r\n var out=[],go=[],gn=[];\r\n function flush(){\r\n  if(go.length===1&&gn.length>1){   // one flap cut into pieces: share its width in proportion to each piece's text\r\n   var o=go[0],used=0,tot=0,totalW=o.fw,fits=gn.map(function(t){var tf=clone(o);tf.text=t;return cardWidth(tf,1)});\r\n   fits.forEach(function(w){tot+=w});\r\n   gn.forEach(function(t,x){\r\n    var wf=x<gn.length-1?Math.max(20,Math.round(totalW*fits[x]/tot)):Math.max(20,totalW-used);used+=wf;\r\n    var c=x?clone(o):o;c.text=t;c.fw=wf;\r\n    if(x){c.start=out[out.length-1].start+DEFAULT.stagger;delete c.manual.start;if(!o.manual.fw)delete c.manual.fw}\r\n    out.push(c);\r\n   });\r\n  }else if(go.length>1&&gn.length===1){   // pieces joined into one flap: the widths add up, first piece keeps its style\r\n   var m=go[0],sum=0;go.forEach(function(g){sum+=g.fw});\r\n   m.text=gn[0];m.fw=sum;if(!go.every(function(g){return g.manual&&g.manual.fw}))delete m.manual.fw;\r\n   out.push(m);\r\n  }else{\r\n   gn.forEach(function(t,x){\r\n    if(go[x]){var p=go[x];p.text=t;if(!p.manual.fw)p.fw=defVal(p,\"fw\");out.push(p)}\r\n    else{var tp=out.length?out[out.length-1]:old[0],c=tp?clone(tp):newFlap(t);c.text=t;if(tp){c.start=tp.start+DEFAULT.stagger;delete c.manual.start;delete c.manual.fw;delete c.manual.fh;c.fw=defVal(c,\"fw\");c.fh=defVal(c,\"fh\")}out.push(c)}\r\n   });\r\n  }\r\n  go=[];gn=[];\r\n }\r\n i=0;j=0;\r\n while(i<n&&j<m){\r\n  if(old[i].text===parts[j]&&L[i][j]===L[i+1][j+1]+1){flush();out.push(old[i]);i++;j++}\r\n  else if(L[i+1][j]>=L[i][j+1])go.push(old[i++]);\r\n  else gn.push(parts[j++]);\r\n }\r\n while(i<n)go.push(old[i++]);while(j<m)gn.push(parts[j++]);\r\n flush();return out;\r\n}\r\nfunction prepSet(set){\r\n set.flaps.forEach(norm);\r\n if(!set.manual){set.manual={};[\"gap\",\"hold\"].forEach(function(k){if(set[k]!==undefined)set.manual[k]=true})}\r\n if(set.gap===undefined)set.gap=DEFAULT.gap;if(set.hold===undefined)set.hold=DEFAULT.hold;\r\n if(typeof set.text!==\"string\")set.text=serialize(set.flaps);\r\n else{var pr=parseSentence(set.text);if(pr.length)set.flaps=reconcile(set.flaps,pr)}\r\n}\r\nSETS.forEach(prepSet);\r\nfunction styleText(el,f,px){\r\n el.style.fontFamily=f.font;el.style.fontWeight=f.weight;el.style.fontStyle=f.italic?\"italic\":\"normal\";\r\n el.style.textDecoration=(f.underline?\"underline \":\"\")+(f.strike?\"line-through\":\"\");\r\n el.style.fontSize=px+\"px\";el.style.color=f.color;\r\n}\r\nfunction cardWidth(f,scale){\r\n styleText(meter,f,f.size*scale);fillContent(meter,f.text,true);\r\n return Math.ceil(meter.offsetWidth)+f.size*scale*.9;\r\n}\r\n// size of the flap itself: its own width and height, not tied to the text size\r\nfunction dims(f,scale){return {w:f.fw*scale,h:f.fh*scale}}\r\n// the text size to draw: the chosen size, made smaller only when the text would not fit inside the flap\r\nfunction fitPx(f,d,scale){\r\n var px=f.size*scale,pad=Math.min(.9*d.h/2.6,d.w*.3);   // side padding follows the flap, not the text size, so a bigger text size never makes the text smaller\r\n fillContent(meter,f.text,true);\r\n if(meter.classList.contains(\"mo\")){   // only icons / images: they fill the flap (a margin of 2% all round) instead of following the text size\r\n  styleText(meter,f,100);\r\n  if(meter.offsetWidth>0&&meter.offsetHeight>0)return Math.max(4,100*Math.min(d.w*.96/meter.offsetWidth,d.h*.96/meter.offsetHeight));\r\n  return px;\r\n }\r\n styleText(meter,f,px);\r\n var tw=meter.offsetWidth,th=meter.offsetHeight,sc=1;\r\n if(tw>0)sc=Math.min(sc,(d.w-pad)/tw);\r\n if(th>0)sc=Math.min(sc,d.h*.8/th);\r\n return px*Math.max(.05,sc);\r\n}\r\n/* ---------- board ---------- */\r\nfunction applySizes(){\r\n rows.forEach(function(r){\r\n  r.el.style.paddingTop=((maxSH||maxH*k)+hang)+\"px\";   // every row hangs from the same rod line, whatever its own scale\r\n  r.slots.forEach(function(s){\r\n   var d=dims(s.f,setK[r.i]||1);\r\n   styleText(s.txt,s.f,fitPx(s.f,d,setK[r.i]||1));\r\n   s.el.style.height=d.h+\"px\";\r\n   s.el.style.width=d.w+\"px\";\r\n   s.el.style.margin=\"0 \"+(r.set.gap/2*(setK[r.i]||1))+\"px\";\r\n  });\r\n });\r\n if(ringsOn)rows.forEach(placeHoles);\r\n}\r\n// the slot each ring passes through, on both faces of a flap, at the height of the ring wire\r\nfunction placeHoles(r){\r\n r.slots.forEach(function(s){\r\n  Array.prototype.forEach.call(s.el.querySelectorAll(\".hole\"),function(h){h.remove()});\r\n  var l=s.el.offsetLeft,w=s.el.offsetWidth;\r\n  ringXs.forEach(function(x){\r\n   var rel=x-l;\r\n   if(rel<10||rel>w-10)return;\r\n   [[\"front\",s.front],[\"back\",s.back]].forEach(function(pair){\r\n    var h=document.createElement(\"i\");h.className=\"hole \"+pair[0];h.style.left=rel+\"px\";h.style.width=Math.max(4,13*axisScale)+\"px\";h.style.height=Math.max(3,8*axisScale)+\"px\";h.style.marginLeft=(-Math.max(4,13*axisScale)/2)+\"px\";var ht=Math.max(1,(RC-HANG)*axisScale-4);if(pair[0]===\"front\")h.style.top=ht+\"px\";else h.style.bottom=ht+\"px\";\r\n    pair[1].insertBefore(h,pair[1].firstChild);\r\n   });\r\n  });\r\n });\r\n}\r\nfunction layout(){\r\n board.appendChild(rod);\r\n board.style.transform=\"rotateY(\"+TILT+\"deg)\";\r\n stage.style.perspectiveOrigin=EYE+\"% 10%\";\r\n var widest=0;maxH=0;setK=[];setH=[];\r\n SETS.forEach(function(set,i){\r\n  var t=0,mh=0;set.flaps.forEach(function(f){var d=dims(f,1);t+=d.w+set.gap;mh=Math.max(mh,d.h)});\r\n  setH[i]=mh;maxH=Math.max(maxH,mh);widest=Math.max(widest,Math.min(t,window.innerWidth-48-(paraDotsOn?128:0)));\r\n  setK[i]=Math.min(1,(window.innerWidth-48-(paraDotsOn?128:0))/Math.max(1,t));\r\n });\r\n k=1;\r\n // the angle swings one end toward you and makes it bigger: shrink every sentence by the same extra factor until both ends of the axis stay on screen\r\n var avail=(document.documentElement.clientWidth-16)/2;\r\n while(k>.12&&extent(Math.ceil(widest*k)+36)>avail)k*=.97;\r\n SETS.forEach(function(set,i){setK[i]*=k});\r\n maxSH=0;var minSH=1e9;SETS.forEach(function(set,i){var sh=setH[i]*setK[i];maxSH=Math.max(maxSH,sh);minSH=Math.min(minSH,sh)});\r\n boardW=Math.ceil(widest*k);\r\n axisScale=Math.max(.15,Math.min(k,.5*minSH/(ringsOn?28:16)));\r\n hang=ringsOn?HANG*axisScale:0;\r\n board.style.setProperty(\"--hang\",hang+\"px\");\r\n board.style.setProperty(\"--rest\",ringsOn?\"186deg\":\"180deg\");   // with rings the flaps lean back a little while they wait\r\n board.classList.toggle(\"rings\",ringsOn);\r\n board.style.width=boardW+\"px\";\r\n boardH=2*maxSH+hang;board.style.height=boardH+\"px\";\r\n rod.classList.toggle(\"classic\",!ringsOn);\r\n rod.style.height=((ringsOn?28:16)*axisScale)+\"px\";\r\n rod.style.setProperty(\"--rr\",((ringsOn?14:8)*axisScale)+\"px\");\r\n rod.style.left=(-((ringsOn?18:12)*axisScale))+\"px\";\r\n rod.style.right=(-((ringsOn?18:12)*axisScale))+\"px\";\r\n rod.style.top=(maxSH-(ringsOn?14:8)*axisScale)+\"px\";\r\n // follow the angle: the shadow of the rod slides with the light\r\n rod.style.setProperty(\"--shx\",(-TILT*.1).toFixed(1)+\"px\");\r\n // the end that comes toward you gets taller too: leave room for it above and below\r\n var Tr=TILT*Math.PI/180,zn=Math.abs((boardW/2+18)*Math.sin(Tr)),mag=CAM/Math.max(200,CAM-zn);\r\n stage.style.margin=Math.round(Math.max(0,(mag-1)*boardH/2))+\"px 0\";\r\n buildRings();\r\n applySizes();\r\n}\r\n// how far from the middle of the page the axis (with its end balls) reaches once it is turned and seen in perspective\r\nfunction extent(W){\r\n var T=TILT*Math.PI/180,ex=(EYE/100-.5)*W,m=0;\r\n [-1,1].forEach(function(sd){var x=sd*(W/2+22),xw=x*Math.cos(T),zw=-x*Math.sin(T),d=Math.max(200,CAM-zw);m=Math.max(m,Math.abs(ex+(xw-ex)*CAM/d))});\r\n return m;\r\n}\r\n// rings: about one every 75px along the whole axis, the first and last close to the ends\r\nfunction buildRings(){\r\n var n=ringsOn?Math.max(6,Math.min(18,Math.round(boardW/75)+1)):0,ex=(ringsOn?18:12)*axisScale,rodW=boardW+2*ex;\r\n ringN=n;ringXs=[];\r\n  for(var j=0;j<n;j++)ringXs.push(-ex+(8+84*j/(n-1))/100*rodW);\r\n drawRings();\r\n}\r\nfunction sizeCanvas(c,x0,y0,w,h){\r\n var d=window.devicePixelRatio||1,x;\r\n c.style.left=x0+\"px\";c.style.top=y0+\"px\";c.style.width=w+\"px\";c.style.height=h+\"px\";\r\n c.width=Math.max(1,Math.round(w*d));c.height=Math.max(1,Math.round(h*d));\r\n x=c.getContext(\"2d\");x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);x.lineCap=\"round\";return x;\r\n}\r\nfunction mixHex(a,b,t){\r\n var r=[1,3,5].map(function(o){var x=parseInt(a.substr(o,2),16),y=parseInt(b.substr(o,2),16);return Math.round(x+(y-x)*t)});\r\n return \"rgb(\"+r[0]+\",\"+r[1]+\",\"+r[2]+\")\";\r\n}\r\n// Everything on the axis is placed in the board's own 3D frame, turned by the tilt and seen through the same perspective as the board,\r\n// then drawn on two flat canvases. Every ring is a circle of radius RC around the axis, standing across it: the half behind the axis\r\n// goes under the board, the half in front over it. Each end ball is a real sphere whose centre lies on the axis line just past the rod end:\r\n// it moves, grows and shrinks with the tilt like the rod does, and the rod runs into it.\r\nfunction drawRings(){\r\n var H=boardH||2*maxH*k+hang,T=TILT*Math.PI/180,cT=Math.cos(T),sT=Math.sin(T),ox=EYE/100*boardW,oy=.1*H,q,m,bb={x0:0,y0:0,x1:boardW,y1:H};\r\n function proj(x,y,z){\r\n  var xr=x*cT+z*sT,zr=-x*sT+z*cT,s=CAM/Math.max(200,CAM-zr);\r\n  return {x:ox+(boardW/2+xr-ox)*s,y:oy+(H/2+y-oy)*s,s:s};\r\n }\r\n function grow(x,y,r){bb.x0=Math.min(bb.x0,x-r);bb.x1=Math.max(bb.x1,x+r);bb.y0=Math.min(bb.y0,y-r);bb.y1=Math.max(bb.y1,y+r)}\r\n var ay=-hang/2;   // the axis, relative to the middle of the board\r\n // the loops of wire\r\n var loops=[];\r\n if(ringsOn&&ringN)for(q=0;q<ringN;q++){\r\n  var bx=ringXs[q]-boardW/2,pts=[];\r\n  for(m=0;m<=RS;m++){\r\n   var am=m/RS*2*Math.PI,pp=proj(bx,ay-RC*axisScale*Math.cos(am),RC*axisScale*Math.sin(am));\r\n   pts.push(pp);grow(pp.x,pp.y,WIRE*axisScale*pp.s);\r\n  }\r\n  loops.push(pts);\r\n }\r\n // the balls: one on each end of the axis. The rod runs into the sphere, so the sphere is cut where the rod's own surface meets it.\r\n var rodR=(ringsOn?14:8)*axisScale,ballR=(ringsOn?20:11)*axisScale,endX=(ringsOn?18:12)*axisScale,cd=Math.sqrt(ballR*ballR-rodR*rodR),balls=[];\r\n [-1,1].forEach(function(sd){\r\n  var xc=(sd<0?-endX:boardW+endX)-boardW/2,c=proj(xc,ay,0),ct=proj(xc-sd*cd,ay,0),r=ballR*c.s;\r\n  var dx=ct.x-c.x,dy=ct.y-c.y,dl=Math.sqrt(dx*dx+dy*dy)||1;\r\n  balls.push({c:c,r:r,ix:dx/dl,iy:dy/dl,ct:ct});grow(c.x,c.y,r+6);\r\n });\r\n var x0=Math.floor(bb.x0)-6,y0=Math.floor(bb.y0)-6,cw=Math.ceil(bb.x1-bb.x0)+12,ch=Math.ceil(bb.y1-bb.y0)+12;\r\n var cb=sizeCanvas(cvBack,x0,y0,cw,ch),cf=sizeCanvas(cvFront,x0,y0,cw,ch);\r\n loops.forEach(function(pts){\r\n  [[2,\"#2c2f35\",1],[1,\"#aab0b8\",.72],[0,\"#ffffff\",.26]].forEach(function(pass){\r\n   for(m=0;m<RS;m++){\r\n    var sa=Math.sin((m+.5)/RS*2*Math.PI),d=Math.max(0,Math.min(1,.5-.5*sa))*.5;\r\n    var ctx=sa>0?cf:cb,a=pts[m],b=pts[m+1];\r\n    ctx.strokeStyle=mixHex(pass[1],\"#080a0e\",d);\r\n    ctx.globalAlpha=pass[0]===0?.85:1;\r\n    ctx.lineWidth=WIRE*axisScale*(a.s+b.s)/2*pass[2];\r\n    ctx.beginPath();ctx.moveTo(a.x-x0,a.y-y0);ctx.lineTo(b.x-x0,b.y-y0);ctx.stroke();\r\n   }\r\n  });\r\n });\r\n cb.globalAlpha=1;cf.globalAlpha=1;\r\n balls.forEach(function(bl){\r\n  var cx=bl.c.x-x0,cy=bl.c.y-y0,px=-bl.iy,py=bl.ix,tx=bl.ct.x-x0,ty=bl.ct.y-y0,B=bl.r*4,dpr=window.devicePixelRatio||1,g;\r\n  cf.save();\r\n  // keep only the side of the sphere that faces away from the rod: beyond the line where the rod's surface meets it\r\n  cf.beginPath();\r\n  cf.moveTo(tx+px*B,ty+py*B);cf.lineTo(tx-px*B,ty-py*B);cf.lineTo(tx-px*B-bl.ix*B,ty-py*B-bl.iy*B);cf.lineTo(tx+px*B-bl.ix*B,ty+py*B-bl.iy*B);cf.closePath();cf.clip();\r\n  g=cf.createRadialGradient(cx-.3*bl.r,cy-.4*bl.r,0,cx-.3*bl.r,cy-.4*bl.r,1.9*bl.r);\r\n  g.addColorStop(0,\"#ffffff\");g.addColorStop(.28,\"#d4d7dc\");g.addColorStop(.65,\"#8b8f96\");g.addColorStop(1,\"#555860\");\r\n  cf.fillStyle=g;cf.shadowColor=\"rgba(0,0,0,.4)\";cf.shadowBlur=4*dpr;cf.shadowOffsetY=2*dpr;\r\n  cf.beginPath();cf.arc(cx,cy,bl.r,0,2*Math.PI);cf.fill();\r\n  // where the rod goes into the ball the sphere is shaded, so the two read as one piece\r\n  cf.shadowColor=\"transparent\";\r\n  g=cf.createLinearGradient(tx,ty,tx-bl.ix*bl.r*.7,ty-bl.iy*bl.r*.7);\r\n  g.addColorStop(0,\"rgba(18,20,26,.42)\");g.addColorStop(1,\"rgba(18,20,26,0)\");\r\n  cf.fillStyle=g;cf.beginPath();cf.arc(cx,cy,bl.r,0,2*Math.PI);cf.fill();\r\n  cf.restore();\r\n });\r\n}\r\n\r\n// live update of what is already on the board (text, colours, size...)\r\nfunction refreshRows(){\r\n rows.forEach(function(r){r.slots.forEach(function(s){fillContent(s.txt,s.f.text);s.el.style.setProperty(\"--c\",s.f.card)})});\r\n layout();\r\n}\r\n\r\n// a set of flaps standing up above the axis, back side to us. \"behind\" = placed under that row, hidden until the flaps in front of it fall away\r\nfunction buildRow(i,behind,still){\r\n var el=div(\"row\");\r\n var list=SETS[i].flaps.map(function(f){\r\n  var slot=div(\"slot\"),flap=div(\"flap\"),front=div(\"face front\"),back=div(\"face back\"),shade=div(\"shade\"),veil=div(\"veil\");\r\n  slot.style.setProperty(\"--c\",f.card);\r\n  var t=document.createElement(\"span\");fillContent(t,f.text);front.appendChild(t);front.appendChild(shade);front.appendChild(veil);\r\n  flap.appendChild(front);flap.appendChild(back);slot.appendChild(flap);el.appendChild(slot);\r\n  return {f:f,el:slot,flap:flap,front:front,back:back,shade:shade,veil:veil,txt:t};\r\n });\r\n board.insertBefore(el,behind||rod);\r\n var r={el:el,slots:list,i:i,set:SETS[i]};rows.push(r);\r\n applySizes();\r\n var rm=window.matchMedia&&window.matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\r\n if(!scrollMode&&!still)list.forEach(function(s){\r\n  var eb=s.back.animate([{opacity:0},{opacity:1}],{duration:900*speed,easing:\"cubic-bezier(0.42,0,0.58,1)\"});s.enterB=eb;anims.push(eb);eb.finished.catch(function(){}).then(function(){anims=anims.filter(function(x){return x!==eb})});\r\n  if(!rm){var ea=s.flap.animate([{transform:\"rotateX(\"+(ringsOn?210:204)+\"deg)\"},{transform:\"rotateX(\"+(ringsOn?186:180)+\"deg)\"}],{duration:900*speed,easing:\"cubic-bezier(0.23,1,0.32,1)\"});s.enter=ea;anims.push(ea);ea.finished.catch(function(){}).then(function(){anims=anims.filter(function(x){return x!==ea})})}\r\n });\r\n return r;\r\n}\r\nfunction fadeRow(r){rows=rows.filter(function(x){return x!==r});var a=r.el.animate([{opacity:1},{opacity:0}],{duration:1700*speed,easing:\"linear\",fill:\"forwards\"});anims.push(a);a.finished.catch(function(){}).then(function(){try{r.el.remove()}catch(e){}anims=anims.filter(function(x){return x!==a})})}\r\n// earlier fallen sentences are veiled in grey; the latest one stays as it is. Strength comes from the slider.\r\nfunction applyDim(){\r\n var a=dimAmt/100*.8;\r\n fallen.forEach(function(r,x){\r\n  var depth=fallen.length-x,v=depth===1?a*.85:a;   // counted from the sentence now falling: earlier ones start dimming with its first flap\r\n  r.slots.forEach(function(sl){sl.veil.style.opacity=v});\r\n });\r\n}\r\n\r\nasync function fall(s){\r\n var fl=Math.max(50,s.f.fall), jg=Math.max(0,s.f.jiggle), total=fl+jg, p=fl/total;\r\n var frames,rest=ringsOn?186:180;\r\n if(jg>0){\r\n  var r=1-p;\r\n  frames=[\r\n   {transform:\"rotateX(\"+rest+\"deg)\",easing:\"cubic-bezier(.4,0,.8,.55)\",offset:0},\r\n   {transform:\"rotateX(0deg)\",easing:\"ease-out\",offset:p},\r\n   {transform:\"rotateX(12deg)\",easing:\"ease-in\",offset:p+.3*r},\r\n   {transform:\"rotateX(0deg)\",easing:\"ease-out\",offset:p+.6*r},\r\n   {transform:\"rotateX(3deg)\",easing:\"ease-in\",offset:p+.8*r},\r\n   {transform:\"rotateX(0deg)\",offset:1}\r\n  ];\r\n }else{\r\n  frames=[{transform:\"rotateX(\"+rest+\"deg)\",easing:\"cubic-bezier(.4,0,.8,.55)\"},{transform:\"rotateX(0deg)\"}];\r\n }\r\n if(s.enter){try{s.enter.cancel()}catch(e){}anims=anims.filter(function(x){return x!==s.enter})}if(s.enterB){try{s.enterB.cancel()}catch(e){}anims=anims.filter(function(x){return x!==s.enterB})}\r\n var D=total*speed;\r\n var a=s.flap.animate(frames,{duration:D,fill:\"both\"});\r\n var b=fullFall?null:s.shade.animate([{opacity:.75},{opacity:0,offset:p},{opacity:0}],{duration:D,fill:\"both\"});\r\n var c=fullFall?null:s.front.animate([{opacity:0},{opacity:0,offset:p*.55},{opacity:1,offset:p},{opacity:1}],{duration:D});\r\n anims.push(a);if(b)anims.push(b);if(c)anims.push(c);\r\n await a.finished.catch(function(){});\r\n try{a.commitStyles();a.cancel();b.cancel();c.cancel()}catch(e){}   // keep the landed look as plain styles\r\n anims=anims.filter(function(x){return x!==a&&x!==b&&x!==c});\r\n}\r\n\r\n// paused editing: the board is rebuilt statically, the edited sentence already fallen and completely still.\r\n// Nothing plays again until the user presses play (pausedIntent).\r\nfunction posePaused(i){\r\n var idx=typeof i===\"number\"&&i>=0&&i<SETS.length?i:(curIdx>=0&&curIdx<SETS.length?curIdx:0);\r\n token++;\r\n anims.forEach(function(a){try{a.cancel()}catch(e){}});anims=[];\r\n rows.forEach(function(r){r.el.remove()});rows=[];fallen=[];scrollRows={};scrollWinSig=\"\";\r\n layout();\r\n var r=buildRow(idx,null,true);\r\n r.slots.forEach(function(s){s.flap.style.transform=\"rotateX(0deg)\";s.front.style.opacity=1;s.back.style.opacity=1;s.shade.style.opacity=0;s.veil.style.opacity=0});\r\n fallen=[r];curIdx=idx;pausedEditIdx=idx;\r\n setPaused(true);markPlaying();\r\n}\r\n// a hand-back from scrubbing while paused: keep the rows exactly as they were posed, frozen\r\nfunction freezeScrollRows(i){\r\n token++;\r\n anims.forEach(function(a){try{a.cancel()}catch(e){}});anims=[];\r\n rows=Object.keys(scrollRows).map(function(k){return scrollRows[k]});\r\n scrollRows={};scrollWinSig=\"\";\r\n curIdx=typeof i===\"number\"&&i>=0&&i<SETS.length?i:curIdx;\r\n pausedEditIdx=curIdx;\r\n setPaused(true);markPlaying();\r\n}\r\nfunction cyclePaused(from,keep){if(keep)freezeScrollRows(from);else posePaused(from)}\r\n\r\n// from = first sentence to play. all = go on through the following sentences (Replay all); otherwise just that sentence.\r\n// Three sentences always wait, standing behind each other above the axis. The last three that fell stay on view\r\n// (the latest in front, the two before it dimmed); anything older fades away. Without \"Loop sentences\" the\r\n// last sentence simply stays down when it has landed.\r\nasync function cycle(from,all,keep){\r\n if(scrollMode&&!keep){recomputeScroll();poseScroll(true);return}   // scroll mode owns the board; structural changes just re-pose it\r\n if(pausedIntent){cyclePaused(from,keep);return}   // paused: edits and hand-backs only re-pose the board, frozen\r\n var my=++token;\r\n lastAll=!!all;\r\n setPaused(false);\r\n var i=typeof from===\"number\"&&from>=0&&from<SETS.length?from:0;\r\n var cur,queue=[];\r\n if(keep&&scrollRows[i]){\r\n  // seamless handoff after a paragraph-dot roll: adopt the rows the roll posed instead of rebuilding them (no vanish/reappear)\r\n  cur=scrollRows[i];\r\n  [i+1,i+2].forEach(function(k){if(scrollRows[k])queue.push(scrollRows[k])});\r\n  fallen=[i-3,i-2,i-1].map(function(k){return scrollRows[k]}).filter(Boolean);\r\n  var adopted=fallen.concat([cur],queue);\r\n  Object.keys(scrollRows).forEach(function(k){var r=scrollRows[k];if(adopted.indexOf(r)<0){r.el.remove();rows=rows.filter(function(x){return x!==r})}});\r\n  adopted.forEach(function(r){r.el.style.opacity=\"\";r.slots.forEach(function(s){s.veil.style.transition=\"\";s.back.style.opacity=\"\";s.front.style.opacity=\"\";s.shade.style.opacity=\"\"})});\r\n  rows=adopted.slice();scrollRows={};scrollWinSig=\"\";\r\n }else{\r\n  if(rows.length){await Promise.all(rows.map(function(r){var a=r.el.animate([{opacity:1},{opacity:0}],{duration:250*speed,easing:\"cubic-bezier(0.23,1,0.32,1)\",fill:\"forwards\"});anims.push(a);return a.finished.catch(function(){})}));if(my!==token)return;anims=[]}\r\n  rows.forEach(function(r){r.el.remove()});rows=[];fallen=[];\r\n  cur=buildRow(i);\r\n }\r\n function enqueue(){   // another sentence behind the farthest one standing\r\n  var far=queue.length?queue[queue.length-1]:cur;\r\n  if(!(loopOn||(all&&far.i<SETS.length-1)))return false;\r\n  queue.push(buildRow((far.i+1)%SETS.length,far.el));\r\n  return true;\r\n }\r\n while(queue.length<2&&enqueue());\r\n await sleep(900*speed);\r\n while(my===token){\r\n  curIdx=cur.i;markPlaying();\r\n  enqueue();    // a replacement is already waiting behind the others while this one falls\r\n    await Promise.all(cur.slots.map(function(s){\r\n   return sleep(s.f.start*speed).then(function(){return my===token&&fall(s)}).then(function(){if(s===cur.slots[0])applyDim()});   // earlier sentences start dimming once this sentence's first flap has landed\r\n  }));\r\n  if(my!==token)return;\r\n  // landed: in front of the older fallen ones, behind the sets still standing. Fallen sets never move.\r\n  board.insertBefore(cur.el,queue.length?queue[queue.length-1].el:rod);\r\n  fallen.push(cur);\r\n  while(fallen.length>3)fadeRow(fallen.shift());\r\n  if(!queue.length)return;          // finished: everything stays down\r\n  var hold=cur.set.hold;\r\n  cur=queue.shift();\r\n  await sleep(hold*speed);\r\n }\r\n}\r\n\r\n/* ---------- scroll mode: progress-driven playback (wheel/touch scrub while allowed; 5s idle finishes the sentence and hands back to the normal roll) ---------- */\r\nfunction recomputeScroll(){\r\n scrollStarts=[];scrollTotal=0;\r\n SETS.forEach(function(s){scrollStarts.push(scrollTotal);var m=0;s.flaps.forEach(function(f){m=Math.max(m,f.start+f.fall)});scrollTotal+=m});   // no hold dead travel while scrubbing\r\n if(scrollTotal>0){scrollPos=Math.max(0,Math.min(scrollTotal,scrollPos));scrollTarget=scrollPos}\r\n}\r\nfunction scrollAngle(u,f){\r\n return (ringsOn?186:180)*(1-u);   // straight rest->0 while scrubbing: no bounce dead travel\r\n}\r\nfunction poseScroll(force){\r\n if(!scrollTotal||!SETS.length)return;\r\n var N=SETS.length,frac=Math.min(scrollTotal,Math.max(0,scrollPos)),ci=0;\r\n while(ci<N-1&&frac>=scrollStarts[ci+1])ci++;\r\n var curAbs=ci,spanCi=(ci+1<N?scrollStarts[ci+1]:scrollTotal)-scrollStarts[ci],frac01=Math.min(1,Math.max(0,(frac-scrollStarts[ci])/Math.max(1,spanCi)));\r\n function extStart(k){return scrollStarts[k]}\r\n var want=[],k;\r\n for(k=Math.max(0,curAbs-4);k<=Math.min(N-1,curAbs+2);k++)want.push(k);\r\n var sig=want.map(function(k){return k+\":\"+SETS[k].flaps.length}).join(\",\");\r\n if(force||sig!==scrollWinSig){\r\n  scrollWinSig=sig;\r\n  Object.keys(scrollRows).forEach(function(kk){var k2=+kk;if(want.indexOf(k2)<0||scrollRows[k2].slots.length!==SETS[k2].flaps.length){var r=scrollRows[k2];r.el.remove();rows=rows.filter(function(x){return x!==r});delete scrollRows[k2]}});\r\n  want.forEach(function(k2){if(!scrollRows[k2]){scrollRows[k2]=buildRow(k2);scrollRows[k2].slots.forEach(function(s){s.veil.style.transition=\"none\"})}});\r\n  [curAbs-4,curAbs-3,curAbs-2,curAbs-1,curAbs+2,curAbs+1,curAbs].forEach(function(k2){if(scrollRows[k2])board.insertBefore(scrollRows[k2].el,rod)});\r\n }\r\n var aDim=dimAmt/100*.8,curRowL=scrollRows[curAbs],curLanded=false;\r\n if(curRowL){var ff0=curRowL.slots[0].f;curLanded=(scrollPos-extStart(curAbs))>=ff0.start+ff0.fall}\r\n Object.keys(scrollRows).forEach(function(kk){\r\n  var k2=+kk,r=scrollRows[k2],local=scrollPos-extStart(k2);\r\n  r.el.style.opacity=k2===curAbs-4?(1-frac01).toFixed(3):\"\";\r\n  var depth=k2<curAbs?curAbs-k2-(curLanded?0:1):-1;   // dimming shifts only after the current sentence's first flap has landed   // counted from the sentence now falling, as in applyDim\r\n  r.slots.forEach(function(s){\r\n   var f=s.f,u=f.fall>0?Math.min(1,Math.max(0,(local-f.start)/f.fall)):(local>=f.start?1:0);\r\n   s.flap.style.transform=\"rotateX(\"+scrollAngle(u,f)+\"deg)\";\r\n   s.shade.style.opacity=fullFall?0:(0.75*(1-u)).toFixed(3);\r\n   s.front.style.opacity=fullFall?1:u<.55?0:u<1?((u-.55)/.45).toFixed(3):1;\r\n   if(k2===curAbs+2)s.back.style.opacity=(.35+.65*frac01).toFixed(3);\r\n   s.veil.style.opacity=depth<=0?0:depth===1?aDim*.85:aDim;\r\n  });\r\n });\r\n if(curAbs!==curIdx){curIdx=curAbs;markPlaying()}\r\n}\r\n// idle hand-back: finish the sentence being scrubbed, then return to the normal roll at the next sentence (or immediately if already standing at a sentence start)\r\nfunction scrollBoundary(){\r\n if(!scrollStarts.length)return {pos:scrollPos,idx:curIdx};\r\n var i=0;while(i<SETS.length-1&&scrollPos>=scrollStarts[i+1])i++;\r\n if(scrollPos<=scrollStarts[i]+0.5)return {pos:scrollStarts[i],idx:i};\r\n return {pos:i+1<SETS.length?scrollStarts[i+1]:scrollTotal,idx:i+1<SETS.length?i+1:SETS.length-1};\r\n}\r\nfunction startScrollFinish(){var b=scrollBoundary();scrollFinishPos=b.pos;scrollFinishIdx=b.idx;scrollFinishing=true}\r\nfunction scrollLoop(ts){\r\n if(!scrollMode||offPaused){scrollRaf=0;return}\r\n var dt=Math.min(100,ts-(scrollLastT||ts));scrollLastT=ts;\r\n var handOff=false;\r\n if(scrollFinishing){   // transport runs even while paused: the hand-back lands frozen instead of rolling on\r\n  scrollTarget=Math.min(scrollFinishPos,scrollTarget+dt/speed);\r\n  if(scrollTarget>=scrollFinishPos)handOff=true;\r\n }else if(ts-scrollIdleT>5000&&scrollPos<scrollTotal-0.5){   // at the very end there is nothing to finish: stay landed\r\n  startScrollFinish();\r\n  if(scrollFinishPos<=scrollPos+0.5)handOff=true;\r\n }\r\n scrollPos=scrollTarget;   // direct: pose follows scroll input on the very next frame, no lag\r\n if(handOff){scrollFinishing=false;scrollTarget=scrollPos=scrollFinishPos;curIdx=scrollFinishIdx;poseScroll(true);setScrollMode(false,true);return}\r\n poseScroll();\r\n scrollRaf=requestAnimationFrame(scrollLoop);\r\n}\r\nfunction applyScrollDelta(d){\r\n scrollFinishing=false;   // touching the scroll again cancels the idle hand-back\r\n if(rollAnim){cancelAnimationFrame(rollAnim);rollAnim=0}\r\n if(scrollTotal<=0)return;\r\n scrollTarget+=d;\r\n if(scrollTarget>=scrollTotal||scrollTarget<0){scrollTarget=((scrollTarget%scrollTotal)+scrollTotal)%scrollTotal;scrollPos=scrollTarget}   // past either end wraps, keeping the excess (forward: restart at beginning; backward: rewind from the end)\r\n scrollIdleT=performance.now();\r\n}\r\nfunction setScrollMode(on,keep){\r\n scrollMode=on;zoneEl.classList.toggle(\"scrolling\",on);\r\n if(on){\r\n  recomputeScroll();\r\n  scrollPos=scrollTarget=scrollStarts.length&&curIdx<SETS.length?scrollStarts[curIdx]:0;\r\n  scrollFinishing=false;scrollIdleT=performance.now();scrollLastT=0;token++;\r\n  rows.forEach(function(r){r.el.remove()});rows=[];fallen=[];scrollRows={};scrollWinSig=\"\";\r\n  poseScroll(true);\r\n  cancelAnimationFrame(scrollRaf);scrollRaf=requestAnimationFrame(scrollLoop);\r\n }else{\r\n  scrollFinishing=false;cancelAnimationFrame(scrollRaf);scrollRaf=0;if(!keep)scrollRows={};\r\n  cycle(curIdx,keep?true:lastAll,keep);\r\n }\r\n}\r\n\r\n/* paragraph dots: one dot per paragraph beside the board; the current sentence's paragraph is lit */\r\nvar paraDotsOn=true,paraDotsSide=\"left\",paraDotsEl=null,paraDotsSig=\"\";\r\nfunction paraKey(s){return typeof s.para===\"number\"?s.para:0}\r\nfunction paraKeys(){var out=[];SETS.forEach(function(s){var k=paraKey(s);if(out.indexOf(k)<0)out.push(k)});return out}\r\nfunction applyParaDots(refresh){\r\n if(!paraDotsEl){paraDotsEl=document.createElement(\"div\");paraDotsEl.onclick=function(e){if(e.target.tagName===\"SPAN\"){e.stopPropagation();gotoParagraph(e.target.dataset.k)}};stage.appendChild(paraDotsEl)}\r\n if(refresh)layout();\r\n paraDotsEl.className=\"paradots \"+(paraDotsSide===\"right\"?\"right\":\"left\");\r\n paraDotsEl.style.display=paraDotsOn?\"\":\"none\";\r\n if(!paraDotsOn)return;\r\n var keys=paraKeys(),sig=keys.join(\",\");\r\n if(sig!==paraDotsSig){paraDotsSig=sig;paraDotsEl.textContent=\"\";keys.forEach(function(k,ki){var d=document.createElement(\"span\");d.dataset.k=k;d.title=\"Paragraph \"+(ki+1);paraDotsEl.appendChild(d)})}\r\n var ci=keys.indexOf(SETS.length&&SETS[curIdx]?paraKey(SETS[curIdx]):keys[0]);\r\n Array.prototype.forEach.call(paraDotsEl.children,function(d,i){d.className=i===ci?\"cur\":i<ci?\"past\":\"\"});\r\n}\r\nfunction updateParaDots(){if(paraDotsOn)applyParaDots()}\r\nvar rollAnim=0,rollWasScroll=false,rollIdx=0;\r\nfunction gotoParagraph(k){\r\n var idx=-1;SETS.forEach(function(s,i){if(idx<0&&paraKey(s)===+k)idx=i});\r\n if(idx<0)return;\r\n if(!scrollMode&&!rollAnim&&idx===curIdx)return;   // already there: nothing to roll\r\n rollIdx=idx;\r\n var wasScroll=rollAnim?rollWasScroll:scrollMode;\r\n if(!scrollMode)setScrollMode(true);   // roll through the sentences in between, like a fast hand-scroll, then land\r\n scrollFinishing=false;\r\n recomputeScroll();\r\n var from=scrollPos,to=idx+1<SETS.length?scrollStarts[idx+1]:scrollTotal;   // land at the END of the paragraph's first sentence: already fallen and visible\r\n cancelAnimationFrame(rollAnim);rollWasScroll=wasScroll;\r\n if(Math.abs(to-from)<1){scrollTarget=to;scrollPos=to;scrollIdleT=performance.now();poseScroll(true);if(!wasScroll&&idx<SETS.length-1){curIdx=idx+1;setScrollMode(false,true)}return}\r\n var dur=Math.max(500,Math.min(1600,Math.abs(to-from)/70)),t0=performance.now();\r\n function step(ts){\r\n  if(!scrollMode){rollAnim=0;return}\r\n  var u=Math.min(1,(ts-t0)/dur),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;\r\n  scrollTarget=scrollPos=from+(to-from)*e;\r\n  scrollIdleT=ts;   // hold the 5s auto-advance off until the roll lands\r\n  poseScroll();\r\n  if(u<1)rollAnim=requestAnimationFrame(step);\r\n  else{rollAnim=0;if(!rollWasScroll){if(rollIdx<SETS.length-1){curIdx=rollIdx+1;setScrollMode(false,true)}else{scrollIdleT=ts;poseScroll(true)}}else if(rollIdx===SETS.length-1)scrollIdleT=ts}   // seamless: auto-play adopts the very rows the roll posed, first sentence already down\r\n }\r\n rollAnim=requestAnimationFrame(step);\r\n}\r\n\r\n\nif(typeof config.dim===\"number\")dimAmt=config.dim;\nif(typeof config.scrollScale===\"number\")scrollScale=config.scrollScale;\nif(typeof config.scrollAllowed===\"boolean\")scrollAllowed=config.scrollAllowed;\nif(typeof config.fullFall===\"boolean\")fullFall=config.fullFall;\nif(typeof config.tilt===\"number\")TILT=config.tilt;\nif(typeof config.eye===\"number\")EYE=config.eye;\nif(typeof config.loop===\"boolean\")loopOn=config.loop;\nif(typeof config.rings===\"boolean\")ringsOn=config.rings;\nif(typeof config.paraDots===\"boolean\")paraDotsOn=config.paraDots;\nif(typeof config.paraSide===\"string\")paraDotsSide=config.paraSide;\nif(config.defaults){START_DEFAULTS=config.defaults;DEFAULT=Object.assign({},FACTORY,START_DEFAULTS);delete DEFAULT.flapW;delete DEFAULT.flapH}\nfunction setOffscreen(off){if(off){if(!paused){offPaused=true;setPaused(true)}}else if(offPaused){offPaused=false;setPaused(false);if(scrollMode&&!scrollRaf){scrollLastT=0;scrollRaf=requestAnimationFrame(scrollLoop)}}}\nif(\"IntersectionObserver\" in window)new IntersectionObserver(function(es){es.forEach(function(en){setOffscreen(!en.isIntersecting)})},{threshold:0}).observe(stage);\ncontainer.addEventListener(\"wheel\",function(e){if(!scrollAllowed)return;if(!scrollMode)setScrollMode(true);applyScrollDelta(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?1000:1)*scrollScale);e.preventDefault()},{passive:false});\ncontainer.addEventListener(\"touchstart\",function(e){touchLastY=e.touches[0].clientY;scrollIdleT=performance.now()},{passive:true});\ncontainer.addEventListener(\"touchmove\",function(e){if(!scrollAllowed)return;if(!scrollMode)setScrollMode(true);var y=e.touches[0].clientY;applyScrollDelta((touchLastY-y)*scrollScale);touchLastY=y;e.preventDefault()},{passive:false});\nfunction startPlayer(){layout();cycle(0,true)}\nif(document.fonts&&document.fonts.ready)document.fonts.ready.then(startPlayer);else startPlayer();\nreturn {destroy:function(){cancelAnimationFrame(scrollRaf);token++;container.innerHTML=\"\"}};\n}\nglobal.RolodexPlayer=createRolodex;\n})(window);";
var PLAYER_CSS_CORE=":root{--bg:#f4f1ea;--rod:#8f8a7e;--btn:#1c1c20;--btnink:#f6f3ec;--ink:#1c1c20;--panel:#fffdf8;--line:rgba(0,0,0,.14);--muted:#6b675d;\r\nbox-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}\r\n@media (prefers-color-scheme:dark){:root:not([data-theme=\"light\"]){--bg:#101013;--rod:#6d6a62;--btn:#f6f3ec;--btnink:#101013;--ink:#f6f3ec;--panel:#1a1a1f;--line:rgba(255,255,255,.16);--muted:#9a968b}}\r\n:root[data-theme=\"dark\"]{--bg:#101013;--rod:#6d6a62;--btn:#f6f3ec;--btnink:#101013;--ink:#f6f3ec;--panel:#1a1a1f;--line:rgba(255,255,255,.16);--muted:#9a968b}\r\nhtml,body{margin:0;min-height:100%}\r\nbody{background:var(--bg);display:flex;flex-direction:column;align-items:center;font-family:\"Helvetica Neue\",Arial,sans-serif;overflow-x:hidden}\r\n.top{position:sticky;top:0;z-index:50;width:100%;background:var(--bg);display:flex;justify-content:center;padding:1.4rem 0 1rem;border-bottom:1px solid var(--line);margin-bottom:1rem}\r\n.top.scrolling{cursor:ns-resize}\r\n@media (max-height:640px){.top{position:relative}}\r\n.stage{perspective:900px;position:relative}\r\n.ringcv{position:absolute;pointer-events:none;display:block}   /* keep in step with CAM in the script */\r\n.board{position:relative;transform-style:preserve-3d}\r\n.rod{position:absolute;left:-18px;right:-18px;height:28px;z-index:20;transform:translateZ(0);transform-style:preserve-3d;--rr:14px}\r\n/* the axis is drawn as an upper and a lower half that meet exactly on its centre line. Every flap swings on that line, so every flap plane passes through it:\r\n   as one piece the axis would be cut by all of them and the browser's depth sorting drops parts of it. As two halves, each lies wholly on one side. */\r\n.rd{position:absolute;left:0;right:0;height:50%;display:block;border:1px solid rgba(0,0,0,.2);background-size:100% 200%;\r\nbackground-image:linear-gradient(to bottom,#4d5056 0%,#9ea2a9 12%,#e9ebee 28%,#ffffff 38%,#c3c6cc 52%,#8b8f96 72%,#5a5d63 90%,#7a7e85 100%)}\r\n.rd.t{top:0;border-bottom:0;border-radius:var(--rr) var(--rr) 0 0;background-position:0 0}\r\n.rd.b{bottom:0;border-top:0;border-radius:0 0 var(--rr) var(--rr);background-position:0 100%;box-shadow:var(--shx,0px) 4px 7px rgba(0,0,0,.35)}\r\n/* the balls at the two ends are drawn on the ring canvases as real spheres on the axis (see drawRings) */\r\n/* classic axis: the thinner rod from before the rings were added */\r\n.rod.classic{left:-12px;right:-12px;height:16px;--rr:8px}\r\n.rod.classic .rd.b{box-shadow:var(--shx,0px) 3px 5px rgba(0,0,0,.35)}\r\n/* rings: every ring is one closed loop of wire in the plane across the axis, centred on the axis. It is projected with the same 3D maths as the board and drawn\r\n   on two flat canvases: the half behind the axis under the board, the half in front over it. That keeps hundreds of tiny 3D pieces out of the\r\n   browser's 3D sorting, which is what could blank the whole view on the first fall. The slots in the flaps sit where the loop crosses them. */\r\n/* the slot in a flap that the ring passes through */\r\n.hole{position:absolute;width:13px;height:8px;margin-left:-6.5px;border-radius:4px;background:rgba(18,19,22,.9);box-shadow:inset 0 2px 2px rgba(0,0,0,.6),0 1px 0 rgba(255,255,255,.28)}\r\n.hole.front{top:4px}.hole.back{bottom:4px}\r\n/* soft shadow where a flap meets the axis */\r\n.board.rings .front{box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),inset 0 14px 12px -10px rgba(0,0,0,.4)}\r\n.board.rings .back{box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),inset 0 -14px 12px -10px rgba(0,0,0,.3)}\r\n.seg{display:inline-flex;align-items:center;gap:.4rem;font:600 13px \"Helvetica Neue\",Arial,sans-serif;color:var(--ink)}\r\n.row{position:absolute;left:0;right:0;top:0;display:flex;justify-content:center;align-items:flex-start;transform-style:preserve-3d}\r\n.slot{position:relative;flex:none;transform-style:preserve-3d}\r\n.flap{position:absolute;inset:0;transform-origin:50% calc(-1 * var(--hang,0px));transform-style:preserve-3d;transform:rotateX(var(--rest,180deg))}\r\n.face{position:absolute;inset:0;border-radius:3px 3px 10px 10px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;white-space:nowrap;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden}\r\n.front{background:var(--c)}\r\n.back{background:color-mix(in srgb,var(--c) 78%,#fff);transform:rotateX(180deg)}\r\n.shade{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none}\r\n.veil{position:absolute;inset:0;background:#8e8e94;opacity:0;pointer-events:none;transition:opacity .8s ease}\r\n/* predefined colour set: swatches and the set editor */\r\n.swset{display:flex;flex-wrap:wrap;gap:4px}\r\n.swatch{width:26px;height:26px;padding:0;border:1px solid var(--line);border-radius:6px;cursor:pointer}\r\n.swatch.sel{outline:2px solid var(--ink);outline-offset:1px}\r\n.colset{display:flex;flex-direction:column;gap:.4rem;margin-top:.2rem}\r\n.colrow{display:flex;gap:.4rem;align-items:center}\r\n.colrow input[type=text]{flex:1;min-width:0;font:14px \"Helvetica Neue\",Arial,sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:7px;padding:.35rem .5rem}\r\n.colrow input[type=color]{flex:none;width:44px;height:32px;padding:0;border:1px solid var(--line);border-radius:7px;background:var(--bg)}\r\n.scopeboxes{display:flex;flex-wrap:wrap;gap:.4rem 1rem;align-items:center}\r\n.tilt{display:flex;align-items:center;gap:.8rem;color:var(--ink);font:600 13px \"Helvetica Neue\",Arial,sans-serif}\r\n.tilt input{width:min(240px,50vw);accent-color:var(--btn)}\r\n.tilt output{min-width:3.2em;text-align:right;font-variant-numeric:tabular-nums}\r\n/* paragraph dots: one dot per paragraph, beside the board, current paragraph lit */\r\n.paradots{position:absolute;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:14px;z-index:30}\r\n.paradots::before{content:\"\";position:absolute;top:4px;bottom:4px;left:50%;width:1px;background:var(--line)}\r\n.paradots.left{left:-54px}\r\n.paradots.right{right:-54px}\r\n.paradots span{position:relative;width:9px;height:9px;border-radius:50%;background:var(--muted);opacity:.45;cursor:pointer}\r\n.paradots span:hover{opacity:1}\r\n.paradots span.past{opacity:.8}\r\n.paradots span.cur{background:var(--ink);opacity:1}\r\n/* icons and images inside flaps (player core: exports include everything above the editor marker) */\r\n.mx{display:inline-block;vertical-align:middle;flex:none;max-width:none}\r\nimg.mx{object-fit:contain;pointer-events:none;-webkit-user-select:none;user-select:none}\r\n.mo{display:inline-flex;align-items:center;justify-content:center;gap:.25em;line-height:0}\r\n";
function exportPlayer(btnEl,mode){
 var oldText=btnEl?btnEl.textContent:"";
 var pickPromise=null;
 if(window.showSaveFilePicker){try{pickPromise=window.showSaveFilePicker(mode==="multiple"?{suggestedName:"rolodex.zip",types:[{description:"Zip file",accept:{"application/zip":[".zip"]}}]}:{suggestedName:"rolodex.html",types:[{description:"HTML file",accept:{"text/html":[".html"]}}]})}catch(e){pickPromise=Promise.reject(e)}pickPromise.catch(function(){})}   // ask for the save location NOW, inside the click gesture: after the async fetches below, some browsers (Electron/OpenCode) reject the picker and dump the file into their internal downloads folder
 function fail(e){if(btnEl)btnEl.textContent=oldText;alert("Export failed: "+e.message)}
 function buildFactory(jsText,cssText){
  var cs=jsText.indexOf("/*__CORE_START__*/"),ce=jsText.indexOf("/*__CORE_END__*/");
  if(cs<0||ce<0)throw new Error("core markers not found in app.js");
  var core=jsText.slice(cs,ce).replace("/*__CORE_START__*/\n","");
  core=core.replace(/var SETS=[\s\S]*?\n\];/,"var SETS=config.sets||[];");
  core=core.replace(/var START_DEFAULTS=\{\};/,"var START_DEFAULTS=config.defaults||{};");
  core=core.replace(/var ASSETS=\{\};[^\n]*/,"var ASSETS=config.assets||{};");
  core=core.replace(/var COLOURS=\[.*?\];/,"var COLOURS=config.colours||[];");
  core=core.replace(/var stage=document\.getElementById\("stage"\), board=document\.getElementById\("board"\), rod=document\.getElementById\("rod"\), editor=document\.getElementById\("editor"\);/,
   "var stage=stageEl, board=stageEl.querySelector(\".board\"), rod=stageEl.querySelector(\".rod\"), editor=null;");
  var cssCore=cssText.indexOf("/* editor */")>=0?cssText.slice(0,cssText.indexOf("/* editor */")):cssText;
  var tail=[
 "if(typeof config.dim===\"number\")dimAmt=config.dim;",
 "if(typeof config.scrollScale===\"number\")scrollScale=config.scrollScale;",
 "if(typeof config.scrollAllowed===\"boolean\")scrollAllowed=config.scrollAllowed;",
 "if(typeof config.fullFall===\"boolean\")fullFall=config.fullFall;",
 "if(typeof config.tilt===\"number\")TILT=config.tilt;",
 "if(typeof config.eye===\"number\")EYE=config.eye;",
 "if(typeof config.loop===\"boolean\")loopOn=config.loop;",
 "if(typeof config.rings===\"boolean\")ringsOn=config.rings;",
 "if(typeof config.paraDots===\"boolean\")paraDotsOn=config.paraDots;",
 "if(typeof config.paraSide===\"string\")paraDotsSide=config.paraSide;",
 "if(config.defaults){START_DEFAULTS=config.defaults;DEFAULT=Object.assign({},FACTORY,START_DEFAULTS);delete DEFAULT.flapW;delete DEFAULT.flapH}",
 "function setOffscreen(off){if(off){if(!paused){offPaused=true;setPaused(true)}}else if(offPaused){offPaused=false;setPaused(false);if(scrollMode&&!scrollRaf){scrollLastT=0;scrollRaf=requestAnimationFrame(scrollLoop)}}}",
 "if(\"IntersectionObserver\" in window)new IntersectionObserver(function(es){es.forEach(function(en){setOffscreen(!en.isIntersecting)})},{threshold:0}).observe(stage);",
 "container.addEventListener(\"wheel\",function(e){if(!scrollAllowed)return;if(!scrollMode)setScrollMode(true);applyScrollDelta(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?1000:1)*scrollScale);e.preventDefault()},{passive:false});",
 "container.addEventListener(\"touchstart\",function(e){touchLastY=e.touches[0].clientY;scrollIdleT=performance.now()},{passive:true});",
 "container.addEventListener(\"touchmove\",function(e){if(!scrollAllowed)return;if(!scrollMode)setScrollMode(true);var y=e.touches[0].clientY;applyScrollDelta((touchLastY-y)*scrollScale);touchLastY=y;e.preventDefault()},{passive:false});",
 "function startPlayer(){layout();cycle(0,true)}",
 "if(document.fonts&&document.fonts.ready)document.fonts.ready.then(startPlayer);else startPlayer();"
].join("\n");
  var factory="(function(global){\nfunction createRolodex(container,config){\nconfig=config||{};\nvar modeBtn=null,touchLastY=0;function markPlaying(){updateParaDots()}\nvar stageEl=document.createElement(\"div\");stageEl.className=\"stage\";stageEl.innerHTML='<div class=\"board\"><div class=\"rod\"></div></div>';container.appendChild(stageEl);\n"+core+"\n"+tail+"\nreturn {destroy:function(){cancelAnimationFrame(scrollRaf);token++;container.innerHTML=\"\"}};\n}\nglobal.RolodexPlayer=createRolodex;\n})(window);";
  return {factory:factory,css:cssCore};
 }
 function finish(src){
  var defs=clone(DEFAULT);delete defs.text;   // live defaults (panel edits included), like Copy settings; START_DEFAULTS would lose them
  var config={sets:clone(SETS),assets:clone(ASSETS),defaults:defs,colours:clone(COLOURS),colourScope:COLOUR_SCOPE,dim:dimAmt,scrollScale:scrollScale,scrollAllowed:scrollAllowed,fullFall:fullFall,tilt:TILT,eye:EYE,loop:loopOn,rings:ringsOn,paraDots:paraDotsOn,paraSide:paraDotsSide};
  function toast(msg){var old=document.getElementById("exportToast");if(old)old.remove();var t=document.createElement("div");t.id="exportToast";t.textContent=msg;t.style.cssText="position:fixed;left:50%;bottom:18px;transform:translateX(-50%);background:var(--btn);color:var(--btnink);padding:.6rem 1rem;border-radius:10px;font:600 13px 'Helvetica Neue',Arial,sans-serif;z-index:999;box-shadow:0 8px 24px rgba(0,0,0,.25);max-width:90vw;text-align:center";document.body.appendChild(t);setTimeout(function(){t.remove()},6000)}
  function download(blob,name){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},4000)}
  function doneMsg(where,label){if(btnEl){btnEl.textContent="Exported";setTimeout(function(){btnEl.textContent=oldText},1600)}toast(where==="cancelled"?"Export cancelled":"Exported "+label+" \u2014 "+where)}
  var pageCss=src.css+"\nhtml,body{margin:0;min-height:100%}\nbody{display:block}\n.rolodex-host{display:flex;justify-content:center;width:100%}\n";
  if(mode==="multiple"){
   var files=[
    {name:"rolodex.html",type:"text/html",text:"<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Rolodex</title>\n<link rel=\"stylesheet\" href=\"rolodex.css\">\n</head>\n<body>\n<div class=\"rolodex-host\" id=\"rolodex1\"></div>\n<script src=\"rolodex.js\"></script>\n<script src=\"rolodex-config.js\"></script>\n<script>\nwindow.RolodexPlayer(document.getElementById(\"rolodex1\"),window.RolodexConfig);\n</script>\n</body>\n</html>"},
    {name:"rolodex.css",type:"text/css",text:pageCss},
    {name:"rolodex.js",type:"text/javascript",text:src.factory},
    {name:"rolodex-config.js",type:"text/javascript",text:"window.RolodexConfig="+JSON.stringify(config)+";\n"}
   ];
   files.forEach(function(f){f.blob=new Blob([f.text],{type:f.type})});
   window.__lastExportFiles=files;
   var names=files.map(function(f){return f.name}).join(", ");
   var crcT=[];for(var ci=0;ci<256;ci++){var cc=ci;for(var ck=0;ck<8;ck++)cc=cc&1?0xEDB88320^(cc>>>1):cc>>>1;crcT[ci]=cc>>>0}
   function crcOf(bytes){var c=0xFFFFFFFF;for(var i=0;i<bytes.length;i++)c=crcT[(c^bytes[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
   var enc=new TextEncoder(),parts=[],central=[],offset=0,centralSize=0,nowD=new Date(),dosT=((nowD.getHours()<<11)|(nowD.getMinutes()<<5)|Math.floor(nowD.getSeconds()/2))&0xFFFF,dosD=(((nowD.getFullYear()-1980)<<9)|((nowD.getMonth()+1)<<5)|nowD.getDate())&0xFFFF;
   files.forEach(function(f){
    var nb=enc.encode(f.name),data=enc.encode(f.text),crc=crcOf(data);
    var lh=new DataView(new ArrayBuffer(30));
    lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x0800,true);lh.setUint16(8,0,true);lh.setUint16(10,dosT,true);lh.setUint16(12,dosD,true);lh.setUint32(14,crc,true);lh.setUint32(18,data.length,true);lh.setUint32(22,data.length,true);lh.setUint16(26,nb.length,true);
    parts.push(new Uint8Array(lh.buffer),nb,data);
    var ch=new DataView(new ArrayBuffer(46));
    ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);ch.setUint16(8,0x0800,true);ch.setUint16(10,0,true);ch.setUint16(12,dosT,true);ch.setUint16(14,dosD,true);ch.setUint32(16,crc,true);ch.setUint32(20,data.length,true);ch.setUint32(24,data.length,true);ch.setUint16(28,nb.length,true);ch.setUint32(42,offset,true);
    central.push(new Uint8Array(ch.buffer),nb);centralSize+=46+nb.length;
    offset+=30+nb.length+data.length;
   });
   var endR=new DataView(new ArrayBuffer(22));
   endR.setUint32(0,0x06054b50,true);endR.setUint16(8,files.length,true);endR.setUint16(10,files.length,true);endR.setUint32(12,centralSize,true);endR.setUint32(16,offset,true);
   var zipBlob=new Blob(parts.concat(central,[new Uint8Array(endR.buffer)]),{type:"application/zip"});
   window.__lastExportZip=zipBlob;
   function fallbackZip(){download(zipBlob,"rolodex.zip");return "saved as rolodex.zip in your browser's Downloads folder \u2014 unzip it to get the 4 files"}
   var savedM;
   if(pickPromise){savedM=pickPromise.then(function(h){return h.createWritable()}).then(function(w){return w.write(zipBlob).then(function(){return w.close()}).then(function(){return "saved to the location you chose \u2014 unzip it to get the 4 files"})}).catch(function(e){if(e&&e.name==="AbortError")return "cancelled";return fallbackZip()})}
   else savedM=Promise.resolve(fallbackZip());
   return savedM.then(function(where){doneMsg(where,"rolodex.zip ("+names+")")});
  }
  var html="<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Rolodex</title>\n<style>\n"+pageCss+"</style>\n</head>\n<body>\n<div class=\"rolodex-host\" id=\"rolodex1\"></div>\n<script>\n"+src.factory+"\n</script>\n<script>\nwindow.RolodexPlayer(document.getElementById(\"rolodex1\"),"+JSON.stringify(config)+");\n</script>\n</body>\n</html>";
  var blob=new Blob([html],{type:"text/html"});
  window.__lastExportBlob=blob;
  function fallbackDownload(){download(blob,"rolodex.html");return "saved as rolodex.html in your browser's Downloads folder"}
  var saved;
  if(pickPromise){saved=pickPromise.then(function(h){return h.createWritable()}).then(function(w){return w.write(blob).then(function(){return w.close()}).then(function(){return "saved to the location you chose"})}).catch(function(e){if(e&&e.name==="AbortError")return "cancelled";return fallbackDownload()})}
  else saved=Promise.resolve(fallbackDownload());
  return saved.then(function(where){doneMsg(where,"rolodex.html")});
 }
 var attempt;
 if(window.fetch){
  attempt=Promise.all([
   fetch("app.js",{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("app.js "+r.status);return r.text()}),
   fetch("style.css",{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("style.css "+r.status);return r.text()})
  ]).then(function(texts){return buildFactory(texts[0],texts[1])}).catch(function(){return {factory:PLAYER_FACTORY,css:PLAYER_CSS_CORE}});
 }else attempt=Promise.resolve({factory:PLAYER_FACTORY,css:PLAYER_CSS_CORE});
 return attempt.then(finish).catch(fail);
}
function copyConfig(b){
 var d=clone(DEFAULT);delete d.text;
 var t="var SETS="+JSON.stringify(SETS,null,1)+";\nvar START_DEFAULTS="+JSON.stringify(d)+";\nvar COLOURS="+JSON.stringify(COLOURS,null,1)+";\nvar COLOUR_SCOPE="+JSON.stringify(COLOUR_SCOPE)+";",ua=usedAssets();
 if(Object.keys(ua).length)t+="\nvar ASSETS="+JSON.stringify(ua)+";";
 function done(){var o=b.textContent;b.textContent="Copied";setTimeout(function(){b.textContent=o},1200)}
 function fb(){var a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{document.execCommand("copy");done()}catch(e){}a.remove()}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,fb);else fb();
}

/* ---------- page controls ---------- */
pauseBtn.onclick=function(){togglePause()};
// pause while the stage is off screen (embedded pages); never overrides a manual pause
function setOffscreen(off){
 if(off){if(!paused){offPaused=true;setPaused(true)}}
 else if(offPaused){offPaused=false;setPaused(false);if(scrollMode&&!scrollRaf){scrollLastT=0;scrollRaf=requestAnimationFrame(scrollLoop)}}
}
if("IntersectionObserver" in window)new IntersectionObserver(function(es){es.forEach(function(en){setOffscreen(!en.isIntersecting)})},{threshold:0}).observe(stage);
var modeBtn=document.getElementById("modeScroll");
if(modeBtn){modeBtn.classList.toggle("add",scrollAllowed);modeBtn.onclick=function(){
 scrollAllowed=!scrollAllowed;this.classList.toggle("add",scrollAllowed);
 if(!scrollAllowed&&scrollMode)startScrollFinish();   // disallowing scroll mid-scrub: finish this sentence, then hand back to the normal roll
};}
var gearIn=document.getElementById("scrollGear"),gearOut=document.getElementById("scrollGearV");
if(gearIn){gearIn.oninput=function(){scrollScale=+this.value;gearOut.textContent=scrollScale.toFixed(1)+"×"};gearOut.textContent=scrollScale.toFixed(1)+"×"}
var ffIn=document.getElementById("fullFall");
if(ffIn)ffIn.onchange=function(){fullFall=this.checked;poseScroll(true)};
var pdIn=document.getElementById("paraDots");
if(pdIn)pdIn.onchange=function(){paraDotsOn=this.checked;applyParaDots(true)};
function setParaSide(side){paraDotsSide=side;document.getElementById("pdLeft").classList.toggle("add",side==="left");document.getElementById("pdRight").classList.toggle("add",side==="right");applyParaDots(true)}
document.getElementById("pdLeft").onclick=function(){setParaSide("left")};
document.getElementById("pdRight").onclick=function(){setParaSide("right")};
zoneEl.addEventListener("wheel",function(e){
 if(!scrollAllowed)return;   // scrolling not allowed: never capture, let the page scroll
 if(!scrollMode)setScrollMode(true);   // scrolling over the animation engages scrub posing until 5s idle
 applyScrollDelta(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?1000:1)*scrollScale);
 e.preventDefault();
},{passive:false});
zoneEl.addEventListener("mouseleave",function(){scrollIdleT=performance.now()});
var touchLastY=0;
zoneEl.addEventListener("touchstart",function(e){touchLastY=e.touches[0].clientY;scrollIdleT=performance.now()},{passive:true});
zoneEl.addEventListener("touchmove",function(e){
 if(!scrollAllowed)return;
 if(!scrollMode)setScrollMode(true);   // a finger swipe over the animation engages scrub posing too
 var y=e.touches[0].clientY;applyScrollDelta((touchLastY-y)*scrollScale);touchLastY=y;e.preventDefault();
},{passive:false});
document.getElementById("loop").onchange=function(){loopOn=this.checked};
function setAxis(on){
 if(ringsOn===on)return;
 ringsOn=on;
 document.getElementById("axRings").classList.toggle("add",on);
 document.getElementById("axClassic").classList.toggle("add",!on);
 layout();if(!pausedIntent)cycle(curIdx,lastAll);
}
document.getElementById("axRings").onclick=function(){setAxis(true)};
document.getElementById("axClassic").onclick=function(){setAxis(false)};
document.getElementById("replay").onclick=function(){pausedIntent=false;pausedEditIdx=-1;if(scrollMode)setScrollMode(false);cycle(0,true)};   // Replay always restarts auto-play from the beginning, even out of scroll mode
document.getElementById("slow").onclick=function(){
 speed=speed===1?3:1;this.classList.toggle("add",speed!==1);if(!pausedIntent)cycle(curIdx,lastAll);
};
var dimIn=document.getElementById("dim"), dimOut=document.getElementById("dimv");
dimIn.value=dimAmt;dimOut.textContent=dimAmt+"%";
dimIn.oninput=function(){dimAmt=+this.value;dimOut.textContent=dimAmt+"%";applyDim()};
var tiltIn=document.getElementById("tilt"), tiltOut=document.getElementById("tiltv");
tiltIn.value=TILT;tiltOut.textContent=TILT+"\u00b0";
tiltIn.oninput=function(){TILT=+this.value;tiltOut.textContent=TILT+"\u00b0";layout()};
tiltIn.onchange=function(){if(!pausedIntent)cycle(curIdx,lastAll)};
window.addEventListener("resize",layout);
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){tidyParas();layout();renderEditor();renderDefaults();pausedIntent=false;cycle(0,true)});
