# The Ogopogo Extreme Triathlon — Design System

A brand and product design system for **The Ogopogo Extreme Triathlon**, an extreme triathlon held on the unceded territory of the Syilx Okanagan Nation, in Penticton, British Columbia, Canada.

> Face the legend. Three races, one valley, 19 hours.

---

## 1. What this is

The Ogopogo Extreme is a grassroots **extreme triathlon** — a long-course, self-supported race in the mould of Norseman / Patagonman, founded by Richie Sheldon after he raced Patagonman in Patagonia. Athletes are crewed by their own friends and family, who hand up supplies along the course. It runs three events:

| Race | Swim | Bike | Run | Total vert | Notes |
|------|------|------|-----|-----------|-------|
| **Ogopogo Extreme** | 3.8 km (2 loops, 5am dark start) | 183.4 km / 3,100 m | 42.2 km / 1,954 m | ~5,054 m | The main event. 19-hour cut-off. |
| **Ogopogo 3500** | 1.9 km (1 loop, sunrise) | 83.3 km / 2,160 m | 25.2 km / 1,369 m | ~3,500 m | Half distance, huge climbing. |
| **Ogopogo Extreme Relay** | — | — | — | — | Teams of 2–3 share the Extreme course. |

The day starts in the dark on **Skaha Beach**, climbs through orchards and wineries (Okanagan Falls, See Ya Later Ranch, Richter Pass, Keremeos), summits the **Apex Mountain** ski resort, and finishes with an alpine trail run over Beaconsfield and Apex mountains. Entries open September 1st; the flagship is C$500–600.

The legend itself: the **Ogopogo** — known in Syilx Okanagan teachings as *n'ha-a-itk* — is a sacred water spirit (not a "monster") that lives in Lake Okanagan, a protector connected to the balance of the valley.

