# EduCentro Reference Prototype — 5-Phase Execution Plan (`plan.md`)

**Project Root:** `d:\Educentro.com`
**Mode:** Reference mode prototype replicating the layout, spacing, responsiveness, and interaction patterns of `/` on `https://www.hackerrank.com/` for **EduCentro** using Next.js (`16.5.3`), React (`19.3.1`), TypeScript (`7.1.2`), Tailwind CSS (`4.3.5`), `@fontsource/montserrat` (`5.3.1`), and `lucide-react` (`1.94.0`).

---

## 1. Finalized 5-Phase Execution Plan

### Phase 1 — Live Recon & Compliance Documentation (Completed + Finalized in Milestone 0)
- **Live Reconnaissance:** Executed via the built-in `browser` subagent (`https://www.hackerrank.com/`, HTTP `200 OK`, zero target assets downloaded).
  - Narrative findings saved in `docs/recon/browser_recon.md`.
  - Structured parent-relative bounding boxes (`desktop` at `1264.8px` effective inner width, `tablet` at `752.8px`, `mobile` at `375.2px`) saved in `docs/recon/reference_boxes.json`.
- **Recon Finalization (Milestone 0):**
  - `docs/recon/plan.md` — Finalized 5-phase plan, offline sandbox verification strategy, and acceptance checklist.
  - `docs/recon/cannot_replicate.md` — Explicit record of omitted/approximated items (including why `live-390.png`, `live-768.png`, and `live-1440.png` are absent after headless Playwright hit Akamai EdgeSuite `Access Denied` and error PNGs were removed).
  - `docs/recon/api_calls.md` — Network & API log (`0` application API calls on `/`, Cloudflare RUM omitted, Akamai headless block note, `1.125x` DPI viewport scaling note).

### Phase 2 — Token Extraction, Colour Role Mapping & Interaction Inventory (Milestone 0)
- `docs/recon/tokens_and_interactions.md` —
  - Layout, spacing, container, radius, typography, z-index, and breakpoint tokens derived from `reference_boxes.json` and `browser_recon.md`, explicitly tagged `[observed]` vs `[inferred]`.
  - Full interaction inventory (sticky navbar dock + CLS-free shell, click-only mega-menus, mobile/tablet drawer, Next-Gen switcher, Build scroll-pinned accordion, Before/After accessible range slider, Voices Watch modal, Trust marquee + `prefers-reduced-motion`, StubActionModal form states) covering hover, focus, active, open/closed, loading, empty, error, sticky, and scroll-triggered states with triggers, ARIA attributes, transitions/durations/easing tagged `[observed]` vs `[inferred]`.
  - Element-by-element colour roles (`primary`, `surface`, `border`, `muted`) mapped exclusively to `--educentro-*` CSS variables from `EduCentro_Brand_Kit/05_Colors/EduCentro_colors.css` and verified against WCAG AA (`>= 4.5:1` normal, `>= 3:1` large).

### Phase 3 — Component Specifications (Milestone 0)
- **14 component specs in `docs/components/`** written strictly before any application code:
  1. `AnnouncementBanner.md`
  2. `Navbar.md`
  3. `HeroSection.md`
  4. `TrustMarquee.md`
  5. `NarrativeShift.md`
  6. `NextGenSwitcher.md`
  7. `BuildAccordion.md`
  8. `BeforeAfterSlider.md`
  9. `VoicesGrid.md`
  10. `CommunityPromo.md`
  11. `DualAudienceCards.md`
  12. `BottomCtaBanner.md`
  13. `SiteFooter.md`
  14. `FormStubAndMockApi.md`

### Phase 4 — Implementation (Milestones 1–3)
1. **Milestone 1 (Tokens, Configs, Brand Assets, Data & Mock API):**
   - `next.config.ts` (`images: { unoptimized: true }`, `poweredByHeader: false`, zero remote domains), `tsconfig.json`, `postcss.config.mjs`.
   - `src/app/globals.css` (Tailwind v4 `@import "tailwindcss";`, `--educentro-*` `:root` variables, body typography defaults, marquee keyframes, subtle dashed container border utility, `@media (prefers-reduced-motion: reduce)`).
   - `src/app/layout.tsx` (imports `@fontsource/montserrat/{300,400,500,600}.css` before `./globals.css`, `robots: { index: false, follow: false }`, favicons, OG share image, zero `04_Stationery/` details).
   - Copy verbatim brand SVGs/favicons/OG image into `public/`.
   - Build `src/components/ui/BrandLogo.tsx`, `src/data/siteContent.ts`, and `src/app/api/mock/route.ts`.
2. **Milestone 2 (Top-Half Sections):**
   - `AnnouncementBanner.tsx`, `Navbar.tsx`, `HeroSection.tsx`, `TrustMarquee.tsx`, `NarrativeShift.tsx`, `NextGenSwitcher.tsx`.
3. **Milestone 3 (Bottom-Half Sections, Footer, Modal & Page Assembly):**
   - `BuildAccordion.tsx`, `BeforeAfterSlider.tsx`, `VoicesGrid.tsx`, `CommunityPromo.tsx`, `DualAudienceCards.tsx`, `BottomCtaBanner.tsx`, `SiteFooter.tsx`, `StubActionModal.tsx`, `src/app/page.tsx`.

