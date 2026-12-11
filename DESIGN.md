---
name: Vayastha
description: Shatdhaut Ghrit, shown on the bronze washing plate it is made on.
colors:
  patina-950: "#08211f"
  patina-900: "#0c302d"
  patina-800: "#103f3b"
  verdigris: "#9fd0c2"
  bronze: "#b5733c"
  bronze-lit: "#e0a468"
  bronze-deep: "#7a4721"
  ghee: "#f4f5ef"
  ink: "#0d2a27"
  ink-soft: "#3d5d58"
  fault: "#9b2c1f"
  scene-plate-bronze: "#c48345"
  scene-plate-well: "#8d5426"
  scene-plate-crease: "#6f5a37"
  scene-plate-edge: "#8f5a2c"
  scene-tick-engraved: "#4a2c14"
  scene-ghee-raw: "#cf8f17"
  scene-ghee-washed: "#f8f6ee"
  scene-water-deep: "#07302d"
  scene-water-sky: "#d9efe8"
  scene-jar-glass-base: "#9d9580"
  scene-jar-glass-wall: "#62593f"
  scene-jar-glass-top: "#584f38"
  scene-jar-glass-sheen: "#cfc6ac"
  scene-jar-neck: "#e9e6da"
  scene-jar-ghee: "#f6f1e6"
  scene-lid-copper: "#bf7c5c"
  scene-lid-band: "#f0c98a"
  scene-lid-liner: "#efe9dc"
  scene-label-ink: "#4b2f22"
  scene-light-key: "#fff0da"
  scene-light-back: "#bfe6dc"
typography:
  display:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 11vw, 5rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.375
  body:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.09em"
    fontVariation: "'wdth' 78"
  count:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.035em"
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 125"
  deva:
    fontFamily: "Anek Devanagari, Anek Latin, sans-serif"
    fontSize: "clamp(3.25rem, 13vw, 6rem)"
    fontWeight: 700
    lineHeight: 1.25
    fontVariation: "'wdth' 112"
  lead:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.2
  lead-wide:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 500
    lineHeight: 1.2
  control:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.15
  control-small:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.15
  field:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  count-phone:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.75rem"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.035em"
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 125"
  count-price:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4rem"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.035em"
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 125"
  count-total:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.035em"
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 125"
  arc-close:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "56px"
    fontWeight: 700
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 125"
  arc-close-phone:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "50px"
    fontWeight: 700
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 125"
  arc-caption:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "8.4px"
    fontWeight: 600
    letterSpacing: "0.14em"
    fontVariation: "'wdth' 78"
  arc-caption-phone:
    fontFamily: "Anek Latin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "10.6px"
    fontWeight: 600
    letterSpacing: "0.14em"
    fontVariation: "'wdth' 78"
rounded:
  focus: "2px"
  tag: "0.375rem"
  disc: "50%"
spacing:
  gutter: "1.25rem"
  gutter-wide: "5vw"
  row: "1.25rem"
  stack: "2.25rem"
  stack-wide: "3rem"
  column: "38rem"
  container: "76rem"
components:
  tag-ghee:
    backgroundColor: "{colors.ghee}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tag}"
    padding: "0.75rem 1.5rem 1rem"
    height: "3.25rem"
  tag-ghee-hover:
    backgroundColor: "{colors.bronze-lit}"
    textColor: "{colors.patina-950}"
  tag-patina:
    backgroundColor: "{colors.patina-800}"
    textColor: "{colors.ghee}"
    rounded: "{rounded.tag}"
    padding: "0.75rem 1.5rem 1rem"
    height: "3.25rem"
  tag-patina-hover:
    backgroundColor: "{colors.bronze-lit}"
    textColor: "{colors.patina-950}"
  tag-small:
    rounded: "{rounded.tag}"
    padding: "0.45rem 1rem 0.85rem"
    height: "2.75rem"
  disc:
    textColor: "{colors.ink}"
    rounded: "{rounded.disc}"
    size: "2.75rem"
  disc-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ghee}"
  field:
    textColor: "{colors.ink}"
    typography: "{typography.field}"
    padding: "0.7rem 0"
    width: "100%"
  nav-bar:
    backgroundColor: "{colors.patina-800}"
    textColor: "{colors.ghee}"
    height: "4rem"
  nav-bar-on-ghee:
    backgroundColor: "{colors.ghee}"
    textColor: "{colors.ink}"
    height: "4rem"
