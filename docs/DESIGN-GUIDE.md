# AP Study Hub — Design Guide

How the site's visual system was derived, how to rebuild the wallpapers inside
Canva using Canva's own templates and elements (the human way), and how to
brief an AI generator so its output obeys the same rules. Researched from
Canva's own teaching, classic graphic-design principles, banknote-engraving
history, and professional UI standards — sources at the end.

---

## 1. Foundations: what the research says

### 1.1 Composition is hierarchy made visible

Every design has a purpose, and composition — the arrangement of type, image,
space, alignment and margins — exists to prioritise the most important
information first. Canva's own composition guide puts it plainly: a **focal
point** pulls the eye in, and it earns that position through visual weight —
size, shape, colour, texture, or position — usually helped by surrounding
_blank space_. A centred element on a rigid grid reads as predictable; shifting
the focal point onto a rule-of-thirds intersection (or keeping the symmetry
deliberate, as certificates do) is a conscious choice, not an accident
([Canva Learn — composition, flow and rhythm](https://www.canva.com/learn/flow-and-rhythm/)).

The working model across the designer literature:

- **Three levels enough.** A poster/hero gets a *primary* (grab), *secondary*
  (explain) and *tertiary* (detail) level. Build the levels with size, weight,
  colour, position and spacing — and test with the **5-second test**: show the
  piece for five seconds; if a viewer can't say what it is and what to do,
  hierarchy needs work. Practitioners also use the **squint/blur test**: blur
  the design and whatever shapes survive are your real primary elements
  ([Design Work Life — visual hierarchy](https://designworklife.com/visual-hierarchy-in-graphic-design/),
  [Pixelhaze/Canva Design Basics — hierarchy](https://mainframe.pixelhaze.academy/course/canva-design-basics-2-7-creating-visual-hierarchy/)).
- **CRAP** (Robin Williams' *Non-Designer's Design Book* canon): **Contrast**
  (difference in size, value, weight, shape, texture, direction, density),
  **Repetition** (same fonts, colours, spacing, icon style — consistency is
  what makes separate decisions read as one system), **Alignment** (every
  element shares an edge, centre or grid line with something else; pick one
  primary alignment and keep it), **Proximity** (related things close,
  unrelated things separated — the space *between* groups should be clearly
  larger than the space *within* a group, roughly 1.5–2×)
  ([Made Good Designs](https://madegooddesigns.com/graphic-design-principles/),
  [RankNest](https://ranknest.com/en/knowledge-hub/design-principles-every-graphic-designer-should-know/)).
- **Grids are the invisible architecture.** Manuscript (text block), column
  (2/3/6/12 — 12 is standard because it divides by 2, 3, 4 and 6), modular
  (columns × rows) and baseline grids (text sits on shared lines). Margins,
  gutters and modules are the parts; on web they must reflow (12 columns
  desktop → 4 phone). The **8-point grid** is the professional spacing
  backbone: values from 4/8/12/16/24/32/48/64/96, with inner-group gaps
  smaller than between-group gaps
  ([Nasr — principles of design](https://mahmoudnasr.com/principles-of-design/),
  [layout principles guide](https://www.imagine.art/blogs/layout-design-principles),
  [8-point grid explainer](https://onylogy.com/case-study/8-point-grid-system/)).
- **White space is functional**, not leftover: it isolates the focal point,
  creates pathways for the eye, and its absence is the most common amateur
  tell. It doesn't have to be white — charcoal parchment is white space too.
- **Balance** can be symmetrical (certificates, currency, posters) or
  asymmetrical; an unbalanced layout feels like it's about to tip over.

### 1.2 Typography

- **Two typefaces, sometimes three.** One display, one text, optionally one
  mono for data/labels. Canva's guidance and every professional system agree:
  more families = noise. Build hierarchy from size + weight + spacing + case,
  not from adding fonts ([Canva — web design basics](https://www.canva.com/learn/everything-you-need-to-know-about-web-design/)).
- **Modular scale:** multiply by a fixed ratio (e.g. 1.25 → 16/20/25/31/39px)
  so every level relates to every other. Limit a layout to 3–4 size levels.
- **Body copy ≥ 16px**, line-height 1.4–1.5×, left-aligned on screens
  (justified text creates uneven word spacing and hurts dyslexic readers).
- **Track out short all-caps lines** (letter-spacing ~+8–15%) so they breathe;
  this is the single cheapest way to make a masthead look expensive.
- Decorative/script faces are for display only, never body or captions.

### 1.3 Colour

- A working palette is **primary + secondary + neutral(s) + one accent**.
  Value (light/dark) does more heavy lifting than hue: squint, and the
  darkest-on-light (or brightest-on-dark) elements are what get seen first.
  Spending saturation only on the primary element is what makes it primary.
- Relationships come from the wheel: complementary (opposite, high tension),
  analogous (adjacent, calm), triadic (evenly spaced, vibrant). Certificates
  and currency succeed with an *analogous, desaturated* field + one saturated
  seal accent.
- **Contrast is measured, not vibed:** WCAG AA = 4.5:1 body text, 3:1 large
  text. Save exact hex codes; check on more than one screen — and in grey,
  to confirm hierarchy survives without colour.

### 1.4 UI numbers that are not negotiable

- Spacing on the 4/8-based scale above; section gaps bigger than card gaps
  bigger than label gaps.
- **Touch targets:** Apple HIG 44×44pt, Material 48×48dp, WCAG 2.2 AA floor
  24×24 CSS px (with spacing exceptions). Cross-platform safe default:
  **44px minimum, 48px preferred**; pad the hit area, don't shrink the icon.
- Icons sit on a 24px frame (3 × 8) even when their internal strokes don't
  subdivide cleanly; optical alignment beats mathematical alignment by 1–2px.

### 1.5 The engraving vocabulary (why the wallpaper looks like it does)

The "dollar-bill / founding document" intricacy is not decoration for its own
sake — it's **security printing**:

- **Guilloché** is produced by a *geometric lathe* (rose engine): the plate
  rotates and rocks against a cutter, tracing wave after wave. A **rosette**
  is the concentric accumulation of those waves ("petals"); lines are classed
  sinusoidal (waves) or epicycloidal (loops). The patterns' job since the
  1830s has been to look *too complicated for the eye to untangle, let alone
  the hand to imitate* — machined ornament became the visual signature of
  trust itself, and it survives today on diplomas, certificates and passports
  ([ANA Money Museum — abstractions of value](https://blog.money.org/coin-collecting/abstractions-of-value),
  [Bank of Canada Museum](https://www.bankofcanadamuseum.ca/2023/03/security-is-in-the-bank-note/)).
- **Intaglio engraving**: the artist cuts reversed line-work into metal;
  shadow and volume come from *cross-hatching* and varying cut depth. Ink
  sits in the cuts; the press leaves a raised, tactile line. Vignettes on
  notes were engraved from photographs, with trees and telephone poles
  quietly removed and skies re-composed for the format
  ([Bank of Canada Museum — teaching art with currency](https://www.bankofcanadamuseum.ca/2023/02/teaching-art-with-currency/)).
- **Transferring** could reverse a motif (white lines on black) and subdivide
  one rosette into kaleidoscopic repeats — the direct ancestor of today's
  "repeat/mirror" ornament tools.

Design words to search Canva Elements with: *guilloche, rosette, engraved
border, certificate lace, filigree frame, intaglio, cross-hatch vignette,
wax seal, laurel wreath*.

---

## 2. The AP Study Hub system (as built)

### 2.1 Colour tokens

| Role | Day | Night | Use |
|---|---|---|---|
| Paper | `#f6f3ec` (warm book stock) | `#101010` (strict neutral) | Page/parchment ground |
| Ink | `#0b0b0b` | `#ededed` | Text, line work |
| Ink soft / faint | `#171717` / `#1f1f1f` | `#c4c4c4` / `#9a9a9a` | Secondary text, labels |
| Teacher's red (wallpaper accent) | `#9c3b2e` | `#e59283` | Seal, circled triangle — *the* saturated accent |
| Glass | white-tint, blurred, contrast-floored | charcoal-tint | Panels over wallpaper |

Night mode is deliberately **grayscale** for surfaces (equal R/G/B) — small
functional accents may keep colour, surfaces never take a tint.

### 2.2 Subject colours (bookbinding cloth, from `src/lib/subjects.ts`)

| Course | Ink (day) | Lit (night) | Symbol |
|---|---|---|---|
| APUSH | `#9c3b2e` | `#e59283` | Flag |
| AP Lang | `#31456b` | `#93aada` | Open book |
| AP Lit | `#423a9e` | `#a9a2e2` | Engraved rose |
| AP Seminar | `#6b3f6e` | `#c79aca` | Documents |
| AP Gov | `#2f5f56` | `#79bdb0` | Capitol |
| AP Bio | `#4f6b32` | `#a9c67e` | DNA helix |
| AP Calc | `#9a6520` | `#e0ad64` | Circled triangle |
| AP Research | `#57534a` | `#bdb5a7` | Magnifier |
| AP Macro | `#8a2f4b` | `#e59db4` | Rising graph |
| AP Env | `#21647a` | `#93cbdd` | Leaf |

### 2.3 Type

Site (self-hosted, no external requests): **Newsreader** (display/body serif),
**Public Sans** (interface), **JetBrains Mono** (labels, folios, timers),
Kalam only for hand annotations. Canva equivalents to search in Canva Fonts:

- Masthead Roman capitals → **Cinzel** (fallback: Cinzel Decorative;
  Playfair Display caps with +10% tracking)
- Display/body serif → **Cormorant Garamond**, **EB Garamond**, or
  **Libre Baskerville**
- Interface sans → **Inter** or **Source Sans 3**
- Mono labels → **Space Mono** or **IBM Plex Mono**

### 2.4 Spacing, targets, iconography

Spacing scale 4/8/12/16/24/32/48/64/96; card padding < gap between cards <
gap between sections. Interactive targets ≥44px (48 preferred). Glyphs are
single-weight line icons on a 24-unit frame (`src/components/ui/Glyphs.tsx`),
exported as 512px transparent PNGs in `public/design/glyphs/` (ink `#141414`
and white) for use anywhere — including Canva uploads.

---

## 3. Rebuilding the wallpapers in Canva — the human playbook

> Why a playbook instead of clicking "apply template": Canva's template
> gallery is a web-UI feature. The connected API can create canvases, upload
> assets, import files, export and organise folders, but it has no
> browse/apply-template operation, and this account has no Enterprise brand
> templates. Everything below is the 20–40 minute human workflow that the
> API cannot do for you — and everything the API *can* do (glyph assets in
> your library, correctly-sized template canvases in the
> **AP Study Hub — Wallpapers & Design Kit** folder) is already done.

### 3.1 Where the real templates live

- **Vintage posters** — <https://www.canva.com/posters/templates/vintage/>
  Closest matches for this style: *Beige Vintage Ornamental Announcement
  Poster*, *Cream Vintage Page Border Poster A2 Landscape*, *Gold and Brown
  Traditional Museum of History Poster*, *Brown and Beige Vintage Museum of
  History Poster*, *Beige Vintage Newspaper Poster*, *Beige and Brown
  Vintage Floral Music Poster*.
- **Diploma certificates** — <https://www.canva.com/certificates/templates/diploma/>
  Closest matches: *Beige and Brown Vintage Certificate of Appreciation*,
  *Beige and Brown Bordered Appreciation Certificate*, *Training Completion
  Certificate in Cream in Refined Traditional Style*, *Brown Decorative
  Certificate Of Completion*.
- **Desktop wallpaper** — Canva's own "Desktop Wallpapers" category for the
  correct starting canvas (or Custom size 1920×1080 / 2560×1440).

Start from one of the above, then work in the professional order:
**fonts → palette → images/elements → text** (never text first).

### 3.2 Element keyword bank (Elements panel)

| Need | Search terms |
|---|---|
| Guilloche frame | `engraved border frame`, `certificate border ornament`, `vintage filigree frame`, `ornamental page border` |
| Parchment ground | `parchment paper texture`, `old paper background`, `aged paper texture` |
| Wax seal | `wax seal stamp`, `seal laurel wreath emblem`, `red wax seal ribbon` |
| Wreath / dividers | `laurel wreath line`, `diamond divider ornament`, `vintage flourish divider` |
| Vignettes | `capitol building vintage illustration`, `engraved rose`, `open book engraving`, `quill inkpot vintage`, `DNA helix line drawing`, `microscope vintage illustration`, `document scroll tied ribbon` |
| Corner rosettes | `rosette ornament`, `medallion corner ornament`, `sunburst engraving` |

**One-artist rule:** when an illustration works, open its info panel and pull
more from the same creator/collection. Mixing styles from many artists is
what makes designs look pieced-together instead of designed.

### 3.3 Build order for the Day poster (1920×1080 or 2560×1440)

1. **Canvas + ground:** parchment texture full-bleed; add a thin double-rule
   frame inset ~4% with rosette corners (or a certificate template's border).
2. **Palette first:** set brand colours (§2.1–2.2) in the colour panel /
   Brand Kit (Pro) with exact hex — don't eyeball.
3. **Masthead (primary):** Cinzel, all caps, tracking +100–150, centred in
   the top fifth; subtitle in mono caps tracking +200, half the size. This is
   the focal point — give it the clearest space.
4. **Secondary:** open-book engraving low-centre; the ten vignettes in a loose
   arc above it, each small, muted in its subject ink, connected (or not) by
   hairline dotted orbits. Group tightly, keep the gaps *inside* the
   constellation smaller than the paper around it.
5. **Accent (use once):** brick-red wax seal bottom-right overlapping the
   frame, with the seven-square diamond. One saturated accent maximum.
6. **Tertiary:** nothing else. If a detail needs explaining, delete it.
7. **Checks:** 5-second test; squint test; greyscale test (convert a copy —
   hierarchy must survive); view at actual wallpaper size behind a phone's
   icons / desktop widgets.

**Night:** duplicate the page; swap the parchment for `#121212` texture,
recolour vector elements to `#ededed`/muted subject *lit* colours, keep the
seal red but deepened. **Phone:** custom 1170×2532; masthead moves lower
third is wrong — keep top 15% empty for the clock, seal bottom-right,
constellation compressed into the middle band.

### 3.4 Export specs

| Use | Size | Format |
|---|---|---|
| Desktop wallpaper | 2560×1440 (or 1920×1080) | JPG quality 90 / PNG |
| Phone wallpaper | 1170×2532 | JPG 90 / PNG |
| Print test | A3 landscape | PDF Print, CMYK |

---

## 4. Briefing AI like an art director

Research consensus (Envato, Styleref, Lovart, BetonAI — see references):
generators respond to *specifications*, not adjectives. "Beautiful, detailed"
produces generic. The professional workflow:

1. **Ground truth first.** Pick 3–5 existing images that are exactly the
   target aesthetic. Extract their specs (palette hex, line treatment,
   density, composition). If a new output wouldn't belong beside them, the
   brief is wrong, not the model.
2. **Write the brief like a designer, then translate it.**
   Vague → precise: ~~"warm, sophisticated"~~ → "palette: parchment #F3ECDB,
   iron-gall ink #2B2118, brick accent #9C3B2E only; no bright colours."
   ~~"nice composition"~~ → "focal point upper-centre third; ≥30% empty
   parchment; symmetrical certificate layout; subject band in lower half."
3. **Order matters:** subject → style label (pick *one*: "letterpress
   engraving poster" is a product, not an adjective) → palette with a count
   → composition anchor → complexity ceiling ("readable at 200px" or
   "magazine-cover detail") → line treatment → negatives.
4. **Negatives are load-bearing** and often respected more reliably than
   positives: "no text in image, no currency, no portraits, no gradients,
   no gloss, no watermark." Put the critical ones early.
5. **Lock a reusable STYLE BLOCK** and paste it verbatim into every asset:

   ```
   STYLE BLOCK — AP Study Hub parchment set:
   letterpress engraving poster | palette: #F3ECDB paper, #2B2118 ink,
   #9C3B2E accent only, muted subject inks | fine cross-hatched linework,
   flat matte print, visible paper grain | symmetrical certificate
   composition, generous empty parchment | no text, no gradients, no gloss,
   no photorealism, no currency
   ```

6. **One variable per iteration.** Change composition *or* palette *or*
   density — never three at once, or you won't know what fixed it.
7. **Score before you fall in love.** Four yes/no checks: (1) does it say the
   one-sentence message? (2) right style for audience/placement?
   (3) survives the target crop? (4) colours inside the specified palette?
   Fail #1 → discard regardless of beauty.
8. **Humans finish.** Replace any AI-rendered lettering with real type
   (Canva/text tool), test the image *behind the actual UI* at final size,
   and inspect for artifacts (hands, geometry, gibberish text) at 100%.

Applied retrospectively, the v1 wallpapers followed most of this instinctively
(palette lock, negatives, symmetrical certificate composition) — see §5 for
where they drifted.

---

## 5. Audit: current v1 wallpapers against §1–4

**Keep:** masthead > constellation > seal hierarchy reads in one glance;
symmetry and rope-frame give certificate authority; negative space is real;
lettering rendered clean (verified); one-accent discipline (red seal +
circled triangle) mostly held.

**Fix (via §3 rebuild or a §4 re-brief):**

1. **Night desktop is soft** — derived by upscaling a 1401px render to
   2560px. Rebuild at native size; never upscale a wallpaper.
2. **Style drift in the set** — phone vignettes render flatter/more
   saturated than the desktop engraving. One STYLE BLOCK, one artist or one
   generation spec, across all three crops.
3. **Seal square count** must be exactly seven everywhere (checklist item on
   every export — it is the logo).
4. **Accent discipline** — phone crop currently spends saturation on several
   vignettes; mute to the §2.2 inks so the seal stays the single accent.
5. **Mobile safe zone** — verify clock/notifications clearance at 1170×2532
   with real phone UI overlaid, not by eye.

---

## 6. Component assets

- Source of truth: `src/components/ui/Glyphs.tsx` (24-unit frame, 1.5 stroke).
- Exported PNGs (512×512, transparent): `public/design/glyphs/<name>-ink.png`
  and `<name>-white.png` — regenerate with `node scripts/build-glyph-pngs.mjs`.
- In Canva: **Uploads** panel → upload the PNG set once; thereafter they
  behave like any element (drag, tint via *Edit photo* limitations aside,
  resize freely). Ink set for light templates, white set for night.

## References

- Canva Learn — composition, flow & rhythm: <https://www.canva.com/learn/flow-and-rhythm/>
- Canva — web design basics: <https://www.canva.com/learn/everything-you-need-to-know-about-web-design/>
- Canva — vintage poster templates: <https://www.canva.com/posters/templates/vintage/>
- Canva — diploma certificate templates: <https://www.canva.com/certificates/templates/diploma/>
- Visual hierarchy (Design Work Life): <https://designworklife.com/visual-hierarchy-in-graphic-design/>
- Graphic design principles (Made Good Designs): <https://madegooddesigns.com/graphic-design-principles/>
- Principles of design (Nasr): <https://mahmoudnasr.com/principles-of-design/>
- 8-point grid (Onylogy): <https://onylogy.com/case-study/8-point-grid-system/>
- Banknote guilloché & the geometric lathe (ANA Money Museum): <https://blog.money.org/coin-collecting/abstractions-of-value>
- Security printing & intaglio (Bank of Canada Museum): <https://www.bankofcanadamuseum.ca/2023/03/security-is-in-the-bank-note/>
- AI art direction briefs (Styleref): <https://styleref.io/blog/ai-art-direction>
- Illustration prompt structure (Envato Elements): <https://elements.envato.com/learn/illustration-prompts>
- AI illustration guide — style blocks & scoring (Lovart): <https://www.lovart.ai/blog/ai-illustration-guide-how-to-generate-professional-artwork-from-prompts>
