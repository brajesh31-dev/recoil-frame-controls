# Recoil Frame Controls

Original anime-action interface controls for real applications: ordinary at rest, expressive on contact. Every control is a standalone HTML custom element with its own CSS, motion and artwork. No runtime dependencies.

**Target:** 98 independent controls. Development status is tracked by the live gallery rather than an unverified final count.

- [Live interactive gallery](https://brajesh31-dev.github.io/recoil-frame-controls/)
- [Installation](docs/INSTALL.md)
- [Interaction and accessibility](docs/ACCESSIBILITY.md)
- [Motion system](docs/MOTION.md)
- [API and architecture](docs/API.md)

## Quick start

Download one control file from its full demo, import via a module script, then place its custom element in a form. The real native state remains usable with keyboard, touch and pointer. Audio effects are optional and disabled initially.

## Build and verification

`npm run check` verifies independent modules and embedded WebP assets. `npm test` runs Chromium behavior and responsive/reduced-motion checks. `npm run pack:local` and `npm run verify:install` verify the offline archives and exact installed bytes.

Original code and artwork licensed MIT. No external music, character artwork or runtime network requests in the controls.