---

# Design System: Vayastha

## Overview

**Creative North Star: "The Kansa Thali"**

The page is the bronze washing plate seen from above. A single real-time 3D scene (a hammered bronze plate, moving water, a mound of ghee, the jar) sits on one fixed canvas between each section's ground and its copy, and the layout tells it where to stand. Scrolling washes the ghee a hundred times: it turns from yellow to white, the plate's hundred rim ticks fill one by one, and at the hundredth wash the white floods out of the plate in a growing circle and becomes the ground for everything after.

So the system has two grounds and one material. Verdigris is the ground before and during the washing and again at the close; washed-ghee white is the ground for everything the visitor reads afterwards. Bronze belongs to the plate and to the edges a hand touches: focus rings, hover states, the selection highlight. Type is one family ranked by width, wide for the voice and condensed for facts, and the largest lines ride arcs concentric with the plate. Content on the white ground is plain hairline-ruled rows; there are no cards, panels or decorative containers anywhere in the build.

Motion turns about the plate's centre. The plate tilts from a still life to top-down, the headline's two arcs counter-rotate into place, the jar spins on its own axis and its lid swings open, the white wipes outward as a circle. Copy that arrives fades; it does not travel. The page stays complete without WebGL (a straight headline and jar photographs stand in) and settles instantly under reduced motion.

**Key Characteristics:**
- One fixed WebGL stage, positioned by invisible anchor boxes in the layout
- Two grounds: verdigris before the hundredth wash, washed white after it
- Bronze only on the plate and on interaction edges
- One type family, ranked by width: 125% speaks, 78% states facts
- Display type on arcs concentric with the plate
- Hundred-tick ring as the recurring count: plate rim, footage ring, tag edge
- Stamped tags and round discs as the only controls; hairline rows as the only structure

## Colors

A deep teal-green patina, a cool off-white, and bronze held back for the plate and for touch.

