# Ethos.com — Page Topology (Assembly Blueprint)

Target: https://www.ethos.com/ (life insurance landing page)
Stack: Next.js (CSS Modules + Cloudinary assets), self-hosted Portada (serif) + Hauss (sans) fonts. Native scroll (NO Lenis/smooth-scroll lib).

Desktop page height @1440px: **6966px**. Layout viewport locked at 1440 in capture tool (mobile inferred from CSS breakpoints).

## Z-index / overlay layers
- **Navbar**: `position: fixed`, top 0, height 64px, `z-index: 1000`, background ALWAYS transparent.
- **Dropdown scrim**: `pointer-events-none fixed inset-0 z-999 transition-opacity duration-200` — invisible dimming layer behind mega-menus (fades in when a nav dropdown opens). Minor / optional.
- Everything else is normal flow content.

## Section order (top → bottom)
| # | Component name | Y (desktop) | Height | Interaction model |
|---|----------------|------------|--------|-------------------|
| — | `Navbar` | fixed 0 | 64 | scroll-threshold color flip + hover mega-menus |
| 1 | `HeroSection` | 0 | 646 (image fills viewport) | static (bg image) |
| 2 | `TestimonialsCarousel` | 646 | 594 | **time-driven autoplay carousel**, 5 slides, dots, arrow-key nav |
| 3 | `ValuePropsSection` ("#1 no-medical-exam provider") | 1240 | 729 | static — 4 cards + CTA |
| 4 | `HowItWorksSection` | 2029 | 586 | **time-driven** — looping video left + 3 synced steps right |
| 5 | `ComparisonSection` ("Life insurance made easy") | 2676 | 947 | static — heading + comparison table + CTA |
| 6 | `WillsTrustsSection` ("Free Wills & Trusts") | 3683 | 566 | static — dark-green card, text left + phone image right |
| 7 | `FaqSection` | 4309 | 817 | **click** — 8-item single-open accordion |
| 8 | `FinalCtaSection` ("Lock in your best price today") | 5186 | 500 | static — dark-green card, text left + family photo right |
| — | `SiteFooter` | 5766 | 1199 | static — 5 link columns + socials + legal |

## Page-level layout notes
- Single vertical scroll column, max content width ~1200px centered, generous side gutters.
- Sections 3,4,5 sit on a warm off-white background (`--truffle` family). Hero + testimonials on a light mint/cream. Sections 6 & 8 are dark-green inset rounded cards on the page background. Footer is full-bleed dark green.
- The navbar overlaps the hero (transparent), so the hero must start at y=0 under the fixed nav.

## Responsive (from CSS breakpoints — primary split at 900px)
- Breakpoints in use: 600, 768, 900, 1024, 1200, 1440. Named tiers: mobile (<600), tablet (600–899), laptop+ (≥900).
- Desktop ≥900: multi-column layouts as captured.
- <900: sections collapse to single column; nav → hamburger (inferred); cards stack; comparison table stays 3-col but compresses; dark-green cards stack text above image.

## Shared primitives
- **CTA button** ("Check my price" / "Learn more"): bg `--bright-clover #59f8b1`, black text (#272727), border-radius ~12px, padding ~18px 28px, Hauss medium, hover darkens slightly. Appears in Hero, ValueProps, HowItWorks, Comparison, FinalCta.
- **Serif display headings**: Portada, weight 600, tight letter-spacing (-0.97px on 69px h1).
- **Section eyebrow / body**: Hauss.
