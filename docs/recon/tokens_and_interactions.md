# Design Tokens, Colour Roles & Interaction Inventory (`tokens_and_interactions.md`)

**Ground Truth Sources:** `docs/recon/reference_boxes.json`, `docs/recon/browser_recon.md`, `EduCentro_Brand_Kit/EduCentro_Brand_Kit/05_Colors/EduCentro_colors.css`, and `EduCentro_Brand_Kit/EduCentro_Brand_Kit/EduCentro_Brand_Guidelines.pdf`.

Every geometric, spacing, typography, radius, transition, and breakpoint value below is explicitly tagged **`[observed]`** (directly measured in `reference_boxes.json` / `browser_recon.md`) or **`[inferred]`** (cleanly derived from observed bounding boxes and inline styles because `page.evaluate()` and external `.css` bodies were unavailable in the browser subagent).

---

## 1. Breakpoints & Viewport Strategy

| Token / Breakpoint | Media Query / Rule | Tag | Observed / Derived Behaviour |
|---|---|---|---|
| `--bp-desktop-lg` | `min-width: 1440px` | `[inferred]` | Preserves `1135.2px` row / `1104.8px` narrow-inset `max-width` containers centered cleanly; `0` horizontal overflow. |
| `--bp-desktop` | `min-width: 1000px` | `[observed]` | Inline `<style>` confirmed `(width >= 810px) and (width <= 999.98px)` as the tablet upper bound (`1000px+` is full desktop: sticky `Build` runway, inline 2-col `Shift`, 2-col `NextGen` cards, 4-col `Voices`, 2-col `Audience`, inline `BottomCTA`, 3x2 `Footer`). |
| `--bp-tablet` | `768px <= width <= 999.98px` | `[observed]` | Inline `<style>` `(width >= 810px) and (width <= 999.98px)` & `(width <= 809.98px)`. At `768px`: nav collapses to hamburger (`56px` / `48px` docked), `Build` unpins & stacks, `Shift`/`NextGen`/`OneMoreThing`/`Audience`/`BottomCTA` stack, `Footer` keeps `3x2` grid below stacked brand. |
| `--bp-mobile` | `max-width: 767.98px` (ref `<= 600px` / `<= 425px`) | `[observed]` | Inline `<style>` `425px`, `550px`, `600px` breakpoints; `390px` recon: `Hero` `800px` tall, `h1` wraps 2 lines, Hero CTAs stack full-width (`311.2px`), `Voices` becomes horizontal scroll slider, `Footer` collapses to `2x3` grid (`149.6px` cols, `12px` gap). |

---

## 2. Container, Layout & Spacing Tokens