### Phase 5 — Offline Verification, Reporting & Gap Audit (Milestone 4)
- **README & Gap List:** `README.md` (local setup, dev/build/verify commands, non-deployment & privacy notice) and `docs/GAP_LIST.md` (observed vs inferred audit, Montserrat wrapping & logo aspect-ratio notes, Akamai/DPI notes).
- **Offline Sandbox Verification Strategy (`scripts/verify-educentro.mjs`):**
  - Because the execution environment is an offline sandbox and `www.hackerrank.com` blocks headless Playwright via Akamai EdgeSuite, Phase 5 verification runs 100% locally against the production Next.js server (`npm run build` followed by `npm run start -- -p 3000`, targeting `http://127.0.0.1:3000`) using locally installed Playwright Chromium (`chromium-1260`).
  - Compares live DOM bounding boxes (via `data-section` and `data-box` hooks) against `docs/recon/reference_boxes.json` at:
    - `1280x800` (exact match for webview `desktop` baseline; center-normalized `x` accounts for classic vs overlay scrollbars),
    - `1440x900` (verifies deterministic `max-width` container stability, `0` horizontal overflow, contrast, and interactions),
    - `768x1024` (compared against `reference_boxes.json` `tablet`),
    - `390x844` (compared against `reference_boxes.json` `mobile`).
  - Outputs `docs/BOX_COMPARISON_REPORT.md` measuring parent-relative `relY`, `width`, `height`, `padding`, `gap`, and `x` within `<= 4px` (explicitly listing any Montserrat wrapping or logo aspect-ratio exceptions).
  - Programmatically verifies WCAG AA contrast across all visible text nodes, SVG logo sizing/aspect-ratio/clear-space rules, zero console/page errors, zero external network requests, zero HackerRank strings, `<meta name="robots" content="noindex, nofollow">`, and all 9 interaction inventory items (including `prefers-reduced-motion: reduce` and zero network/storage activity on form submission).

---

## 2. Acceptance Checklist

### Layout Fidelity, Accessibility & Interaction Verification
- [ ] `npm run typecheck` (`tsc --noEmit`) passes with 0 errors.
- [ ] `npm run build` (`next build`) succeeds cleanly.
- [ ] Playwright offline verification harness compares `data-section` and `data-box` parent-relative geometry against `docs/recon/reference_boxes.json` at `1280x800` / `1440x900`, `768x1024`, and `390x844` (`<= 4px` tolerance; Montserrat wrapping exceptions explicitly documented in `docs/BOX_COMPARISON_REPORT.md`).
- [ ] Zero horizontal overflow (`scrollWidth <= innerWidth`) across all 4 tested viewports.
- [ ] Heading line counts (`h1`, `h2`, `h3`) match `reference_boxes.json` across desktop, tablet, and mobile.
- [ ] All visible text passes WCAG AA contrast (`>= 4.5:1` normal, `>= 3:1` large); no `Sky (#4bb3e1)` text on `White`/`Mist` and no `White (#ffffff)` text on `Sky (#4bb3e1)`.
- [ ] All 9 interaction inventory items (sticky `.is-docked`, click-only MegaMenu, mobile/tablet drawer, NextGenSwitcher, BuildAccordion click + scroll runway, BeforeAfterSlider range + drag, VoicesGrid modal, TrustMarquee + `prefers-reduced-motion`, StubActionModal empty/loading/error/submitted states) pass in Playwright.
- [ ] Production build runs with 0 console errors, 0 uncaught page errors, and 0 external network requests.

### Deliverables, Brand & Guardrails
- [ ] `docs/recon/` (`plan.md`, `cannot_replicate.md`, `api_calls.md`, `tokens_and_interactions.md`, `browser_recon.md`, `reference_boxes.json`), `docs/components/` (14 component specs), `README.md`, `docs/BOX_COMPARISON_REPORT.md`, `docs/GAP_LIST.md`, and full `src/` + `public/` deliverables exist in `d:\Educentro.com`.
- [ ] Zero target-site assets downloaded; zero HackerRank branding, content, fonts, or colours in `src/` or `public/`.
- [ ] All outbound links/buttons point to `#`.
- [ ] `EduCentro_Brand_Kit` rules enforced: `--educentro-*` variables, `@fontsource/montserrat` (`300`/`400`/`500`/`600`, body `line-height: 1.5`), `lucide-react` icons, verbatim SVG logos (`>= 120px` horizontal, `>= 24px` symbol-only, `>= capital E` height clear space, no redraw/recolour/stretch/effects), favicons, OG share image, and zero `04_Stationery/` contact details.
- [ ] All stats, quotes, and customer/org logo slots carry explicit `"Placeholder"` / `"Sample"` markers.
- [ ] All forms are strictly stubbed with zero `fetch` transmission and zero cookie/`localStorage`/`sessionStorage` writes; analytics, tracking pixels, ad tags, and cookie consent banners are absent; `<meta name="robots" content="noindex, nofollow">` is present.
