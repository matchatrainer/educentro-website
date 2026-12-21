# HackerRank (`/`) Layout, Responsiveness, Tech Stack, Interaction & API Recon Report

**Source:** Built-in `browser` subagent live visit (`visited_origins: https://www.hackerrank.com`, `blocked_origins: none`, HTTP `200 OK`, title `"HackerRank - Online Coding Tests and Technical Interviews"`, no CAPTCHA or block page encountered in the normal webview browser).

**Important Note on Headless Playwright & Limitations:**
- Headless Playwright (`scripts/capture-live-recon.mjs`) received Akamai EdgeSuite `Access Denied` (`Reference #18.568cd017.1797837459.3ee1fad3`) on `https://www.hackerrank.com/`. Per compliance rules, no stealth/bypass was attempted. The error PNGs were removed.
- In the built-in browser subagent, `page.evaluate()` is disabled and external `.css` bodies returned empty text. Therefore, `getComputedStyle()` raw properties (`padding`, `margin`, `gap`, `fontSize`, `lineHeight`, `letterSpacing`, `borderRadius`, `boxShadow`, `zIndex`, `transition`, `animation`), `Range.getClientRects()`, `document.fonts`, and external stylesheet `@media` rules could not be read programmatically; where listed below, values come directly from `boundingBox()`, DOM hierarchy, `ariaSnapshot()`, inline `<style>`, `<head>`, and network request logs. Any derived values in Phase 2/3 MUST be tagged as `inferred` vs `observed`.
- **Desktop Viewport Scaling Note:** When `setViewportSize({ width: 1440, height: 900 })` was requested in the browser webview, it rendered an effective `1280x800` CSS layout viewport (`1.125x` OS/webview DPI scaling, `body.width = 1264.8px` = `1280 - 15.2px` scrollbar). At `768x1024`, `body.width = 752.8px` (`768 - 15.2px` scrollbar). At `390x844`, `body.width = 375.2px` (`390 - 14.8px` scrollbar). **Zero horizontal overflow** occurred at any viewport.

---

## 1. Tech Stack Clues (Observed — DO NOT reuse target fonts/branding/assets)
- **Framework / Build System:** Astro + custom `_sherpa` asset pipeline (`data-astro-cid-5mghp2bt`, `HrV1Page.astro_astro_type_script_index_{0,1,2}_lang.*.js`, `index.astro_astro_type_script_index_0_lang.*.js`, `sherpa-cohort.DU6ziTm_.js`). No Next.js or React runtime on `/`.
- **CSS Architecture:** Custom scoped/modular stylesheets (`global.HP7VQp5k.css`, `retained.B4ay_Qtk.css`, `hr-v1.AKl3HxBA.css`, `hr1-cv6.BGtXObvB.css`, `index.CiShGAwW.css`, `VoicePanel.COtt1DJc.css`, `SiteFooter.DIIQ6FL5.css`, `MarketingPageFrame.BjaXZIed.css`, `fonts.kGeStvxL.css`), using `.hr1-*` class conventions and CSS custom properties (e.g. `--footer-hover-easing`).
- **Target Fonts (DO NOT USE in EduCentro app):** `kalice-regular.woff2` (serif display), `satoshi-regular.woff2` (sans body; inline footer CSS references `font: 400 16px/1.6 Satoshi, sans-serif`), `inter.woff2`, `jetbrains-mono.woff2`, plus 4 hashed marketing `.woff2` files. EduCentro MUST use self-hosted Montserrat via `@fontsource/montserrat`.
- **Target Icons & Media (DO NOT USE in EduCentro app):** Custom inline `<svg>` (24–28 on page) and static `.svg`, `.webp`, `.png`, `.mp4` assets. EduCentro MUST use `lucide-react` and neutral placeholder media at matching dimensions.
- **Animation & Scroll Libraries:** GSAP + ScrollTrigger (`ScrollTrigger.Cgjl6ODA.js`, `chakra-v6-gsap._Omf3eCJ.js`), `spring.bEOO9oDq.js`, custom modules (`hr1-atmosphere`, `hr1-demo`, `hr1-interview`, `hr1-scores`, `hr1-build`, `chakra-v6-wavebars`, `chakra-v6-voice`, `chakra-v6-video`, `chakra-v6-type`). Reveal/pin classes: `.is-rv`, `.is-in`, `.is-away`, `.is-scrolly`.