| Token | Desktop (`1264.8px` / `1440px`) | Tablet (`752.8px` / `768px`) | Mobile (`375.2px` / `390px`) | Tag |
|---|---|---|---|---|
| `--container-row-max` | `1135.2px` (`margin-inline: auto`) | `671.2px` | `311.2px` (`309.6px` for `shift`/`omt` headings) | `[observed]` |
| `--container-inset-max` | `1104.8px` (`nav__inner`, `bottom-cta`, `footer`) | `672.8px` | `311.2px` | `[observed]` |
| `--container-pad-x` | `64.8px` (row) / `80px` (inset) | `40.8px` (`~40px`) | `32px` | `[observed]` (`752.8 - 671.2 = 81.6 -> 40.8px`; `375.2 - 311.2 = 64 -> 32px`) |
| `--banner-height` | `42px` | `42px` | `42px` | `[observed]` |
| `--nav-height` | `72px` (docked `72px`) | `56px` (docked `48px`) | `56px` (docked `48px`) | `[observed]` |
| `--nav-inner-height` | `40px` (`relY: 16px`) | `40px` | `40px` | `[observed]` / `[inferred]` |
| `--section-pad-y` | `100px` (`shift` `100.8px`, `bottom-cta` `80.8px`, `footer` `80px`) | `80px`–`100px` | `48px`–`64px` | `[observed]` / `[inferred]` |
| `--section-spacer` | `38px` (between `build`, `before-after`, `voices`, `one-more-thing`) | `38px` | `24px` | `[observed]` / `[inferred]` |
| `--hero-cta-gap` | `16px` (inline) | `16px` (inline) | `12px` (stacked) | `[observed]` |
| `--shift-p-gap` | `42px` | `24px` | `20px` | `[observed]` desktop / `[inferred]` tablet & mobile |
| `--nextgen-card-gap` | `80px` | `16px` (stacked) | `12px` (stacked) | `[observed]` desktop / `[inferred]` tablet & mobile |
| `--voices-card-gap` | `12px` | `12px` | `12px` | `[observed]` |
| `--audience-card-gap` | `20px` | `20px` (stacked) | `16px` (stacked) | `[observed]` desktop / `[inferred]` tablet & mobile |
| `--footer-col-gap` | `~32px` (inside `821.2px` grid) | `~24px` | `12px` | `[inferred]` desktop & tablet / `[observed]` mobile |
| `--logo-clear-space` | `>= 10.21px` (`5px` wrapper padding + ~`6.25px` SVG viewBox margin) | `>= 5px` around `28px` symbol | `>= 5px` around `28px` symbol | `[observed]` from `EduCentro_Brand_Guidelines.pdf` p.4 |

---

## 3. Radius, Border & Elevation Tokens

| Token | Value | Tag | Usage |
|---|---|---|---|
| `--radius-pill` | `9999px` | `[inferred]` | Announcement badge (`36.39x18`), primary/secondary CTA pills (`h=40`/`h=38`), slider handle (`33.3x33.3`), placeholder tags |
| `--radius-card-lg` | `16px` | `[inferred]` | `NextGen` preview stage (`1135.2x578`), `Voices` cards (`274.8x470`), `DualAudience` cards (`h=506`), `CommunityPromo` visual (`577.2x430.9`), `StubActionModal` |
| `--radius-card-md` | `12px` | `[inferred]` | `NextGen` selector cards, `Navbar` MegaMenu panel (`650x414`), `BeforeAfter` stage (`1135x536.44`), `Build` preview stage |
| `--radius-card-sm` | `8px` | `[inferred]` | Inner UI mockup panels, `BeforeAfter` role cards (`183.41x200.15`) |
| `--border-dashed-shift` | `1px dashed rgba(90, 100, 120, 0.28)` | `[observed]` (`browser_recon.md`: "subtle dashed inner container") / `[inferred]` exact alpha | `NarrativeShift` `1135.2px` container |
| `--border-hairline` | `1px solid rgba(90, 100, 120, 0.18)` | `[inferred]` | Docked navbar bottom hairline, outline buttons, card strokes on light surfaces |
| `--shadow-popover` | `0 20px 50px rgba(11, 18, 32, 0.12)` | `[inferred]` | MegaMenu panel, modal dialog, floating PiP preview |
| `--z-sticky-nav` | `50` | `[inferred]` | Sticky Navbar shell |
| `--z-drawer` | `60` | `[inferred]` | Mobile/Tablet full-screen drawer |
| `--z-modal` | `70` | `[inferred]` | `Voices` Watch modal and `StubActionModal` |

---

## 4. Typography Tokens (`@fontsource/montserrat`)

All weights come exclusively from `@fontsource/montserrat` (`300`, `400`, `500`, `600`). Target display/body line-heights and sizes are derived from `reference_boxes.json` heights and line counts; body paragraphs strictly obey `line-height: 1.5` per `EduCentro_Brand_Guidelines.pdf` p. 6.

