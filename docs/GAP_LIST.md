# Observed vs. Inferred Gap List (`docs/GAP_LIST.md`)

This document provides an explicit separation between **Observed** measurements recorded during live reconnaissance of `https://www.hackerrank.com/` (`/`) and **Inferred** implementation tokens/decisions derived for the **EduCentro** reference-mode prototype in `d:\Educentro.com`, followed by detailed gap notes covering Akamai/headless limits, DPI scaling, logo geometry, privacy omissions, and Montserrat font metric adjustments.

---

## Part 1 — Observed Baseline (Directly Recorded)

All **Observed** values come directly from the built-in `browser` subagent live visit (`HTTP 200 OK`, zero target assets downloaded) recorded in `docs/recon/browser_recon.md` and `docs/recon/reference_boxes.json`, inline `<style>` / `<head>` metadata, and `EduCentro_Brand_Kit/` source specifications:

1. **Network & API Traffic:**
   - **45** total network requests on `/`: **0** application REST/GraphQL API calls (`apiCallsOnIndex = 0`), **1** telemetry request (`POST /cdn-cgi/rum?`, HTTP `200`), and **44** static Astro/CSS/font/media asset requests.
2. **Effective Viewports & Document Dimensions:**
   - **Desktop (`1440x900` requested -> `1280x800` effective CSS viewport):** `1264.8px` inner width (`15.2px` classic scrollbar), `9434.94px` total `scrollHeight`, `0` horizontal overflow.
   - **Tablet (`768x1024`):** `752.8px` inner width (`15.2px` classic scrollbar), `8389.08px` total `scrollHeight`, `0` horizontal overflow.
   - **Mobile (`390x844`):** `375.2px` inner width (`14.8px` classic scrollbar), `7988.85px` total `scrollHeight`, `0` horizontal overflow.
3. **Observed Section & Component Geometry (`reference_boxes.json`):**
   - **Banner:** `42px` height across all viewports; badge `36.39x18` (`relY=12`), CTA `146.19x16.33` (`relY=12.84`, 1 line).
   - **Navbar:** `72px` desktop (`innerHeight=40`, `padX=80`, `width=1104.8`, horizontal logo `158x17`, 3 nav links `h=14`); `56px` undocked / `48px` docked on tablet and mobile with `24x24` hamburger button (`x=688.8` tablet, `x=319.2` mobile).
   - **Hero & Trust:** `980px` desktop/tablet (`800px` mobile); `hero-copy` at `relY=311.52` (`724.04x225` desktop); `h1` `724.04x88` (1 line desktop/tablet) and `338x96.8` (2 lines mobile); CTA pills `157.18x40` and `134.93x40` with `16px` inline gap (`311.2x40` stacked with `12px` gap mobile); Trust strip `relY=796.05`, `183.95px` desktop/tablet (`137.05px` mobile), `railWidth=1104.8`, `railHeight=28.11`, **16** unique logo slots duplicated (`32` total).
   - **Narrative Shift:** `495.6px` desktop (`padX=64.8`, `1135.2px` subtle dashed inner container, `relContentY=100.8`, `h2` `505.94x124.8` [2 lines], body `529.26x294`, `pGap=42`), `425.6px` tablet (`h2` `671.2x52` [1 line], `gap=56`), `424px` mobile (`h2` `309.6x72.8` [2 lines], centered).
   - **Next-Gen Switcher:** `1148.4px` desktop (`h2` `h=31.2` [1 line], 2 cards `w=493`, `gap=80`, `h3` `h=62.4` [1 line], stage `relY=469.6`, `1135.2x578`, mockup `895.73x521.2`), `1199.45px` tablet (`card 643.2x82` stacked), `1126.4px` mobile (`h2` `h=26`, `card 289.6x64.7` stacked).
   - **Build Accordion:** `2495.4px` desktop scroll runway (`pinHeight=655.4`, `h2` `844.33x62.4` [1 line], `leftColWidth=430`, 4 steps `stepCollapsedHeight=29.75`, `stepExpandedHeight=121.75`), `1215.54px` tablet (`h2` `h=104` [2 lines], stacked), `945.04px` mobile (`h2` `h=69.43` [2 lines], stacked).
   - **Spacers:** `38px` desktop/tablet (`24px` mobile) separating `build`, `before-after`, `voices`, and `one-more-thing`.
   - **Before / After Slider:** `846.84px` desktop (`h2` `730.38x62.4` [1 line], stage `relY=210.4`, `1135x536.44`, 5 role cards `183.41x200.15`, circular avatars `98.6` / `114.38`, handle `33.3x33.3`, `aria-valuenow="50"`), `561.13px` tablet (`h2` `h=52` [1 line]), `629.43px` mobile (`h2` `h=69.43` [2 lines]).
   - **Voices Grid:** `780.4px` desktop (`h2` `590.55x62.4` [1 line], row `relY=210.4`, `1135.2x470`, 4 cards `274.8x470`, `gap=12`, logo slot `72–96x24–30` at `31px` inset), `664px` tablet (`h2` `h=52`), `702.43px` mobile (`h2` `h=69.43` [2 lines], horizontal scroll slider).
   - **One More Thing / Community Promo:** `631.7px` desktop (`text relY=198.25`, `510x234.4`, `h2` `458x62.4` [1 line], visual `relY=100`, `577.2x430.9`, CTA `183.85x40`), `894.16px` tablet (`h2` `h=52`, stacked), `708.24px` mobile (`h2` `h=34.71` [1 line], stacked).
   - **Dual Audience Cards:** `706px` desktop (`row relY=100`, `1135.2x506`, `gap=20`, left `781.89x506` with `65.18x48.81` icon + `143.68x38` & `157.18x38` buttons, right `333.31x506` with `57.79x57.79` icon + `166.53x38` button), `1004px` tablet (stacked), `794px` mobile (stacked).
   - **Bottom CTA Banner:** `295.2px` desktop (`inner relY=80.8`, `1104.8x134.4`, `h2` `491.51x134.4` [2 lines], buttons `308.1x40`, `gap=16`), `288.8px` tablet (`h2` `575.7x56` [1 line], stacked), `347.2px` mobile (`h2` `311.2x78.4` [2 lines], stacked).
   - **Footer:** `899.4px` desktop (`top relY=80`, `1104.8x617`, `brandWidth=130` with 4 `18x18` social icons at `34px` pitch, `colsWidth=821.2` 3x2 grid `[304.14, 273.74, 243.32]`, `row2RelY=434.35`, `bottom relY=797`, `1104.8x22.4`), `1000.4px` tablet (`brandAbove=true`, 3x2 `[249.2, 224.3, 199.3]`), `1398.13px` mobile (`2x3` grid, `colWidth=149.6`, `colGap=12`).
