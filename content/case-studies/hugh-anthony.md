# Case study: Hugh Anthony

> Sources for the programme at `/work/hugh-anthony` and the homepage sheet. Facts come from `~/code/hugh-anthony` (commit 06babd2, 10 December 2026) and checks run on 10 December 2026.

## Status

Not live. The CMS build (`emdash/`) is on staging at the `hugh-anthony-web` workers.dev address with `noindex`; the static build (`site/`) is still on the older `hugh-anthony` staging worker. Launch plan from `docs/proposal/` (December 2026): finished site by 30 Dec, soft launch 1–15 Jan 2027, full launch and analytics walkthrough end of January 2027.

## What the programme claims, and where it comes from

| Claim | Source |
| --- | --- |
| Homepage loads in 2.2 s on a phone; the old site in 3.7–4.9 s | Lighthouse 12 mobile (default throttling), largest contentful paint, three runs each, 10 Dec 2026: staging CMS build 2.1, 2.2, 2.2 s; hughanthony.co.uk 4.0, 3.7, 4.9 s. Shown as 2.2 s (median); the old median is 4.0 s |
| 450 KB against 1.3 MB (nearly three times the weight) | Same runs: 442 KiB against 1,236–1,251 KiB |
| 99 or 100 for performance in every run; old site 82–89 on mobile | Same runs, plus three desktop runs of the homepage and three mobile runs of the Haymarket case study (all 100) |
| 16 pages: Home, Services + 6 trades, Portfolio + 3 case studies, Gallery, About, Contact, Privacy | `emdash/src/pages`, staging sitemap |
| Old site had 6 pages | `hughanthony.co.uk/pages-sitemap.xml`, 9 Dec 2026 |
| 0 px sideways scroll on all 16 pages at 390, 768, 1440 px | Playwright, `scrollWidth - innerWidth`, against staging, 10 Dec 2026 |
| Old site: 213 px over at 768 px; clipped at 390 px (overflow hidden, so 0 px scroll but cut off) | Same check against hughanthony.co.uk, 9 Dec 2026 |
| 13 buildings on the map | `ATLAS` in the homepage |
| Editing in EmDash (projects, testimonials, enquiries) | `emdash/README.md`: deployed to staging. Stamped On staging |
| Search basics (sitemap, canonical links, share tags, company details) | Commit 42801a5. Switched on by `LAUNCHED` at the domain move. Stamped Built |
| Analytics events, consent-gated | Commit a7f1881. Off until a measurement ID is set. Stamped Off till launch |
| New mark: four directions with trade icons | `docs/brand/`, round one. Stamped In progress |

Accessibility in the same runs moved between 96 and 100 from run to run, so the page makes no accessibility score claim. SEO scores 69 only because staging is `noindex`.

## Dropped claims

- **1.26 s mobile load** (old before/after deck). Replaced by the 10 December measurements above, taken the same way on both sites.
- **Pre-qual pack builder.** Removed from the build on 8 December.
- **"591 px over on a phone".** A desktop render squeezed to 390 px. A phone gets the same canvas clipped, not scrolled.

## Left out on purpose

- Price, the family discount and the client contact's name (proposal deck).
- The enquiry form: tested locally only, email notices not set up.
- A link to the staging builds.

## Screenshots

`public/images/work/hugh-anthony/`: `home-after`, `phone-home-after`, `services-after`, `gallery-after`, `haymarket-after`, `phone-map-after` were taken on 10 Dec 2026 from the CMS build on staging (1440 × 900, phone 390 × 844 at 2×, reduced motion). The invented testimonials are gone from this build, so nothing is hidden. `services-before` comes from `prototypes/assets/work/ha-services-before.jpg`.