| Role | Font Weight | Desktop Size / Line-Height | Tablet Size / Line-Height | Mobile Size / Line-Height | Tag |
|---|---|---|---|---|---|
| `Hero h1` | `600` (SemiBold) | `64px` / `88px` (`1.375`, 1 line) | `56px`–`64px` / `88px` (1 line) | `40px` / `48.4px` (`h=96.8`, 2 lines) | `[observed]` box height & lines / `[inferred]` px size |
| `Section h2` (Large) | `600` (SemiBold) | `48px` / `62.4px` (`1.30`, 1–2 lines) | `40px` / `52px` (`1.30`, 1–2 lines) | `28px` / `34.71px` (`h=69.43`, 1–2 lines) | `[observed]` `62.4`, `52`, `69.43`, `34.71` / `[inferred]` font-size |
| `BottomCTA h2` | `600` (SemiBold) | `48px` / `67.2px` (`h=134.4`, 2 lines) | `40px` / `56px` (1 line) | `30px` / `39.2px` (`h=78.4`, 2 lines) | `[observed]` `134.4`, `56`, `78.4` / `[inferred]` font-size |
| `NextGen Kicker h2` | `600` (SemiBold) | `24px` / `31.2px` (1 line) | `24px` / `31.2px` (1 line) | `20px` / `26px` (1 line) | `[observed]` `31.2`, `26` / `[inferred]` font-size |
| `Subheading h3 / h4` | `500` (Medium) | `20px`–`24px` / `1.35` | `18px`–`22px` / `1.35` | `16px`–`18px` / `1.35` | `[inferred]` (`500` required by R2) |
| `Body Paragraph` | `400` (Regular) | `16px`–`18px` / `1.5` | `16px` / `1.5` | `15px`–`16px` / `1.5` | `[observed]` `line-height: 1.5` (R2) |
| `Nav / Button / Label` | `500` (Medium) | `14px` / `1.4` | `14px` / `1.4` | `14px` / `1.4` | `[observed]` `nav` link `h=14` / `[inferred]` size |
| `Caption / Badge / Copyright` | `300` (Light) | `12px` / `1.4` (`footer bottom h=22.4`) | `12px` / `1.4` | `12px` / `1.4` | `[observed]` R2 weight `300` |

---

## 5. Colour System & Element-by-Element Role Mappings (`EduCentro_colors.css`)

Palette variables:
- `--educentro-navy: #273772`
- `--educentro-blue: #2971b7`
- `--educentro-sky: #4bb3e1`
- `--educentro-black: #000000`
- `--educentro-white: #ffffff`
- `--educentro-ink: #0b1220`
- `--educentro-mist: #eef5fb`
- `--educentro-slate: #5a6478`

**WCAG AA Contrast Matrix (Verified):**
- `Ink (#0b1220)` on `White (#ffffff)`: **18.7:1** (PASS AAA)
- `Ink (#0b1220)` on `Mist (#eef5fb)`: **17.1:1** (PASS AAA)
- `Navy (#273772)` on `White (#ffffff)`: **10.7:1** (PASS AAA)
- `Navy (#273772)` on `Mist (#eef5fb)`: **9.8:1** (PASS AAA)
- `Slate (#5a6478)` on `White (#ffffff)`: **5.95:1** (PASS AA)
- `Slate (#5a6478)` on `Mist (#eef5fb)`: **5.44:1** (PASS AA)
- `Blue (#2971b7)` on `White (#ffffff)`: **5.05:1** (PASS AA)
- `Blue (#2971b7)` on `Mist (#eef5fb)`: **4.62:1** (PASS AA)
- `White (#ffffff)` on `Blue (#2971b7)`: **5.05:1** (PASS AA)
- `White (#ffffff)` on `Navy (#273772)`: **10.7:1** (PASS AAA)
- `White (#ffffff)` on `Ink (#0b1220)`: **18.7:1** (PASS AAA)
- `Mist (#eef5fb)` on `Navy (#273772)`: **9.8:1** (PASS AAA)
- `Mist (#eef5fb)` on `Ink (#0b1220)`: **17.1:1** (PASS AAA)
- `Sky (#4bb3e1)` on `Navy (#273772)`: **4.53:1** (PASS AA)
- `Sky (#4bb3e1)` on `Ink (#0b1220)`: **7.97:1** (PASS AAA)
- `Ink (#0b1220)` on `Sky (#4bb3e1)`: **8.24:1** (PASS AAA)
- **FORBIDDEN COMBINATIONS:**
  - `Sky (#4bb3e1)` text on `White` / `Mist` (~`2.36:1` — FAIL)
  - `White (#ffffff)` text on `Sky (#4bb3e1)` (`2.33:1` — FAIL)