4. **Observed Inline Styles & Interactions:**
   - Inline `<style>` media queries: `(width >= 810px) and (width <= 999.98px)`, `(width <= 809.98px)`, `(prefers-reduced-motion: reduce)`, plus `425px`, `550px`, `600px`, `769px`, `890px`, `897px`, `1024px`, `1280px`.
   - Observed interactions: `.is-docked` sticky navbar, **click-only** MegaMenu (`aria-expanded`, `650x414` panel: `300px` + `329px`, `21px` gap), `NextGen` `aria-pressed` switcher, `.is-scrolly` + clickable `Build` accordion, `Before/After` slider (`aria-valuenow="50"`), dimmed full-screen `Voices` modal, continuous duplicated Trust marquee paused under `prefers-reduced-motion: reduce`, mobile/tablet drawer, and inline footer link transition (`color .4s, background-color .4s`).

---

## Part 2 — Inferred & Derived Design Tokens

Because `page.evaluate()` was disabled in the built-in `browser` subagent and external `.css` stylesheets returned empty bodies, raw `getComputedStyle()` declarations (`padding`, `margin`, `gap`, `fontSize`, `lineHeight`, `letterSpacing`, `borderRadius`, `boxShadow`, `zIndex`, `transition`, `animation`), `Range.getClientRects()`, `document.fonts`, and external `@media` rules could not be read programmatically. The following values in `docs/recon/tokens_and_interactions.md`, `docs/components/*.md`, and `src/` were **inferred** cleanly from observed `boundingBox()` geometry and inline rules:

1. **Derived CSS Spacing, Radii, Borders & Shadows:**
   - **Breakpoints:** Unified responsive thresholds mapped to Tailwind/CSS queries: desktop `>= 1000px` (`min-[1000px]`), tablet `768px`–`999.98px`, mobile `<= 767.98px` (covering `600px`/`425px` mobile collapse).
   - **Section Vertical Padding:** `100px` desktop (`80px`–`100px` tablet, `48px`–`64px` mobile) derived from `relY` offsets (`nextGen`, `beforeAfter`, `voices`, `audience`, `oneMoreThing`).
   - **Border Radii:** Pill `9999px` (CTA buttons, announcement badge, slider handle), large card `16px` (`NextGen` stage, `Voices` cards, `DualAudience` cards, `CommunityPromo` visual, modals), medium card `12px` (`NextGen` selector cards, `MegaMenu` panel, `BeforeAfter` stage, `NarrativeShift` frame), small card `8px` (`BeforeAfter` role cards, inner UI panels).
   - **Borders & Elevation:** Subtle dashed border (`1px dashed rgba(90, 100, 120, 0.28)`), hairline dividers (`1px solid rgba(90, 100, 120, 0.18)`), popover elevation (`0 20px 50px rgba(11, 18, 32, 0.12)`), and z-index layering (`z-50` sticky nav, `z-60` mobile drawer, `z-70` modals).
   - **Footer Top Transition & Column Gaps:** `24px` White-to-Navy top gradient strip transitioning into the unified `Navy -> Ink` footer band; `~32px` desktop / `~24px` tablet footer grid column spacing inside `821.2px` / `672.8px` containers.
2. **Derived Typography Sizes:**
   - Font sizes (`62px` desktop / `58px` tablet / `40px` mobile `h1`; `48px` desktop / `36–40px` tablet / `28–30px` mobile `h2`; `24px` / `20px` kicker; `18px`–`14.5px` body at `1.5` line-height; `14px` nav/buttons; `12px` captions) inferred from observed line-box heights (`88`, `96.8`, `62.4`, `52`, `69.43`, `34.71`, `134.4`, `56`, `78.4`, `31.2`, `26`, `14`) combined with `@fontsource/montserrat` weights (`300`/`400`/`500`/`600`).
3. **Derived Interaction Timings, Thresholds & Mechanics:**
   - **Navbar Dock:** `scrollY > 24` dock threshold; `220ms cubic-bezier(0.22, 1, 0.36, 1)` height/background/border transition inside a constant-height sticky shell (`72px` desktop, `56px` tablet/mobile with negative bottom margin for `0px` CLS).
   - **MegaMenu & Modals:** `180ms`–`200ms ease-out` opacity/transform transitions, click-outside + `Escape` dismissal, and focus restoration.
   - **NextGen Switcher:** `240ms ease-out` card highlight and panel transition.
   - **Build Accordion & Scroll Runway:** `position: sticky; top: 96px` on `>= 1000px`, `260ms ease-out` accordion height transition, `300ms linear` progress bar, plus a **`1000ms` click-over-scroll precedence lock** (until timeout or scroll crosses the next step threshold) so manual step clicks are never immediately overwritten by scroll listeners.
   - **Before/After Slider:** `min=10, max=90, default=50` range input synchronized with pointer drag (`0ms` direct drag, `120ms ease-out` keyboard clip-path step), using `clip-path: inset(0 ${100 - value}% 0 0)` and responsive scaling/wrapping of the 5 role cards inside the `overflow-hidden` stage at tablet (`<= 999.98px`) and mobile (`<= 767.98px`).
   - **Trust Marquee:** `36s linear infinite` CSS `@keyframes` horizontal translation (`-50%`), paused on hover and disabled under `prefers-reduced-motion: reduce`.
   - **StubActionModal Form States:** `350ms` local loading timer transitioning across `idle`, `empty`, `loading`, `error`, and `submitted` states with zero network/storage calls.

---

## Part 3 — Key Technical, Compliance & Visual Gaps

### 1. Akamai EdgeSuite Headless Block & Absent Live PNGs
- **Issue:** During Phase 1 recon, headless Playwright (`scripts/capture-live-recon.mjs`) attempting to load `https://www.hackerrank.com/` received an Akamai EdgeSuite `Access Denied` response (`Reference #18.568cd017.1797837459.3ee1fad3`).
- **Compliance Decision (R3):** Per R3 (*"never bypass logins, paywalls, CAPTCHAs, or rate limits, and do not probe or scan the server"*), no stealth plugins, TLS/header spoofing, or WAF bypasses were attempted. Invalid error-page screenshots were deleted from `docs/recon/`.
- **Impact:** `live-390.png`, `live-768.png`, and `live-1440.png` are intentionally absent from `docs/recon/`. Instead, complete live DOM, network, interaction, and bounding-box ground truth was captured via a normal visit in the built-in `browser` subagent (`docs/recon/browser_recon.md` and `docs/recon/reference_boxes.json`), and Phase 5 verification (`scripts/verify-educentro.mjs`) runs 100% offline against the local Next.js production server (`http://127.0.0.1:3000`).