## 2. Network Requests During Load (API Recon)
- 45 network requests observed on initial load:
  - **Application API calls:** **0** — `/` is a statically rendered marketing page with zero REST/GraphQL data-fetching API calls on load.
  - **Non-asset telemetry (ignored/removed in EduCentro):** `POST /cdn-cgi/rum?` (Cloudflare RUM, HTTP `200`).
  - **Assets observed (NOT downloaded):** Astro JS bundles (`200`), CSS (`200`), WOFF2 fonts (`200`), SVG/WEBP/PNG/JPG (`200`), MP4 videos (`206` partial content; `proctor-webcam-1080.mp4` aborted on later scroll/reload).

## 3. Desktop (`1440x900` requested / `1264.8px` eff. inner width) Section-by-Section Recon

Total document size: `1264.8 x 9434.94 px` (12 top-level sections/spacers).

1. **Announcement Bar (`div.hr1-banner`)** — `x=0, y=0, w=1264.8, h=42`. Role: dark surface (`surface-dark`). Badge pill `36.39 x 18` at `x=536.11, relY=12`; CTA link `146.19 x 16.33` at `x=582.5, relY=12.84` (1 line).
2. **Hero & Sticky Navbar + Trust Marquee (`section.hr1-hero`)** — `x=0, y=42, w=1264.8, h=980`. Role: light tinted/gradient surface transitioning to white at bottom.
   - **Navbar (`nav.hr1-nav` inside `.hr1-nav-dock`):** `relY=0, x=0, w=1264.8, h=72`; inner `.hr1-nav__inner` `relY=16, x=80, w=1104.8, h=40` (`80px` horizontal padding). Left: brand logo (`158x17`), 3 nav items (`56.19x14`, `64.68x14`, `44.25x14`). Right: text sign-in link, outline pill button, solid pill CTA.
   - **Hero Copy (`.hr1-hero__about`):** `relY=72, w=1264.8, h=724.05`; centered `.hr1-hero__copy` (`x=270.38, relY=311.52, w=724.04, h=225`). `h1` `w=724.04, h=88` (**1 line**). Subtitle (2 lines) + 2 CTA pills (`157.18x40` at `x=478.34, relY=496.53`; `134.93x40` at `x=651.51, relY=496.53`; `16px` gap).
   - **Trust Logo Strip (`.hr1-trust`):** `relY=796.05, w=1264.8, h=183.95`, white surface. Label `w=434.43, h=19.84` (1 line). Scrolling marquee rail `.hr1-trust__rail` (`x=80, w=1104.8, h=28.11`): **16 unique placeholder logo slots x2 = 32 items** (heights ~`13.8–22.8px`, widths ~`69–118px`).