### Element-by-Element Mapping Table

| Component / Element | `surface` | `primary` (Heading / CTA / Link) | `muted` (Body / Secondary) | `border` |
|---|---|---|---|---|
| `AnnouncementBanner` | `--educentro-ink` | Badge: `--educentro-sky` bg + `--educentro-ink` text; Link: `--educentro-white` | `--educentro-mist` | `rgba(238,245,251,0.15)` |
| `Navbar` (undocked / docked) | `transparent` -> `rgba(255,255,255,0.92)` + `backdrop-blur` | Nav triggers: `--educentro-ink`; Primary CTA: `--educentro-blue` bg + `--educentro-white` text (hover `--educentro-navy`) | MegaMenu subtext: `--educentro-slate` | Docked bottom / outline btn: `rgba(90,100,120,0.22)` |
| `HeroSection` | `linear-gradient(180deg, var(--educentro-mist) 0%, var(--educentro-white) 100%)` | `h1`: `--educentro-navy`; Primary CTA: `--educentro-blue`/`--educentro-white`; Secondary CTA: `--educentro-white`/`--educentro-navy` | Subtitle: `--educentro-slate` | Secondary CTA: `--educentro-slate` (`rgba(90,100,120,0.35)`) |
| `TrustMarquee` | `--educentro-white` | Placeholder slot mark: `--educentro-navy` / `--educentro-slate` | Label: `--educentro-slate` | Placeholder pill/chip: `rgba(90,100,120,0.18)` |
| `NarrativeShift` | `--educentro-white` | `h2`: `--educentro-navy` | Body paragraphs: `--educentro-ink`; secondary note: `--educentro-slate` | `1px dashed rgba(90,100,120,0.28)` |
| `NextGenSwitcher` | Outer: `--educentro-white`; Active card & stage frame: `--educentro-mist` | `h2` / `h3`: `--educentro-navy`; Active tab rule: `--educentro-blue` | Card body: `--educentro-slate` | Inactive card: `rgba(90,100,120,0.18)`; Active: `--educentro-blue` |
| `BuildAccordion` | Outer: `--educentro-white`; Preview stage: `--educentro-mist` | `h2`: `--educentro-navy`; Active step title: `--educentro-navy`; Progress fill: `--educentro-sky` / `--educentro-blue` | Inactive title / expanded body: `--educentro-slate` / `--educentro-ink` | Step divider: `rgba(90,100,120,0.18)` |
| `BeforeAfterSlider` | Outer: `--educentro-white`; Before layer: `--educentro-mist`; After layer: `--educentro-navy` | `h2`: `--educentro-navy`; Handle: `--educentro-blue` bg + `--educentro-white` icon | Before labels: `--educentro-slate`; After labels: `--educentro-mist` | Divider line: `--educentro-sky`; Handle ring: `--educentro-white` |
| `VoicesGrid` | Outer: `--educentro-white`; Cards: `--educentro-ink` / `--educentro-navy` | `h2`: `--educentro-navy`; Watch btn: `transparent` + `--educentro-sky` text/border (hover `--educentro-navy` / `--educentro-white`) | Card quote: `--educentro-white`; Org/Badge: `--educentro-mist` | Card border: `rgba(75,179,225,0.25)` |
| `CommunityPromo` | Outer: `--educentro-white`; Visual slot: `--educentro-mist` + `--educentro-navy` accents | `h2`: `--educentro-navy`; CTA: `--educentro-blue` bg + `--educentro-white` text | Body: `--educentro-slate` / `--educentro-ink` | Visual card border: `rgba(39,55,114,0.12)` |
| `DualAudienceCards` | Left card: `--educentro-mist`; Right card: `--educentro-navy` | Left `h3`: `--educentro-navy`, CTAs `--educentro-blue`/`--educentro-white` & outline; Right `h3`: `--educentro-white`, CTA outline `--educentro-white` on `--educentro-navy` | Left body: `--educentro-slate`; Right body: `--educentro-mist` | Left outline: `--educentro-slate`; Right outline: `rgba(238,245,251,0.45)` |
| `BottomCtaBanner` | `--educentro-white` | `h2`: `--educentro-navy`; Primary CTA: `--educentro-blue`/`--educentro-white`; Secondary: `--educentro-white`/`--educentro-navy` | N/A | Secondary CTA: `rgba(90,100,120,0.35)` |
| `SiteFooter` | Top `24px` gradient `--educentro-white` -> `--educentro-navy`; Main band `--educentro-navy` / `--educentro-ink` | Headings: `--educentro-white`; Link hover: `--educentro-sky` | Link default & copyright: `--educentro-mist` | Subtle top rule: `rgba(238,245,251,0.14)` |
| `StubActionModal` | Backdrop: `rgba(11,18,32,0.65)`; Dialog: `--educentro-white` | Title: `--educentro-navy`; Submit btn: `--educentro-blue`/`--educentro-white` | Helper/privacy notice: `--educentro-slate` | Inputs: `rgba(90,100,120,0.35)` (focus `--educentro-blue`) |

