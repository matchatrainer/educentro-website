# Items Omitted or Approximated (`cannot_replicate.md`)

This document records every aspect of `https://www.hackerrank.com/` (`/`) that was intentionally omitted, blocked by compliance/environment constraints, or approximated for the **EduCentro** reference-mode prototype in `d:\Educentro.com`.

---

## 1. Absent Live Reference Screenshots (`live-390.png`, `live-768.png`, `live-1440.png`)
- **Reason for absence:** When headless Playwright (`scripts/capture-live-recon.mjs`) attempted to load `https://www.hackerrank.com/` during Phase 1 recon, Akamai EdgeSuite returned an `Access Denied` block page (`Reference #18.568cd017.1797837459.3ee1fad3`).
- **Compliance action (R3):** Per R3 ("never bypass logins, paywalls, CAPTCHAs, or rate limits, and do not probe or scan the server"), no stealth plugins, user-agent spoofing, or WAF bypass techniques were attempted, and the invalid error-page PNGs were deleted from `docs/recon/`.
- **Alternative live recon baseline:** Full live recon was performed via a normal visit in the built-in `browser` subagent (`HTTP 200 OK`, zero CAPTCHA/block page), capturing:
  - `docs/recon/browser_recon.md` (complete narrative DOM, stack, interaction, and responsive audit), and
  - `docs/recon/reference_boxes.json` (structured parent-relative bounding boxes at desktop, tablet, and mobile).
- **Impact on Phase 5:** Box comparison in Phase 5 verifies offline against `docs/recon/reference_boxes.json` rather than running live against `https://www.hackerrank.com/`.

---

## 2. Browser Subagent Measurement Constraints (`page.evaluate()` & External CSS)
- **`page.evaluate()` disabled:** In the built-in `browser` subagent, `page.evaluate()` is disabled and external `.css` files returned empty bodies. Consequently, raw `getComputedStyle()` declarations (`padding`, `margin`, `gap`, `fontSize`, `lineHeight`, `letterSpacing`, `borderRadius`, `boxShadow`, `zIndex`, `transition` durations, `animation` keyframes), `Range.getClientRects()`, `document.fonts`, and external `@media` queries could not be read programmatically.
- **Approximation:** All layout/spacing values not directly measured in `boundingBox()` or inline `<style>` are cleanly derived from observed box geometry in `reference_boxes.json` and explicitly tagged `[inferred]` in `docs/recon/tokens_and_interactions.md`, each spec in `docs/components/`, and `docs/GAP_LIST.md`.

---

## 3. Desktop Webview DPI Scaling (`1280x800` / `1264.8px` vs `1440x900`)
- When `setViewportSize({ width: 1440, height: 900 })` was requested in the browser subagent, the webview rendered at an effective **`1280x800` CSS viewport** (`1264.8px` inner width after `15.2px` classic scrollbar) due to **`1.125x` OS/webview DPI scaling**. Tablet (`768x1024`) rendered at `752.8px` inner width (`15.2px` scrollbar), and mobile (`390x844`) rendered at `375.2px` inner width (`14.8px` scrollbar).
- **Prototype handling:** Section row containers use deterministic `max-width: 1135.2px` (`1104.8px` for narrow-inset containers like navbar inner, bottom CTA inner, and footer top/bottom) so `1280x800` matches `reference_boxes.json` `desktop` within `<= 4px` while `1440x900` preserves exact centered content geometry with zero overflow.

---

## 4. Privacy, Telemetry & Cookie Banner Omissions (R3)
- **Cloudflare RUM (`POST /cdn-cgi/rum?`):** Observed in live network logs (`HTTP 200`). Completely omitted in EduCentro (zero analytics, beacons, or third-party scripts).
- **OneTrust Cookie Consent Banner (`#onetrust-banner-sdk`, `88.54px` fixed bottom):** Observed on the live site (`400ms ease-in-out` fade). Intentionally omitted because EduCentro sets zero cookies, runs zero tracking pixels, and stores zero personal data.
- **Forms & Outbound Navigation:** All forms (login, demo request, free trial) are strictly stubbed in ephemeral React state (`StubActionModal`) with zero `fetch()` submissions and zero `localStorage` / `sessionStorage` / cookie persistence. Every link/button that would leave `/` points to `href="#"`.

---

## 5. Target Brand, Media, Fonts & Icons Replaced (R1, R2)
- **Tech Stack Difference:** Live `/` uses Astro + custom `_sherpa` bundles + GSAP/ScrollTrigger. EduCentro replicates the layout and behaviour natively in Next.js App Router (`16.5.3`), React (`19.3.1`), TypeScript, Tailwind CSS (`4.3.5`), CSS transitions/sticky positioning, and React state/scroll listeners—no GSAP or Astro runtime is used.
- **Target Fonts (`Kalice`, `Satoshi`, `Inter`, `JetBrains Mono`):** Replaced with self-hosted **Montserrat** (`@fontsource/montserrat` weights `300`, `400`, `500`, `600`; body `line-height: 1.5`). Because Montserrat has slightly different glyph widths and metrics than Kalice/Satoshi, EduCentro placeholder copy is tuned to match the exact heading line counts of `reference_boxes.json`, and any residual `> 4px` height variance is documented in `docs/BOX_COMPARISON_REPORT.md` and `docs/GAP_LIST.md`.
- **Target Videos, Illustrations, Customer Logos & Testimonials:** Zero target `.mp4`, `.webp`, `.png`, `.svg`, or copy assets were downloaded. All media stages (`NextGenSwitcher`, `BuildAccordion`, `VoicesGrid`, `CommunityPromo`) use neutral EduCentro CSS/geometric UI mockup frames and `lucide-react` icons, and every customer logo, metric, and quote slot is explicitly marked `"Placeholder"` / `"Sample"`.
- **EduCentro Logo Aspect-Ratio Adaptation (`814:369` vs `158:17`):** The target navbar logo had a wide `158x17` (`9.29:1`) wordmark ratio, whereas `EduCentro_logo_horizontal_color.svg` has `viewBox="460 358 814 369"` (`2.206:1`). To honour `EduCentro_Brand_Guidelines.pdf` (no stretching/recolouring, horizontal minimum `120px` wide, clear space `>=` capital `E` height `10.21px`), desktop navbar renders `EduCentro_logo_horizontal_color.svg` at `124px` wide (`56.21px` tall + `5px` clear-space padding inside the `72px` bar), while `<= 768px` top navbar (`56px` undocked / `48px` docked) uses `EduCentro_symbol_color.svg` (`303:369`) at `28px` wide (`34.1px` tall + `5px` padding = `44.1px <= 48px`), with the full `132px` horizontal logo inside the mobile drawer.
