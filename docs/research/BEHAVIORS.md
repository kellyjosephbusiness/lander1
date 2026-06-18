# Ethos.com — Behavior Bible

Findings from the interaction sweep. Reference when writing every component spec.

## Global
- **Scroll**: native browser scroll. NO Lenis / Locomotive / scroll-snap. `scroll-behavior: auto`.
- **Fonts**: Portada (serif, display/headings) — weights 400/600/700/800 + italics. Hauss (sans, body/UI) — weights 400/500/700. Self-hosted woff2.
- **Color flip is scroll-threshold based, not background-aware** (see Navbar).

## Navbar (fixed, transparent, z-1000, h64)
- Background: **always transparent** (rgba(0,0,0,0)) at every scroll position — confirmed even over the dark footer.
- **State A — at top (scrollY ≈ 0, over hero):** logo + nav links + icons are **white (#fff)**.
- **State B — scrolled (scrollY past ~hero / small threshold):** logo turns **cypress green #056257**, nav links turn **night-80 gray #5d5d5d**, icons dark. Confirmed dark even over the dark-green footer → it's a pure scroll-position threshold, NOT contrast-aware.
- **Transition:** `opacity 0.3s linear` — implemented on the live site as two stacked nav variants (`navbar` fixed + `animatedNavbar` absolute) cross-fading. Clone approach: single nav, toggle a `scrolled` class on scroll, transition colors over 0.3s.
- Nav items: Life insurance ▾, Wills & Trusts ▾, About us ▾, Agents ▾, Resources ▾ (each with caret → hover mega-menu). Right side: search icon + account/person icon.
- Mega-menu dropdowns exist (DOM contains "Life insurance 101", "Term life insurance", "No medical exam life insurance", etc.). **Scope decision:** build the closed navbar pixel-faithfully with carets; mega-menu panels are secondary (simplified or static).

## HeroSection
- Background: single static IMG `children_lying_on_grass.png` (Cloudinary), object-fit cover, fills viewport behind transparent nav. Dark enough that white text + a subtle overlay are readable.
- Content centered: Trustpilot rating row ("4.8 ★★★★★ 4,000+ reviews on Trustpilot") → serif h1 "Protect your family in minutes" (white, Portada 69px/84px, ls -0.97px) → subhead "Affordable life insurance with no medical exams. 100% online." → mint CTA "Check my price" → 3 award badges with laurel wreaths (Best/Term Life/Business Insider, #1 online/Estate Planning/[seal], Trusted/Provider/Forbes Advisor) all in white.
- No animation beyond static.

## TestimonialsCarousel — **autoplay, time-driven**
- A11y text present: "Use arrow keys to navigate testimonials, spacebar or enter to pause autoplay. On mobile, swipe left or right to navigate."
- **5 slides** (5 dot indicators; active dot is an elongated dark-green pill, inactive are small gray circles ~20px).
- Auto-advances on a timer (observed cards shift left between captures with no input).
- Each "page": a large **featured testimonial card** (dark-green card, person photo bg, 5 mint stars, name e.g. "Boomer Esiason", role e.g. "Former MVP Quarterback", quote) on the LEFT + a horizontally sliding row of **review cards** (Trustpilot / Google: logo SVG, rating "4.8/5"/"4.6/5", "4,000+ reviews"/"1,070+ reviews", quote, reviewer first name + initial) to the right.
- Featured people rotate (Boomer Esiason confirmed; others to extract during build by stepping the carousel).
- Transition between slides: horizontal translate, `transition: all` on the track.
- **Clone approach:** autoplay every ~5s, dots clickable, featured card + review cards translate. Pause on hover/focus optional.

## ValuePropsSection ("The #1 no-medical-exam, instant life insurance provider")
- Static. Serif heading with bold "#1". 4 white cards (rounded ~16px, subtle shadow), green line-art icons:
  1. Get covered in 10 minutes
  2. Up to $3 million in coverage
  3. Free will & trust worth $898
  4. Your best price from multiple carriers
- Grid: 3 columns row 1 (cards 1-3), card 4 starts a second row left-aligned. Mint CTA below, centered.
- Hover on cards: subtle (to verify) — likely slight shadow lift.

## HowItWorksSection — **time-driven (video-synced)**
- Split layout: LEFT = looping muted autoplay **VIDEO** (`2025-Term-Questions-WhiteBKGRD-v2`, Cloudinary, white background, shows the app question flow). RIGHT = "How it works:" eyebrow + serif heading "We calculate your rate in real time, so you can get covered in 10 minutes." + cycling step label + 3-segment progress bar + mint CTA.
- 3 steps cycle with the video: "1/3: Answer online questions (no med exam)" → "2/3: See your rate instantly" → "3/3: Activate your coverage". Progress bar fills the active segment.
- **Do NOT build an HTML mockup for the left — it's a video.** Embed video; drive steps with a timer matched to video loop (or video `timeupdate`).

## ComparisonSection ("Life insurance made easy")
- Static. Serif heading + subhead "See how Ethos is changing the way people buy life insurance."
- Comparison table: col headers ETHOS (dark-green highlighted column with white ETHOS logo) vs "Traditionally sold life insurance". Rows: Instant underwriting, No medical exams, Same-day coverage, Free legal will, Trusted carriers. Ethos col = white check in mint/green circle every row; Traditional col = empty gray ring (○) except "Trusted carriers" which is a green check. Mint CTA below.

## WillsTrustsSection ("Free Wills & Trusts")
- Static. Dark-green (#05594f) full-width **rounded inset card**. LEFT: serif heading "Free Wills & Trusts" (white), body paragraph, mint "Learn more" button. RIGHT: photo — hands holding a phone showing Ethos will-builder app, image has rounded corners.

## FaqSection
- **Click accordion**, single-open (all `aria-expanded=false` by default). Serif "FAQs" heading on LEFT, accordion list on RIGHT. 8 items with `+` icon (rotates to `×`/`−` when open):
  1. What does life insurance cover?
  2. What kind of life insurance does Ethos offer?
  3. But I have insurance through my employer, isn't that enough?
  4. Who is eligible to apply?
  5. How much life insurance do I need?
  6. Does Ethos offer a money-back guarantee?
  7. What makes Ethos different?
  8. Can I speak with a real person?
- Answers hidden until expanded (extract during build). Row divider lines between items.

## FinalCtaSection ("Lock in your best price today")
- Static. Dark-green rounded inset card (subtle gradient). LEFT: serif heading "Lock in your best price today" (white) + body paragraph (10% / 6 months messaging) + mint "Check my price". RIGHT: cut-out photo of a happy family (4 people embracing) overlaid on the green.

## SiteFooter (dark-green #05594f, full bleed)
- 5 columns: Contact Us / Resources / Company / Partnerships / Legal. Contact Us has two addresses (Austin + SF), phone, outlined "Email us" button, 4 social icons (Facebook, X, Instagram, LinkedIn).
- Long legal disclaimer paragraph + dated footnotes (Trustpilot as of 4/2/2026, etc.). Third-party accessibility widget icon (blue circle, bottom-left) — replicate visually or omit.

## Hover states to honor
- CTA buttons: slight bg darken on hover (clover → dark-clover-ish), cursor pointer, ~0.2s.
- Nav links: subtle color/opacity change.
- Footer links: underline / lighten on hover.
- Cards: subtle shadow lift (verify per section).