3. **Narrative Shift (`section.hr1-row.hr1-shift`)** — `x=0, y=1022, w=1264.8, h=495.6`. White surface with subtle dashed inner container (`x=64.8`, `1135.2px` content width). 2-col split at `relY=100.8`: left `h2` (`x=64.8, w=505.94, h=124.8`, **2 lines**); right `.hr1-shift__body` (`x=670.74, w=529.26, h=294`, 2 paragraphs: `h=84` [2 lines] + `h=168` [4 lines], `42px` gap).
4. **Next-Gen Process (`section.hr1-row.hr1-ng`)** — `x=0, y=1517.6, w=1264.8, h=1148.4`. White surface. Header `.hr1-ng__head` (`x=64.8, relY=100, w=1135.2, h=321.6`): kicker `h2` (`w=1135.2, h=31.2`, **1 line**); 2 side-by-side interactive selector cards (`w=493`, gap ~`80px`, `h3` `h=62.4` [1 line]; active card tinted). Interactive preview stage below (`x=64.8, relY=469.6, w=1135.2, h=578`) containing gradient/tinted frame + UI mockup (`895.73 x 521.2`) + overlaid video pip placeholder.
5. **Scroll-Pinned Feature Accordion (`section.hr1-row.hr1-build.is-scrolly`)** — `x=0, y=2666, w=1264.8, h=2495.4` (scroll runway). White surface. Pinned `.hr1-build__pin` (`x=64.8, w=1135.2, h=655.4`): `h2` (`w=844.33, h=62.4`, **1 line**); left col (`w=430`) with 4 interactive accordion steps (`h=29.75` collapsed, `h=121.75` expanded, **1 line** titles); right col interactive showcase visual placeholder.
6. **Before / After Comparison (`section.hr1-row.hr1-ba`)** — `x=0, y=5199.4, w=1264.8, h=846.84` (`38px` spacer above & below). White surface. Centered `h2` (`x=267.21, relY=100, w=730.38, h=62.4`, **1 line**). Stage `.hr1-ba__stage` (`x=64.9, relY=210.4, w=1135, h=536.44`): dual before/after layers, **5 staggered role avatar cards** (`183.41 x 200.15`, circular avatar `98.6 x 98.6` or `114.38 x 114.38` active), central draggable divider slider (`33.3 x 33.3` handle, `aria-valuenow="50"`).
7. **Stories Grid (`section.hr1-row.hr1-voices`)** — `x=0, y=6084.24, w=1264.8, h=780.4` (`38px` spacer below). White surface. Centered `h2` (`x=337.13, relY=100, w=590.55, h=62.4`, **1 line**). 4-column card row `.hr1-voices__row` (`x=64.8, relY=210.4, w=1135.2, h=470`): each card `274.8 x 470` (`12px` gap), dark-tinted placeholder media background, placeholder logo slot (`72–96 x 24–30` at `31px` inset), placeholder quote, and Watch modal trigger button.
8. **Community / Event Promo (`section.hr1-row.hr1-omt`)** — `x=0, y=6902.64, w=1264.8, h=631.7`. White surface. 2-col split: left text (`x=64.8, relY=198.25, w=510, h=234.4`: `h2` `w=458, h=62.4` [**1 line**], body copy, pill CTA `183.85 x 40`); right visual slot (`x=622.8, relY=100, w=577.2, h=430.9`).
9. **Dual Audience Split Cards (`section.hr1-row.hr1-aud`)** — `x=0, y=7534.34, w=1264.8, h=706`. Outer white surface; inner row (`x=64.8, relY=100, w=1135.2, h=506`, `20px` gap): left card (`w=781.89, h=506`, icon slot `65.18x48.81`, 2 buttons `143.68x38` + `157.18x38`); right card (`w=333.31, h=506`, icon slot `57.79x57.79`, 1 button `166.53x38`).
10. **Bottom CTA Banner (`section.hr1-cta`)** — `x=0, y=8240.34, w=1264.8, h=295.2`. White surface. Inner (`x=80, relY=80.8, w=1104.8, h=134.4`): left `h2` (`w=491.51, h=134.4`, **2 lines**); right button group (`x=876.7, w=308.1, h=40`, `16px` gap: `157.18x40` + `134.93x40`).
11. **Site Footer (`footer.hr1-footer`)** — `x=0, y=8535.54, w=1264.8, h=899.4`. Upper white/light surface transitioning to dark/tinted decorative footer band (`Navy`/`Ink` with white/Mist/Sky text in EduCentro per contrast rules). Top (`x=80, relY=80, w=1104.8, h=617`): brand col left (`w=130`: logo + 4 `18x18` social icons spaced `34px` apart); link grid right (`x=363.6, w=821.2`, 3x2 grid: col widths `304.14`, `273.74`, `243.32`; row 1 `relY=80`, row 2 `relY=434.35`). Bottom bar (`x=80, relY=797, w=1104.8, h=22.4`): copyright left (`278.68x16`), 2 legal links right (`222.78x22.4`).
12. **Cookie Banner (`#onetrust-banner-sdk`)** — Fixed bottom (`h=88.54`). **Omitted** in EduCentro (no tracking/analytics/cookies).

## 4. Interaction Inventory
- **Sticky Navbar & Scroll Dock:** Transitions to `.is-docked` on scroll (`y=200` confirmed pinned at `top: 0`, `72px` desktop / `48px` docked tablet & mobile).
- **Navigation Mega-Menus (Click-only, NOT hover):** Clicking triggers toggles `aria-expanded="true"` and opens floating 2-col panel (`650 x 414`, `300px` + `329px`, `21px` gap).
- **Next-Gen Product Switcher:** Clicking either card toggles `aria-pressed="true"`, highlights active card, switches preview stage.
- **Scroll-Pinned Feature Accordion:** Both scroll-triggered (`.is-scrolly`) and click-interactive (`aria-pressed="true"`, active progress bar indicator), switching visual preview across 4 steps.
- **Before/After Comparison Slider:** Accessible range slider (`aria-valuenow="50"`, `33.3 x 33.3` circular handle) controlling reveal clip between before/after scenes across 5 role avatars.
- **Stories Video Modal:** Clicking any `"Watch"` button opens a dimmed full-screen modal overlay (placeholder content, keyboard `Escape` + backdrop close).
- **Trust Logo Marquee:** Continuous horizontal scrolling rail duplicating 16 placeholder slots (`prefers-reduced-motion` pauses animation).
- **Mobile/Tablet Hamburger & Drawer (`<=768px`):** `24x24` menu button opens full-screen drawer with close button, accordion groups for nav dropdowns, links, and pill CTAs.
- **Observed Transitions:** Footer links `color .4s, background-color .4s` (disabled under `prefers-reduced-motion: reduce`). OneTrust modal fade `400ms ease-in-out`. External `.hr1-*` durations unavailable -> document as inferred in Phase 2/3 specs.

