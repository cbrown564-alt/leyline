# Case study: Hugh Anthony

> Sources for the programme at `/work/hugh-anthony` and the homepage sheet. Facts come from `~/code/hugh-anthony` (commit 7212f23, 8 December 2026) and checks run on 9 December 2026.

## Status

Working build, not live. Deployed for review at the project's workers.dev address with `noindex`. Launch plan from `docs/proposal/` (December 2026): SEO audit report by 11 Dec, finished site by 30 Dec, soft launch 1–15 Jan 2027, full launch and analytics walkthrough end of January 2027.

## What the programme claims, and where it comes from

| Claim | Source |
| --- | --- |
| 15 pages: Home, Services + 6 trades, Portfolio + 3 case studies, Gallery, About, Contact | `site/**/index.html` |
| Old site had 6 pages | `hughanthony.co.uk/pages-sitemap.xml`, 9 Dec 2026 |
| 0 px sideways scroll on all 15 pages at 390, 768, 1440 px | Playwright, `scrollWidth - innerWidth`, 9 Dec 2026, local copy of `site/` |
| Old site: 213 px over at 768 px; clipped at 390 px (overflow hidden, so 0 px scroll but cut off) | Same check against hughanthony.co.uk, 9 Dec 2026 |
| 13 buildings on the map | `ATLAS` in `site/index.html` |
| 4 before/after sets in the gallery | `site/gallery/index.html` tabs |
| Editor (EmDash), search audit, analytics, new mark | Proposal deck: planned, not delivered. Stamped Planned / In progress |

## Dropped claims

- **1.26 s mobile load.** Measured on the pre-redesign build. Lighthouse mobile on the current build (3 runs, 9 Dec) gives LCP 3.7–4.1 s, and the old Wix homepage 3.7–7.9 s by the same method: no defensible speed claim.
- **Pre-qual pack builder.** Removed from the build on 8 December.
- **"591 px over on a phone".** A desktop render squeezed to 390 px. A phone gets the same canvas clipped, not scrolled.

## Left out on purpose

- Price, the family discount and the client contact's name (proposal deck).
- Stornoway House and Cocoa Rooms case studies, which still carry `CONFIRM` / `[...]` placeholders.
- The homepage testimonials, which are marked illustrative placeholders. New screenshots were taken with `.testimonials` hidden.
- A link to the working build.

## Screenshots

`public/images/work/hugh-anthony/`: `home-after`, `phone-home-after`, `services-after`, `gallery-after`, `haymarket-after`, `phone-map-after` were taken on 9 Dec 2026 from `site/` (1440 × 900, phone 390 × 844 at 2×, reduced motion). `services-before` comes from `prototypes/assets/work/ha-services-before.jpg`.