### 2. DPI Scaling (`1280x800` / `1264.8px`) & Scrollbar Width Normalization
- **Issue:** When `1440x900` was requested in the browser subagent webview, `1.125x` OS/webview DPI scaling produced an effective **`1280x800` CSS viewport** (`1264.8px` inner width after a `15.2px` classic scrollbar). Similarly, tablet (`768x1024`) had `752.8px` inner width (`15.2px` scrollbar) and mobile (`390x844`) had `375.2px` inner width (`14.8px` scrollbar). Headless Playwright Chromium uses `0px` overlay scrollbars (`1280px`, `1440px`, `768px`, `390px` inner widths).
- **Resolution:**
  - `src/app/globals.css` defines deterministic centered containers (`.educentro-row` with `max-width: 1135.2px` desktop, `671.2px` tablet, `311.2px` mobile; `.educentro-inset` with `max-width: 1104.8px` desktop, `672.8px` tablet, `311.2px` mobile).
  - Consequently, desktop content widths remain identically `1135.2px` / `1104.8px` at both `1280x800` and `1440x900`, with `0` horizontal overflow (`scrollWidth <= innerWidth`).
  - In `scripts/verify-educentro.mjs`, `x` comparisons against `reference_boxes.json` are center-normalized (comparing element offsets relative to the viewport center / parent container) so the `~15px` classic scrollbar vs `0px` overlay scrollbar difference does not produce false `x`-offset failures.

### 3. EduCentro SVG Logo Aspect Ratio (`814:369` vs `158:17`)
- **Issue:** The live desktop navbar logo used a wide wordmark (`158x17`, aspect ratio `9.29:1`). By contrast, `EduCentro_Brand_Kit/01_Logos/SVG/EduCentro_logo_horizontal_color.svg` has `viewBox="460 358 814 369"` (aspect ratio `2.206:1`), and `EduCentro_Brand_Guidelines.pdf` mandates a minimum rendered width of `120px` for horizontal logos (`24px` minimum for symbol-only), zero stretching/recolouring, and clear space `>=` capital `E` height (`10.21px` at `124px` wide).
- **Resolution (`src/components/ui/BrandLogo.tsx` & `src/components/layout/Navbar.tsx`):**
  - **Desktop (`>= 1000px`, `72px` nav):** Renders `EduCentro_logo_horizontal_color.svg` at `124px` wide (`56.21px` tall) wrapped in `5px` clear-space padding (`66.21px` total height `<= 72px`, with `py-0` on `<nav>`), keeping `>= 11.25px` total clear space (`~6.25px` internal SVG viewBox margin + `5px` wrapper padding > `10.21px`).
  - **Tablet & Mobile (`<= 999.98px`, `56px` undocked / `48px` docked nav):** A `120px`-wide horizontal logo (`54.4px` tall + `10px` padding = `64.4px`) cannot fit inside a `48px` docked bar without violating minimum width or clear-space guidelines. Therefore, the top bar uses `EduCentro_symbol_color.svg` (`viewBox="460 358 303 369"`, `0.821:1`) at `28px` wide (`34.1px` tall + `5px` padding = `44.1px <= 48px`), while the full `132px`-wide `EduCentro_logo_horizontal_color.svg` is rendered inside the mobile navigation drawer.
  - **Footer:** Renders `EduCentro_logo_horizontal_white.svg` at `120px` wide (`54.4px` tall + `5px` padding = `130px` total width, matching `brandWidth: 130`).

### 4. Privacy, Telemetry, Media & Content Omissions (R1, R2, R3)
- **Omitted Cookie Banner & Telemetry:** OneTrust (`#onetrust-banner-sdk`, `88.54px` fixed bottom) and Cloudflare RUM (`POST /cdn-cgi/rum?`) are intentionally omitted because EduCentro sets zero cookies, collects zero analytics, and transmits zero user data.
- **No Target Assets or Stack:** Target Astro bundles, `_sherpa` scripts, GSAP/ScrollTrigger runtime, `.mp4` videos, `.webp`/`.png` illustrations, and inline SVGs were never downloaded. All visual stages use neutral EduCentro CSS/geometric UI mockups and `lucide-react` icons.
- **No Invented Customer Proof:** All 16 TrustMarquee slots, NextGen metrics, Build step previews, 5 Before/After role avatars, and 4 Voices cards use neutral EduCentro educational copy explicitly marked `"Placeholder"` / `"Sample"`.
- **Non-Functional Forms & `#` Outbound Links:** Every outbound link/button points to `href="#"`. Demo/trial/login triggers open `StubActionModal` with strictly ephemeral React state and zero `fetch()` or storage writes.
- **Stationery Exclusion:** No contact information from `04_Stationery/` is used anywhere.