### Primary
- **Verdigris Ground** (`patina-800`, #103f3b): the page ground for the hero and the washing, the solid nav strip over dark sections, the browser theme colour, and the fill of the dark tag on white ground.
- **Deep Patina** (`patina-900`, #0c302d): the closing section's ground, the nav strip over it and behind the open phone menu, and the backing disc behind the footage.
- **Patina Black** (`patina-950`, #08211f): text on a bronze-lit hover or selection, and the scrollbar track. Never a ground.

### Secondary
- **Lit Bronze** (`bronze-lit`, #e0a468): the hover fill of every tag, the focus ring on dark ground, the text selection highlight, the nav link underline.
- **Deep Bronze** (`bronze-deep`, #7a4721): bronze on white ground, where the lit tone would not read: focus ring, field focus line, caret, the footage ring's ticks, the discount label.
- **Plate Bronze** (`bronze`, #b5733c): the scrollbar thumb only. The plate itself is lit metal in the 3D scene (see Scene Materials), not this flat value.

### Tertiary
- **Verdigris Bloom** (`verdigris`, #9fd0c2): condensed fact labels on dark ground (the wash counter's unit, footer terms, the hero's quantity line). Dark ground only.

### Neutral
- **Washed Ghee** (`ghee`, #f4f5ef): the ground after the washing, body text on dark ground, the light tag's fill, the arched headlines.
- **Patina Ink** (`ink`, #0d2a27): text on white ground, disc outlines and their hover fill. Hairline rules are this ink at 15% opacity; the field's resting line is ink at 45%.
- **Soft Ink** (`ink-soft`, #3d5d58): secondary text on white ground: answers, descriptions, field labels, struck-through MRP, placeholders, the footage ring caption.
- **Fault Red** (`fault`, #9b2c1f): the invalid field's line and its error message. Nothing else.

### Named Rules
**The Two Grounds Rule.** A section is either verdigris or washed white, declared once on the section. Text, focus colour and tag variant all follow from the ground: ghee text, lit-bronze focus and the light tag on verdigris; ink text, deep-bronze focus and the dark tag on white.

**The Touched Edge Rule.** Flat bronze appears only where a hand or cursor is: hover, focus, selection, caret, scrollbar. It is never a ground, a text colour for prose, or a decorative fill. The one resting use is the footage ring and the discount label, both in deep bronze on white.

**The Lit Metal Rule.** The plate, water, ghee and jar get their colour from materials and light in the 3D scene (bronze vertex colours, a warm key light and a cool verdigris back light). Those values are recorded under the `scene-` prefix and belong to the 3D materials only; do not use them for UI.

### Scene Materials
Colours set on three.js materials and lights. They are seen through lighting and tone mapping, so the rendered colour differs from the value.
- **Plate** (`scene-plate-bronze`, with `scene-plate-well` on the floor of the well, `scene-plate-crease` in the fold and `scene-plate-edge` at the lip): hammered metal, fully metallic, roughness 0.36. Unfilled rim ticks are `scene-tick-engraved`; filled ticks glow near-white.
- **Ghee on the plate** (`scene-ghee-raw` to `scene-ghee-washed`): the mound's colour across the hundred washes, with roughness rising from 0.56 to 0.68.
- **Water** (`scene-water-deep`, `scene-water-sky`): the shader's two tints. Ripples shade the plate's floor, and a bright waterline thread marks the wall and the ghee.
- **Jar glass** (`scene-jar-glass-base`, `scene-jar-glass-wall`, `scene-jar-glass-top`, sheen `scene-jar-glass-sheen`): frosted glass, roughness 0.62, light clearcoat and sheen (0.2 each). The clear neck is `scene-jar-neck` at half opacity; the ghee inside the jar is `scene-jar-ghee`.
- **Lid** (`scene-lid-copper`, foot band `scene-lid-band`, liner `scene-lid-liner`): copper-toned metal, fully metallic, with a brighter band at its foot and a matte liner seen when it is open.
- **Label** (`scene-label-ink`): the lotus and lettering drawn on the jar.
- **Lights** (`scene-light-key`, `scene-light-back`): a warm key that follows the pointer and a cool verdigris back light, under ACES filmic tone mapping.

## Typography

**Display Font:** Anek Latin, variable, on its width axis (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Anek Latin at normal width
**Label Font:** Anek Latin condensed (78% width)
**Devanagari:** Anek Devanagari at 112% width, for the Sanskrit name only

**Character:** One family doing every job by changing width. Wide and heavy it is a warm, rounded voice; condensed and uppercase it reads like figures stamped into metal.

### Hierarchy
- **Display** (700, 125% width, line-height 1, -0.02em): the hero headline. With the 3D stage running it is set on two concentric arcs over the plate's far rim and sized from the projected rim (about 14% of the far rim's radius, never under 22px, tracking -0.015em); the straight clamp(2.5rem, 11vw, 5rem) version is the no-WebGL fallback. The closing line rides the returning plate's rim on a fixed arc (`arc-close`, 56 units, 50 below 640px, in a 1000-unit SVG viewBox that scales with the plate; these are viewBox units, not CSS pixels).
- **Headline** (700, 125% width, clamp(2.25rem, 5vw, 3.75rem), line-height 1, balanced): section headings on white ground. Sentence case, straight, left-aligned.
- **Title** (600, normal width, 1.25rem, snug): row titles and FAQ questions. The same size at 500 carries values: detail values, footer contacts, the quantity.
- **Body** (400, 1.0625rem, line-height 1.55): descriptions and answers, capped between 38ch and 54ch. Text typed into a field is one step up (`field`, 1.125rem).
- **Lead** (500, 1.5rem, 1.875rem from 1024px, line-height 1.2, 17ch): the washing's running line beside the counter. Its only use.
- **Control** (600, 1rem, line-height 1.15; 0.9375rem in the small tag): tag labels.
- **Label** (600, 78% width, 0.875rem, 0.09em, uppercase): facts only: nav links, definition terms, field labels, units, the copyright line. On an arc (the footage ring caption, `arc-caption`) the tracking opens to 0.14em and the size is 8.4 units, 10.6 below 640px, in a 232-unit SVG viewBox: viewBox units, not CSS pixels, sized up on phones so the caption stays readable as the ring shrinks.
- **Count** (800, 125% width, tabular figures, line-height 0.86, -0.035em): numbers that are the point: the wash counter (4.75rem, 6rem from 1024px), the price (4rem), the order total (2rem).
- **Devanagari** (700, 112% width, clamp(3.25rem, 13vw, 6rem), line-height 1.25): the name शतधौत घृत at the moment the white arrives.

### Named Rules
**The Width Rule.** Rank is set by width before size or weight. 125% is the voice (headlines, counts, the wordmark), 78% uppercase is a fact, normal width is reading text. Do not add a second family to get contrast.

**The Wordmark Exception.** VAYASTHA in the nav is the wide voice at 1.0625rem with tracking opened to 0.2em. It is the only tracked-out wide type.

**The Label Face Exception.** Cormorant Garamond (500) is loaded for one job: redrawing "Shatdhaut ghrit" on the 3D jar's label so it matches the printed jar. It never appears in the page's own type.

## Layout

A single column on phones, an asymmetric two-column grid from 1024px (5fr / 6fr): the left column holds the object (footage, the jar, a sticky heading), the right holds the reading. Reading columns cap at 38rem inside a 76rem container. Gutters are 1.25rem on phones and 5vw from 1024px.

Full-height sections are measured in small-viewport units (hero 100svh with a 35rem floor; the washing is a 480vh track with a 100svh sticky pin). 3D objects are placed by empty anchor boxes sized in viewport units, so the plate and jar reflow, pin and scroll with the layout. From 1024px the hero plate sits right of centre and low (centre at 62% / 72%), with the copy at the bottom left in a 15.5rem column; on phones the plate is centred above the copy, the quantity and MRP fact line sits above the order tag, and the tag runs full width. The plate's width always includes a height term so the arched headline clears the nav on short screens.

Rhythm inside a section: heading, then 2.25rem (3rem from 1024px) to the first rule; rows are separated by a 1px hairline with 1.25rem to 1.5rem of padding above and below. Sections on white are separated by generous space (5rem to 10rem), not by rules or colour changes.

The nav is fixed, 4rem tall (4.5rem from 1024px), and takes its colours from the section beneath it: transparent over the 3D scene, a solid strip in the section's ground once copy scrolls under it.

## Elevation & Depth

The page is flat. No box-shadow lifts any surface; depth belongs to the 3D scene, which sits on a fixed canvas above each section's ground and below its copy. Inside that scene the jar carries a soft contact shadow and the metal is lit by a key light that follows the pointer.

### Shadow Vocabulary
- **Nav hairline** (`box-shadow: 0 1px 0 0 color-mix(in srgb, currentColor 14%, transparent)`): a 1px rule under the solid nav strip, not a lift.
- **Field line** (`box-shadow: 0 1.5px 0 <deep bronze | fault red>`): thickens the field's bottom border to 3px on focus or error.

### Named Rules
**The One Stage Rule.** There is one canvas and one scene. The plate and jar travel between anchor boxes; they are never duplicated, and nothing else on the page is given depth to compete with them.

## Shapes

Circles and concentric arcs are the form language, taken from the plate: the outward wipe, the round footage inside its tick ring, the round discs, type on arcs. The recurring ornament is the tick ring: one hundred radial marks, every tenth longer, on the plate rim and around the footage; a straight row of the same ticks is stamped along the bottom edge of every tag.

Corners are close to square: tags are gently eased (0.375rem), the focus ring 2px, fields have no radius at all and are a bottom line only. Rules are 1px; outlines and lines a hand uses (discs, field lines) are 1.5px; the focus ring is 2px with a 3px offset.

## Components

### Buttons
Stamped tags: flat, heavy, with a punched edge.
- **Shape:** eased rectangle (0.375rem), minimum 3.25rem tall, 0.75rem 1.5rem padding with 1rem below to seat a row of ticks (1.5px marks every 0.4375rem, in the text colour at 30% opacity).
- **Light tag** on verdigris: ghee fill, ink text. **Dark tag** on white: patina-800 fill, ghee text. Label is 600 at 1rem, never wraps; an 18px line icon may lead it.
- **Hover / Focus:** fill turns lit bronze with patina-950 text and the tick row goes to full opacity (0.25s, cubic-bezier(0.22, 1, 0.36, 1)). Press moves it down 1px and scales to 0.99.
- **Small tag:** 2.75rem tall, 0.9375rem text, for the nav's order link.

### Discs
Round controls for small actions: quantity steps and the FAQ's open mark.
- **Style:** 2.75rem circle, 1.5px outline in the current text colour, transparent fill, a 17 to 18px line icon centred.
- **Hover:** fills with ink, icon turns ghee (0.2s). **Disabled:** 30% opacity.
- Used on white ground only. The FAQ's plus rotates 45 degrees when its row opens.

### Rows
The only container. A definition list or disclosure list where each row has a 1px ink-15% rule above it (and below the last), 1.25rem to 1.5rem padding, a condensed label or a title on the left and the value or description on the right. On dark ground the rule is ghee at 15%.

### Inputs / Fields
- **Style:** no box. A condensed uppercase label above, transparent field, 1.5px bottom line in ink at 45%, 1.125rem text, 0.7rem vertical padding.
- **Hover:** line goes to full ink. **Focus:** line turns deep bronze and doubles in weight; no outline ring.
- **Error:** line turns fault red and doubles; the message sits under the field in fault red at 500 weight.

### Navigation
- Wide tracked wordmark left, condensed uppercase links centre (underline in lit bronze on hover, offset 0.5em), small order tag right.
- Colours follow the section beneath: bare over the 3D scene, a solid strip with a 1px hairline once copy is under it. The order tag flips between light and dark with the ground.
- Under 1024px the links collapse behind a 2.75rem round outlined button with a two-line mark that crosses when open; the menu is a stack of wide 1.5rem links separated by hairlines on a deep-patina strip.

### The Plate Stage
One fixed, pointer-transparent canvas at z-index 10; section grounds sit below it and copy at z-index 20 above. Empty anchor boxes (plate: hero, wash, foot; jar: hero, detail) tell the scene where to draw. Scroll through the washing drives the ghee's colour and form, the rim ticks and the counter from one shared timeline. The canvas is revealed only after three frames have drawn, so the plate never shows before the headline that rides it. Without WebGL the canvas is hidden, the straight headline shows and jar photographs fill the jar anchors; under reduced motion the scene renders settled, every CSS transition is cut to nothing, and the footage shows its controls instead of autoplaying.

### The Tick Ring
A ring of one hundred radial ticks in deep bronze, every tenth longer and heavier, around a circular crop. A condensed caption rides the ring's lower arc. Used for the washing footage.

## Do's and Don'ts

### Do:
- **Do** declare each section's ground once (verdigris or washed white) and take text, focus and tag colours from it.
- **Do** rank type by width: 125% for the voice and counts, 78% uppercase for facts, normal width for reading.
- **Do** set the largest lines on arcs concentric with the plate when the plate is in view, and keep a straight fallback for when it is not.
- **Do** structure content as hairline-ruled rows (1px, 15% of the text colour) in a column no wider than 38rem.
- **Do** keep every control a stamped tag or a round disc, at least 2.75rem in its smallest dimension.
- **Do** make things turn, open or grow from the plate's centre; keep entrances to a rotation, a circular wipe, or a fade.
- **Do** place new 3D moments by adding an anchor box for the existing plate or jar, and give each a no-WebGL still.
- **Do** keep bronze for hover, focus, selection and the tick ring.

### Don't:
- **Don't** add a second canvas, a duplicate plate or jar, or a box-shadow lift on any surface.
- **Don't** use flat bronze as a ground or for prose text.
- **Don't** add a second type family to the page; Cormorant Garamond is for the jar's printed label in 3D only.
- **Don't** use verdigris bloom text on white ground or soft ink on verdigris.
- **Don't** put content in cards, panels or tinted boxes; the build has none.
- **Don't** slide or lift elements into place; nothing in the build enters by travelling.
- **Don't** use the `scene-` colours for UI; they are lit 3D materials.
- **Don't** use fault red for anything but an invalid field and its message.
