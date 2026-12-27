# Recoil Frame Controls

Original anime-action interface controls for real applications: ordinary at rest, expressive on contact. Every control is a standalone HTML custom element with its own CSS, motion and artwork. No runtime dependencies.

**98 independent controls** with 99 original embedded WebP assets. See [Actions](https://github.com/brajesh31-dev/recoil-frame-controls/actions) for browser checks and [Releases](https://github.com/brajesh31-dev/recoil-frame-controls/releases) for immutable downloadable artifacts.

- [Live interactive gallery](https://brajesh31-dev.github.io/recoil-frame-controls/)
- [Installation](docs/INSTALL.md)
- [Interaction and accessibility](docs/ACCESSIBILITY.md)
- [Motion system](docs/MOTION.md)
- [API and architecture](docs/API.md)

## Quick start

Download one control file from its full demo, import via a module script, then place its custom element in a form. The real native state remains usable with keyboard, touch and pointer. Audio effects, where implemented, are optional and disabled initially.

```html
<script type="module" src="./recoil-comet-latch.js"></script>
<form><recoil-comet-latch name="enabled"></recoil-comet-latch></form>
```

Use the form value and native input/change events in application code. Components that expose object or array values serialize them for FormData. The UI never contacts a backend on its own.

## Components

| Control | Package |
|---|---|
| Comet Latch | `@brajesh31-dev/recoil-comet-latch` |
| Strike Plate | `@brajesh31-dev/recoil-strike-plate` |
| Drift Rail | `@brajesh31-dev/recoil-drift-rail` |
| Feather Check | `@brajesh31-dev/recoil-feather-check` |
| Orbit Radio | `@brajesh31-dev/recoil-orbit-radio` |
| Ink Field | `@brajesh31-dev/recoil-ink-field` |
| Backdraft Tabs | `@brajesh31-dev/recoil-backdraft-tabs` |
| Dust Progress | `@brajesh31-dev/recoil-dust-progress` |
| Spark Rating | `@brajesh31-dev/recoil-spark-rating` |
| Ribbon Toast | `@brajesh31-dev/recoil-ribbon-toast` |
| Aura Tip | `@brajesh31-dev/recoil-aura-tip` |
| Crater Intake | `@brajesh31-dev/recoil-crater-intake` |
| Command Cut | `@brajesh31-dev/recoil-command-cut` |
| Signal Aura | `@brajesh31-dev/recoil-signal-aura` |
| Fold Select | `@brajesh31-dev/recoil-fold-select` |
| Liquid Refresh | `@brajesh31-dev/recoil-liquid-refresh` |
| Wind Deck | `@brajesh31-dev/recoil-wind-deck` |
| Echo Stepper | `@brajesh31-dev/recoil-echo-stepper` |
| Flash Copy | `@brajesh31-dev/recoil-flash-copy` |
| Fan Accordion | `@brajesh31-dev/recoil-fan-accordion` |
| Afterimage Segments | `@brajesh31-dev/recoil-afterimage-segments` |
| Comet Composer | `@brajesh31-dev/recoil-comet-composer` |
| Quad Practice | `@brajesh31-dev/recoil-quad-practice` |
| Review Stamp | `@brajesh31-dev/recoil-review-stamp` |
| Charge Hold | `@brajesh31-dev/recoil-charge-hold` |
| Pulse Rating | `@brajesh31-dev/recoil-pulse-rating` |
| Notice Stack | `@brajesh31-dev/recoil-notice-stack` |
| Curl Popover | `@brajesh31-dev/recoil-curl-popover` |
| Rail Sort | `@brajesh31-dev/recoil-rail-sort` |
| Overdrive Dial | `@brajesh31-dev/recoil-overdrive-dial` |
| Calendar Leaf | `@brajesh31-dev/recoil-calendar-leaf` |
| Pigment Mixer | `@brajesh31-dev/recoil-pigment-mixer` |
| Chip Budget | `@brajesh31-dev/recoil-chip-budget` |
| Interval Timer | `@brajesh31-dev/recoil-interval-timer` |
| Index Filter | `@brajesh31-dev/recoil-index-filter` |
| Range Plumes | `@brajesh31-dev/recoil-range-plumes` |
| Tag Fan | `@brajesh31-dev/recoil-tag-fan` |
| Date Span | `@brajesh31-dev/recoil-date-span` |
| Coin Total | `@brajesh31-dev/recoil-coin-total` |
| Check Sheets | `@brajesh31-dev/recoil-check-sheets` |
| Conversion Swap | `@brajesh31-dev/recoil-conversion-swap` |
| Page Slide | `@brajesh31-dev/recoil-page-slide` |
| Step Impact | `@brajesh31-dev/recoil-step-impact` |
| Email Fold | `@brajesh31-dev/recoil-email-fold` |
| Weekly Petals | `@brajesh31-dev/recoil-weekly-petals` |
| Reading Brush | `@brajesh31-dev/recoil-reading-brush` |
| Type Scale | `@brajesh31-dev/recoil-type-scale` |
| Bookmark Pennants | `@brajesh31-dev/recoil-bookmark-pennants` |
| Cel Zoom | `@brajesh31-dev/recoil-cel-zoom` |
| Zone Orbits | `@brajesh31-dev/recoil-zone-orbits` |
| Palette Chips | `@brajesh31-dev/recoil-palette-chips` |
| Task Board | `@brajesh31-dev/recoil-task-board` |
| Report Fan | `@brajesh31-dev/recoil-report-fan` |
| Parser Braces | `@brajesh31-dev/recoil-parser-braces` |
| History Cels | `@brajesh31-dev/recoil-history-cels` |
| Query Ribbons | `@brajesh31-dev/recoil-query-ribbons` |
| Practice Shield | `@brajesh31-dev/recoil-practice-shield` |
| Capacity Cels | `@brajesh31-dev/recoil-capacity-cels` |
| Share Seam | `@brajesh31-dev/recoil-share-seam` |
| Graph Impacts | `@brajesh31-dev/recoil-graph-impacts` |
| Crop Cel | `@brajesh31-dev/recoil-crop-cel` |
| Time Track | `@brajesh31-dev/recoil-time-track` |
| CSV Frames | `@brajesh31-dev/recoil-csv-frames` |
| Contrast Split | `@brajesh31-dev/recoil-contrast-split` |
| Chord Cel | `@brajesh31-dev/recoil-chord-cel` |
| Impact Point | `@brajesh31-dev/recoil-impact-point` |
| Selection Cut | `@brajesh31-dev/recoil-selection-cut` |
| Ink Compare | `@brajesh31-dev/recoil-ink-compare` |
| Deadline Drum | `@brajesh31-dev/recoil-deadline-drum` |
| Type Alignment | `@brajesh31-dev/recoil-type-alignment` |
| Cel Transfer | `@brajesh31-dev/recoil-cel-transfer` |
| Lap Clock | `@brajesh31-dev/recoil-lap-clock` |
| Format Reel | `@brajesh31-dev/recoil-format-reel` |
| Mode Shutter | `@brajesh31-dev/recoil-mode-shutter` |
| Frame Validation | `@brajesh31-dev/recoil-frame-validation` |
| Panel Seam | `@brajesh31-dev/recoil-panel-seam` |
| Ratio Gear | `@brajesh31-dev/recoil-ratio-gear` |
| Word Seeker | `@brajesh31-dev/recoil-word-seeker` |
| Slug Press | `@brajesh31-dev/recoil-slug-press` |
| Month Wheel | `@brajesh31-dev/recoil-month-wheel` |
| Column Fold | `@brajesh31-dev/recoil-column-fold` |
| Aspect Lock | `@brajesh31-dev/recoil-aspect-lock` |
| Byte Gauge | `@brajesh31-dev/recoil-byte-gauge` |
| Preference Fold | `@brajesh31-dev/recoil-preference-fold` |
| Caption Fold | `@brajesh31-dev/recoil-caption-fold` |
| Score Balance | `@brajesh31-dev/recoil-score-balance` |
| Sheet Pager | `@brajesh31-dev/recoil-sheet-pager` |
| Mirror Cel | `@brajesh31-dev/recoil-mirror-cel` |
| Repeat Date | `@brajesh31-dev/recoil-repeat-date` |
| Alpha Ink | `@brajesh31-dev/recoil-alpha-ink` |
| Frame Snap | `@brajesh31-dev/recoil-frame-snap` |
| Legend Ink | `@brajesh31-dev/recoil-legend-ink` |
| Delta Blade | `@brajesh31-dev/recoil-delta-blade` |
| Anchor Grid | `@brajesh31-dev/recoil-anchor-grid` |
| Local Vault | `@brajesh31-dev/recoil-local-vault` |
| Schema Check | `@brajesh31-dev/recoil-schema-check` |
| Format Proof | `@brajesh31-dev/recoil-format-proof` |
| Final Impact | `@brajesh31-dev/recoil-final-impact` |

## Build and verification

`npm run check` verifies independent modules and embedded WebP assets. `npm test` runs Chromium behavior and responsive/reduced-motion checks. `npm run pack:local` and `npm run verify:install` verify the offline archives and exact installed bytes.

Original code and artwork licensed MIT. No external music, character artwork or runtime network requests in the controls.