---

## 6. Complete Interaction Inventory

| # | Component & Interaction | Trigger & Behaviour | States Covered | ARIA & Keyboard | Transition / Duration / Easing | Tag |
|---|---|---|---|---|---|---|
| 1 | **Navbar Sticky Dock** | `window.scrollY > 24` adds `.is-docked` inside constant-height sticky wrapper (`72px` desktop, `56px` <=`768px`, negative matching `margin-bottom`) -> `0px` CLS. | `default` (transparent over hero Mist), `sticky` / `docked` (frosted White + hairline border; `48px` <=`768px`), `hover` (`--educentro-blue` links), `focus-visible` (`2px solid --educentro-blue`) | `<nav aria-label="Primary">` | `height, background-color, border-color 220ms cubic-bezier(0.22, 1, 0.36, 1)` | `[observed]` `.is-docked` & `48px`/`72px` / `[inferred]` `24px` threshold & `220ms` easing |
| 2 | **Navbar Mega-Menus** | **Click-only (NOT hover).** Clicking 1 of 3 triggers toggles floating `650x414` 2-col panel (`300px` featured + `329px` links, `21px` gap). Clicking outside or pressing `Escape` closes it. | `closed`, `open`, `hover` (item tint `--educentro-mist`), `focus-visible`, `active` | `aria-expanded="true\|false"`, `aria-controls`, `Escape` returns focus to trigger | `opacity, transform 180ms ease-out` | `[observed]` click-only, `aria-expanded`, `650x414` / `[inferred]` `180ms ease-out` |
| 3 | **Mobile/Tablet Drawer** (`<= 768px`) | `24x24` `Menu` icon button opens full-screen drawer (`132px` horizontal logo, `X` close, expandable accordion nav groups, `#` links, pill CTAs). Locks `body.style.overflow` (cleaned up on unmount). | `closed`, `open`, `accordion-expanded`, `hover`, `focus-visible` | `role="dialog"`, `aria-modal="true"`, `aria-expanded` on accordions, `Escape` closes & restores focus | `opacity 200ms ease-out` | `[observed]` `24x24` menu, drawer anatomy / `[inferred]` `200ms` |
| 4 | **Next-Gen Switcher** | Clicking either selector card (`493px` desktop) activates `aria-pressed="true"`, applies `--educentro-mist` fill + `--educentro-blue` border, and swaps the `1135.2x578` mockup stage + PiP card. | `active` (tab 0 or 1), `inactive`, `hover` (border tint), `focus-visible` | `<button type="button" aria-pressed="true\|false">` | `background-color, border-color, opacity 240ms ease-out` | `[observed]` `aria-pressed`, card dimensions / `[inferred]` `240ms` |
| 5 | **Build Feature Accordion + Scroll Runway** | Desktop (`>= 1000px`) pins `655.4px` inner container (`position: sticky; top: 96px`) across `2495.4px` runway. Scroll position advances active step (`0..3`); clicking any step overrides scroll tracking (`~1000ms` lock or until next threshold) so manual clicks are never overwritten. `<= 999px`: unpinned stacked accordion. | `collapsed` (`29.75px`), `expanded` (`121.75px`), `sticky`, `scroll-triggered`, `hover`, `focus-visible` | `<button aria-expanded="true\|false" aria-pressed="true\|false">` | `max-height, opacity 260ms ease-out`; progress bar `width 300ms linear` | `[observed]` `.is-scrolly`, `29.75/121.75`, `aria-pressed` / `[inferred]` `top: 96px`, `1000ms` click lock, `260ms` |
| 6 | **Before/After Comparison Slider** | Range slider (`min=10, max=90, default=50`) + pointer drag (`onPointerDown`/`onPointerMove`) on `33.3x33.3` circular handle updates `clip-path: inset(0 ${100 - value}% 0 0)` across the 5 role avatar cards. | `default` (`50`), `dragging` (`active`), `hover`, `focus-visible` (ring on handle) | `<input type="range" min={10} max={90} value={value} aria-label="..." aria-valuenow={value} />` | Direct pointer/range update (`0ms` while dragging); `clip-path 120ms ease-out` on keyboard step | `[observed]` `33.3x33.3` handle, `aria-valuenow="50"` / `[inferred]` `10..90` clamp & `120ms` |
| 7 | **Voices Watch Modal** | Clicking any card's `"Watch"` button opens accessible placeholder story dialog with transcript summary & neutral media frame. Moves focus to Close button on open, locks `body.style.overflow` (cleaned up on unmount), closes on Escape/backdrop/Close, restores focus to trigger. | `closed`, `open`, `hover` (card lift / btn tint), `focus-visible` | `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `Escape` close | `opacity 200ms ease-out` | `[observed]` dimmed full-screen modal / `[inferred]` `200ms` |
| 8 | **Trust Marquee & Reduced Motion** | Seamless horizontal CSS `@keyframes marquee` translating duplicated `16 x 2 = 32` placeholder slots (`-50%`). Pauses immediately under `@media (prefers-reduced-motion: reduce)`. | `running`, `paused` (`hover` optional or `prefers-reduced-motion: reduce`) | `aria-hidden="true"` on duplicate track; `aria-label` on primary slots | `transform 36s linear infinite` | `[observed]` 16x2 slots & `prefers-reduced-motion` pause / `[inferred]` `36s linear` |
| 9 | **Footer & General Link Transitions** | Smooth colour/background transitions on hover/focus; disabled under `prefers-reduced-motion: reduce`. | `default`, `hover` (`--educentro-sky` on dark, `--educentro-blue` on light), `focus-visible` | Standard `<a>` with `href="#"` | `color 0.4s, background-color 0.4s` | `[observed]` exact `0.4s` in inline footer CSS |
| 10 | **StubActionModal (Demo / Trial / Login)** | Intercepts `#` header/hero/audience/CTA triggers (`e.preventDefault()`). Strictly ephemeral local state: zero `fetch()`, zero storage/cookies. | `idle`, `empty` (blank validation error), `loading` (`350ms` simulated spinner), `error` (simulated non-functional notice), `submitted` (confirmation banner: zero data sent/stored), `focus-visible` | `role="dialog"`, `aria-modal="true"`, `role="alert"` on error/empty, `aria-busy` on loading, `Escape` close | `opacity 180ms ease-out` | `[inferred]` required by R3 & R4 interaction states |