## 5. Breakpoints Observed in Inline Styles & Responsive Measurements
- Inline `<style>`: `(width >= 810px) and (width <= 999.98px)`, `(width <= 809.98px)`, `(prefers-reduced-motion: reduce)`, plus `425px`, `550px`, `600px`, `769px`, `890px`, `897px`, `1024px`, `1280px` (OneTrust).
- Observed layout shifts:
  - Desktop nav (`1440px`) collapses to hamburger at `768px`.
  - Hero CTAs inline at `768px`, stacked full-width at `390px`.
  - Footer link grid 3x2 at `1440px` & `768px` (brand stacks above cols at `768px`), collapses to 2x3 at `390px`.

## 6. Responsive Comparison Table (`1440px` / `768px` / `390px`)

| Section | Desktop (`1264.8px` eff.) | Tablet (`752.8px` eff.) | Mobile (`375.2px` eff.) |
|---|---|---|---|
| Total Height / Overflow | `9434.94` (0 overflow) | `8389.08` (0 overflow) | `7988.85` (0 overflow) |
| Nav | `72px`, inline links + CTAs | `56px` (`48px` docked), `24x24` menu at `x=688.8` | `56px` (`48px` docked), `24x24` menu at `x=319.2` |
| Hero | `h=980`; `h1` `724x88` (1 line); CTAs inline (`157.2x40`, `134.9x40`) | `h=980`; `h1` `724x88` (1 line); CTAs inline | `h=800`; `h1` `338x96.8` (2 lines); CTAs stacked (`311.2x40`, `12px` gap) |
| Trust | `h=183.95`, 1-line label | `h=183.95`, 1-line label | `h=137.05`, 2-line label |
| Shift | `h=495.6`; 2-col (`505.9` `h2` [2 lines, `h=124.8`] / `529.3` body) | `h=425.6`; stacked (`671.2` `h2` [1 line, `h=52`] + body `h=172`, `56px` gap) | `h=424`; stacked centered (`309.6` `h2` [2 lines, `h=72.8`] + body `h=201.6`) |
| Next-Gen | `h=1148.4`; `h2` `h=31.2` (1 line); 2 cards side-by-side (`493px`) | `h=1199.45`; `h2` `h=31.2` (1 line); cards stacked (`643.2x82`) | `h=1126.4`; `h2` `h=26` (1 line, centered); cards stacked (`289.6x64.7`) |
| Build | `h=2495.4` (pinned); `h2` `h=62.4` (1 line); 2-col | `h=1215.54`; `h2` `h=104` (2 lines); stacked | `h=945.04`; `h2` `h=69.43` (2 lines); stacked |
| Before/After | `h=846.84`; `h2` `h=62.4` (1 line) | `h=561.13`; `h2` `h=52` (1 line) | `h=629.43`; `h2` `h=69.43` (2 lines) |
| Stories | `h=780.4`; `h2` `h=62.4` (1 line); 4-col (`274.8x470`, `12px` gap) | `h=664`; `h2` `h=52` (1 line) | `h=702.43`; `h2` `h=69.43` (2 lines); horizontal scroll slider |
| One More Thing | `h=631.7`; `h2` `h=62.4` (1 line); 2-col (`510` / `577.2`) | `h=894.16`; `h2` `h=52` (1 line); stacked | `h=708.24`; `h2` `h=34.71` (1 line); stacked (`309.6`) |
| Audience | `h=706`; 2-col (`781.9` + `333.3`, `h=506`, `20px` gap) | `h=1004`; stacked | `h=794`; stacked |
| Bottom CTA | `h=295.2`; `h2` `491.5x134.4` (2 lines); 2-col | `h=288.8`; `h2` `575.7x56` (1 line); stacked | `h=347.2`; `h2` `311.2x78.4` (2 lines); stacked |
| Footer | `h=899.4`; brand left + 3x2 cols right | `h=1000.4`; brand top + 3x2 cols (`249.2/224.3/199.3`) | `h=1398.13`; brand top + 2x3 cols (`149.6`, `12px` gap) |