### 5. Montserrat Font Metric Differences & Wrapping / Padding Adjustments
- **Issue:** The live site uses `Kalice` (display serif), `Satoshi` (geometric sans), `Inter`, and `JetBrains Mono`, whereas EduCentro strictly uses `@fontsource/montserrat` (`300`, `400`, `500`, `600`, body `line-height: 1.5`). Montserrat has a wider horizontal glyph advance and slightly taller x-height than Satoshi/Kalice.
- **Adjustments Applied to Match Live Heading Line Counts & Section Heights:**
  - **Announcement Banner (`AnnouncementBanner.tsx`):** Montserrat `10px` uppercase `"NEW"` badge with `7px` horizontal padding renders at `41.19px` wide vs `36.39px` in Satoshi (`+4.8px` delta at `desktop` `1280x800` and `desktop_1440` `1440x900`), while keeping exact `18px` height and `42px` banner height.
  - **Hero `h1` (`HeroSection.tsx`):** Tuned to `62px / 88px` desktop (`724.04px` width, 1 line), `58px / 88px` tablet (`768px`–`999.98px`, 1 line), and `40px / 48.4px` mobile (`338px` width, 2 lines, `96.8px` height) with `tracking-[-0.025em]` so Montserrat wraps to the exact `1` / `1` / `2` line counts of `reference_boxes.json` without overflowing `88px` / `96.8px`.
  - **Narrative Shift `h2` & Frame (`NarrativeShift.tsx`):** Tuned to `48px / 62.4px` desktop (`505.94x124.8`, 2 lines), `36px / 52px` tablet (`671.2x52`, 1 line), and `28px / 36.4px` mobile (`309.19px` inside the `1px` dashed border vs `309.6px`, `-0.41px` delta, `72.8px` 2-line height), with frame padding adjusted (`py-[100.8px]` desktop, `py-[72px]` tablet, `py-[48px] px-0` mobile) and body paragraph sizes (`18px` desktop, `16px` tablet, `14.5px` mobile at `line-height: 1.5`) so total section heights (`495.6px` / `425.6px` / `424px`) match the reference.
  - **Next-Gen Switcher Cards (`NextGenSwitcher.tsx`):** Selector `h3` uses `24px / 62.4px` desktop, `18px / 1.35` tablet (`82px` fixed card height with `px-5 py-3`), and `15px / 1.3` mobile (`64.7px` fixed card height with `px-4 py-2`, truncated single-line description) to prevent Montserrat wrapping from inflating the stacked card heights.
  - **Build Accordion (`BuildAccordion.tsx`):** `h2` tuned to `48px / 62.4px` desktop (`844.33x62.4`, 1 line), `40px / 52px` tablet (`max-w-[440px]`, 2 lines `104px`), and `28px / 34.71px` mobile (`max-w-[311.2px]`, 2 lines `69.43px`); step titles use `whitespace-nowrap overflow-hidden text-ellipsis` (`18px` / `16px`) to guarantee 1-line collapsed titles (`min-h-[29.75px]`).
  - **Bottom CTA Banner (`BottomCtaBanner.tsx`):** `h2` tuned to `48px / 67.2px` desktop (`491.51px`, 2 lines `134.4px`), `36px / 56px` tablet (`575.7px`, 1 line `56px`), and `30px / 39.2px` mobile (2 lines `78.4px`), paired with `tracking-[-0.02em]` to keep single-line tablet wrapping in Montserrat.
  - **Verification Result (`docs/BOX_COMPARISON_REPORT.md`):** Running `node scripts/verify-educentro.mjs` passes **52 / 52** verification checks (`0` console errors, `0` uncaught page errors, `0` external requests), matches **36 / 36** heading line counts across all viewports, and achieves **227 / 229** measured box metrics within `<= 4px` with **0** unallowlisted failures. The sole allowlisted `> 4px` Montserrat-metric exception is `banner-badge.width` at `desktop` and `desktop_1440` (`41.19px` actual vs `36.39px` reference, `+4.8px` delta, caused by Montserrat `10px` uppercase `"NEW"` + `7px` horizontal padding vs Satoshi).