### Sources this system was built from
- **Primary website:** https://www.ogopogoextremetri.com/ (Squarespace). Pages read: Home, The Races (`/the-race`), About (`/about-racelocationogopogo`). Race-rules / travel / FAQ pages exist but were not deep-read.
- **Logo + photography:** pulled directly from the site's Squarespace CDN into `assets/` (see ICONOGRAPHY).
- **Social:** [@ogopogoextremetri](https://www.instagram.com/ogopogoextremetri) · Facebook · ogopogoextremetri@gmail.com

> ⚠️ **No brand guide, Figma, or codebase was provided.** This system is an *interpretation and elevation* of the existing Squarespace site — its logo, palette and photography are real; the type system, component library, tokens and layouts are newly designed to match the brand's energy. See CAVEATS at the bottom.

---

## 2. Content fundamentals — how Ogopogo writes

The voice is **grit-meets-reverence**: punchy, challenge-driven hype for the racing, switching to humble and respectful for the land and the Syilx Nation.

- **Tone:** Epic, raw, a little intimidating. The race is sold as suffering you *choose*. Words like *brutal, punishing, grueling, conquer, epic, no walk in the park*. Then, on the About page, the register drops entirely to reverence and gratitude.
- **Person:** Mostly **second person ("you")** to put the athlete on the course — *"You have 19 hours to conquer the epic Ogopogo Extreme."* Shifts to **"we"** for the organisers' voice and the land acknowledgement.
- **Casing:** Display headings are **UPPERCASE**. Body is sentence case. Race names are Title Case (*Ogopogo Extreme*, *Ogopogo 3500*).
- **Numbers carry the story.** Distances, elevation and cut-offs are the hero content — always concrete: *3.8km, 182km, 3,100m, 19 hours, 5am, avg grad 8.5%, max 13.1%*. Lead with the number.
- **Indigenous language** is used with care and italicised: *n'ha-a-itk* (with the pronunciation guide "n-ha-ha-eetk"), *Syilx Okanagan Nation*. Always respectful, never mascot-ised.
- **No emoji.** No exclamation-point spam (occasional, earned). No corporate filler.
- **Safety realism:** the copy is honest about danger — *"You are responsible for your safety," "Support vehicles are not allowed on the out and back."* This candor is part of the brand.

**Example voice:**
> *"A brutal day starting at 5am with a 3.8km swim in the dark. A punishing 182km bike leg through wineries and orchards before summiting Apex Mountain… You have 19 hours to conquer the epic Ogopogo Extreme."*
>
> *"We acknowledge with deep gratitude that our triathlon takes place on the ancestral, unceded territory of the Syilx Okanagan Nation."*

**Writing checklist:** lead with a number or a verb · uppercase the shout, sentence-case the detail · never call the Ogopogo a monster · be honest about the suffering · no emoji.

---

## 3. Visual foundations

The brand lives on **near-black night**, lit by a fierce **forest-green serpent**, **scarlet** energy, and **warm bone** display type — over wide Okanagan landscape photography.

### Colour
- **Serpent Green `#1F6A33`** (primary) — the logo's dragon body. Ramp 900→100 in `tokens/colors.css`. Use for primary actions, the "run" discipline, accents on numbers.
- **Extreme Scarlet `#D11212`** (accent/energy) — the logo's water ripples and "EXTREME" wordmark. Reserved for high-energy CTAs (register), the flagship race, danger/urgency. Use sparingly — it's a shout.
- **Bone `#F4ECD6`** — the warm cream of the "OGOPOGO" wordmark; the display-ink colour on dark.
- **Ink ramp** `--ink-950 … --ink-50` — a subtly **green-tinted neutral** (not pure grey) so dark UI feels of-a-piece with the green. Page bg is `--ink-950 #080B09`, cards `--ink-800`.
- **Discipline coding:** Swim = Skaha-lake blue `#1E6F94`, Bike = Okanagan-sunset amber `#E0922B`, Run = alpine green `#2E8B43`. Used on course maps, splits, charts, discipline tags.
- Dark-first. A `.on-light` scope flips surfaces to bone/white for the rare light section. **The cream wordmark is invisible on bone** — use the serpent mark or a dark wordmark on light.

### Type
Four families, self-hosted in `assets/fonts/` (latin woff2):
- **Display — Archivo**, used **900 weight, italic, UPPERCASE, tight tracking** for headlines and race names. Echoes the heavy oblique wordmark.
- **Impact — Anton**, for the *huge race numbers* (distance, elevation, cut-off). Single weight, condensed, line-height ~0.86.
- **Body — Hanken Grotesk**, 400–800, for paragraphs, UI and labels.
- **Data — Spline Sans Mono**, for the race clock, splits, GPS and stat read-outs (tabular numerals).
> ⚠️ The actual logo wordmark font is unidentified and proprietary; **Archivo is the nearest free substitute** for the athletic display style. See CAVEATS.

### Space, shape, depth
- **4px spacing scale** (`--space-1…12`).
- **Sharp, purposeful radii** — cards `--radius-lg (12px)`, buttons `--radius-md (8px)`, pills for tags. Nothing too soft; this is an endurance brand.
- **Borders do the work on dark.** Hairline `#25302A` borders separate surfaces; elevation comes from *lighter surfaces*, not heavy shadows. Shadows (`--shadow-sm…xl`) are low and inky. Two **accent glows** (`--glow-green`, `--glow-red`) are reserved for hovered primary CTAs and live states.
- **Cards:** dark surface, 1px border, 12px radius; flagship/important cards get a 3px top stripe in green or scarlet. Race cards use a 16:9 cover photo with a bottom **scrim** and the race name set italic over it.

### Imagery
- **Real Okanagan landscape photography** — wide lakes, golden sunsets, alpine forest, dawn swims, gravel climbs. Warm, natural, available-light; not graded cold or B&W.
- Always under an **ink scrim** (`--scrim-bottom` / `--scrim-top`) so bone display type stays legible. Full-bleed heroes; rounded media inside content.
- The **serpent mark** is the recurring graphic device; it reads on dark and over photography (transparent PNG).

### Motion & states
- **Restrained, athletic motion.** `--ease-out` for most, a slight overshoot `--ease-snap` for playful moments. Durations 120/220/420ms.
- **Hover:** buttons brighten one step (+ a glow on primary/accent); cards lift `translateY(-3px)` and brighten their border.
- **Press:** buttons darken one step and nudge `translateY(1px)`.
- **Focus:** 2px green focus ring, 2px offset. No infinite decorative loops.
- Honour `prefers-reduced-motion`.

---

## 4. Iconography

The source site (Squarespace) ships **no custom icon set, no icon font, and no emoji** — it leans on photography and type. For product UI we therefore **substitute [Lucide](https://lucide.dev)** (`https://unpkg.com/lucide`), an open MIT line-icon set: 1.5–2px stroke, rounded joins, geometric — a clean, modern match for the brand's no-nonsense athletic tone.

- **Style:** outline / stroked, never filled-glyph or skeuomorphic. Keep stroke consistent with Lucide defaults.
- **Discipline glyphs:** `waves` (swim), `bike` (bike), `footprints` (run) — but the **discipline colour is the primary signal**; icons are supporting. `DisciplineTag` renders a colour dot by default and accepts an `icon` prop.
- **Common glyphs in use:** `map`, `mountain`, `calendar`, `clock`, `check`, `chevron-right`, `instagram`, `facebook`, `mail`.
- **The serpent mark** (`assets/logo-mark.png`) is the one bespoke "icon" — use it as the brand bug, favicon, and graphic accent. **Do not redraw it**; use the supplied PNG.
> ⚠️ Lucide is a *substitution*, flagged for review. If you have a preferred icon set, swap the CDN link and update this section.

---

## 5. Index / manifest

**Root**
- `styles.css` — the single entry point consumers link. `@import`s the token + base files only.
- `readme.md` — this file (brand guide + manifest).
- `SKILL.md` — Agent-Skills-compatible entry for using this system in Claude Code.

**`tokens/`** — foundations (all reachable from `styles.css`)
- `fonts.css` — 20 self-hosted `@font-face` rules (Archivo, Anton, Hanken Grotesk, Spline Sans Mono).
- `colors.css` — brand ramps, discipline + semantic colours, dark-first surface aliases, `.on-light` scope.
- `typography.css` — families, weights, type scale, line-height/tracking, helper classes.
- `spacing.css` — spacing, radii, borders, shadows/glows, layout, motion, z-index.
- `base.css` — minimal reset + on-brand element defaults.

**`guidelines/foundations/`** — 17 specimen cards for the Design System tab (Colors ×5, Type ×5, Spacing ×3, Brand ×2).

**`components/`** — reusable React primitives (compiled into the runtime bundle)
- `core/` — **Button**, **Badge**, **Card**, **Input**
- `race/` — **StatBlock**, **DisciplineTag**, **Countdown**, **RaceCard** (brand-specific)
- Each has `<Name>.jsx`, `<Name>.d.ts`, `<Name>.prompt.md`; each directory has one `@dsCard` HTML.

**`ui_kits/website/`** — interactive recreation of the marketing site
- `index.html` (boot + bundle), `boot.js` (loader), `site.css`, and section components: `Header`, `Hero`, `RacesSection`, `CoursePanel`, `AboutSection`, `RegisterSection`, `Footer`, `App`. Views: Home / The Races / About / Register (with working interest form).

**`assets/`** — `logo-full.png` (transparent), `logo-mark.png` (serpent only), `logo.webp` (original on black), 11 Okanagan photos (`photo-*.webp`), `fonts/`.

**Starting points:** Button (Core), StatBlock + RaceCard (Race), and the full Website screen.

---

## 6. Caveats & open questions

1. **No brand guide / Figma / codebase** was provided — this is an interpretation of the live Squarespace site. Colours, logo and photography are real; type, components and layout are designed by us to fit.
2. **Display font is a substitution.** The logo wordmark font is proprietary/unidentified; **Archivo** is the nearest Google Fonts match. Send the real font (or its name) and we'll swap it everywhere.
3. **Icons are substituted** (Lucide). Confirm or replace.
4. **Photography** is sampled from the public site for internal design use; confirm usage rights before any external/published output, and supply final hero imagery.
5. **Dates/prices** in the website kit (gun time July 10 2027, C$500) are illustrative — confirm the real event date and pricing.
6. The race-rules, travel and FAQ pages weren't deep-read — if those surfaces matter, point us at them.
