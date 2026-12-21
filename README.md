# EduCentro — Reference-Mode Prototype

An offline-first, localhost-only **EduCentro** educational platform prototype replicating the layout, spacing, responsiveness, and interaction patterns of the `/` route of `https://www.hackerrank.com/` in **reference mode**.

All visual identity, colour variables, SVG logos, favicons, Open Graph imagery, typography, and neutral placeholder content belong strictly to EduCentro (`EduCentro_Brand_Kit/`). Zero target-site branding, copy, images, videos, fonts, colours, or tracking scripts are included in the application.

---

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router)
- **UI Runtime:** React `19.3.1` & React DOM `19.3.1`
- **Language:** TypeScript `7.1.2` (`strict: true`)
- **Styling:** Tailwind CSS `4.3.5` (`@tailwindcss/postcss`) + CSS custom properties in `src/app/globals.css`
- **Typography:** Self-hosted Montserrat via `@fontsource/montserrat` (`5.3.1`, weights `300`, `400`, `500`, `600`)
- **Icons:** `lucide-react` (`1.94.0`)
- **Verification:** Playwright (`1.66.1`, offline local Chromium)

---

## Run & Verification Commands

Run all commands from the project root (`d:\Educentro.com`):

```bash
# 1. Start local development server (http://localhost:3000)
npm run dev

# 2. Run strict TypeScript type-checking
npm run typecheck

# 3. Create production build
npm run build

# 4. Serve production build locally (http://127.0.0.1:3000)
npm run start

# 5. Run automated Playwright layout, contrast, brand, and interaction verification
# (Ensure the production server is running on port 3000 first, e.g. `npm run start -- -p 3000`)
node scripts/verify-educentro.mjs
```

---

## Brand, Privacy & Compliance Summary

### EduCentro Brand Kit Rules (`EduCentro_Brand_Kit/`)
- **Colour Palette (`05_Colors/EduCentro_colors.css`):** Exposed as `--educentro-*` CSS custom properties in `src/app/globals.css`:
  - `--educentro-navy: #273772`, `--educentro-blue: #2971b7`, `--educentro-sky: #4bb3e1`, `--educentro-black: #000000`, `--educentro-white: #ffffff`, `--educentro-ink: #0b1220`, `--educentro-mist: #eef5fb`, `--educentro-slate: #5a6478`.
  - Light surfaces (`White`/`Mist`) use `Ink` for body text, `Navy` for headings, `Slate` for secondary copy, and `Blue` for text links and primary CTA buttons (with `White` text). `Sky` is never used for text on light surfaces, and `White` text is never placed on `Sky`.
  - Dark surfaces (`Navy`/`Ink`) use `White` body/heading text, `Mist` secondary text, and `Sky` links/accents.
  - All visible text satisfies WCAG AA contrast (`>= 4.5:1` normal text, `>= 3:1` large text).
- **SVG Logos (`01_Logos/SVG/` -> `public/brand/logos/`):** Copied verbatim and rendered via `src/components/ui/BrandLogo.tsx` without modifying paths, recolouring, stretching, rotating, or applying CSS filters/shadows:
  - Horizontal colour (`EduCentro_logo_horizontal_color.svg`) on light surfaces (`124px` wide in desktop navbar; `132px` wide in mobile drawer; `>= 120px` minimum).
  - Symbol-only (`EduCentro_symbol_color.svg`) in the `<= 999.98px` top navbar (`28px` wide; `>= 24px` minimum).
  - Horizontal white (`EduCentro_logo_horizontal_white.svg`) in the dark footer (`120px` wide).
  - Clear space `>=` capital `E` height enforced via `5px` wrapper padding combined with the SVG `viewBox` internal margin.
- **Typography (`@fontsource/montserrat`):** Self-hosted weights `300` (captions/badges/copyright), `400` (body paragraphs at `line-height: 1.5`), `500` (subheadings, nav items, buttons, labels), and `600` (headlines `h1`/`h2`), imported before `globals.css` in `src/app/layout.tsx`.
- **Favicons & Share Image:** `favicon.svg`, `favicon.ico`, `apple-touch-icon_512.png`, and `EduCentro_Open_Graph_share_1200x630_light.png` wired in `src/app/layout.tsx`.
- **Stationery Exclusion:** Zero phone numbers, email addresses, street addresses, or personal names from `04_Stationery/` appear anywhere in the codebase.

### Non-Deployment, Privacy & Form Stubbing
- **Localhost-Only & `noindex`:** `src/app/layout.tsx` sets `robots: { index: false, follow: false }` (`<meta name="robots" content="noindex, nofollow">`) and `metadataBase: new URL('http://localhost:3000')`. This prototype is strictly for local exploration and must not be deployed.
- **Zero External Requests & Zero Telemetry:** `next.config.ts` sets `images: { unoptimized: true }` and `poweredByHeader: false` with zero `remotePatterns`. Analytics, tracking pixels, ad tags, third-party keys, Cloudflare RUM, and cookie consent banners (`#onetrust-banner-sdk`) are completely omitted.
- **Stubbed Links & Non-Persistent Forms:** Every link or button that leaves `/` uses `href="#"`. Demo, free-trial, and login triggers open `StubActionModal` (`src/components/ui/StubActionModal.tsx`), which manages `idle`, `empty`, `loading`, `error`, and `submitted` UI states strictly in ephemeral React state—zero `fetch()` calls, zero `localStorage`/`sessionStorage`, and zero cookies. `GET /api/mock` (`src/app/api/mock/route.ts`) provides a static non-persistent sample payload (`Cache-Control: no-store`).
- **Marked Placeholders:** All institution slots, metrics, role badges, and story quotes are neutral EduCentro sample content explicitly marked `"Placeholder"` / `"Sample"`.

---

## Directory Layout

```text
d:\Educentro.com\
├── README.md                              # Project overview, run commands, brand & compliance notes
├── package.json                           # Next.js 16.5.3, React 19.3.1, TS 7.1.2, Tailwind 4.3.5, Montserrat, Lucide, Playwright
├── next.config.ts                         # unoptimized images, poweredByHeader: false, zero remotePatterns
├── tsconfig.json                          # Strict TypeScript config with @/* -> ./src/*
├── postcss.config.mjs                     # @tailwindcss/postcss plugin
├── EduCentro_Brand_Kit\                   # Source brand guidelines, colours, SVGs, favicons, OG image (04_Stationery unused)
├── docs\
│   ├── BOX_COMPARISON_REPORT.md           # Generated by scripts/verify-educentro.mjs (box deltas, contrast, interactions)
│   ├── GAP_LIST.md                        # Observed vs Inferred tokens, Akamai/DPI/SVG/Montserrat/privacy gap audit
│   ├── recon\                             # Local-only reference recon from live visit & Phase 2 extraction
│   │   ├── browser_recon.md               # Full narrative recon from built-in browser subagent
│   │   ├── reference_boxes.json           # Parent-relative reference bounding boxes (desktop/tablet/mobile)
│   │   ├── plan.md                        # 5-phase execution plan & offline verification strategy
│   │   ├── cannot_replicate.md            # Omissions, Akamai block note, absent live PNG explanation
│   │   ├── api_calls.md                   # Network log (0 app API calls) & /api/mock contract
│   │   └── tokens_and_interactions.md     # [observed] vs [inferred] tokens, colour roles, interaction inventory
│   └── components\                        # 14 Phase 3 component specification files
│       ├── AnnouncementBanner.md
│       ├── Navbar.md
│       ├── HeroSection.md
│       ├── TrustMarquee.md
│       ├── NarrativeShift.md
│       ├── NextGenSwitcher.md
│       ├── BuildAccordion.md
│       ├── BeforeAfterSlider.md
│       ├── VoicesGrid.md
│       ├── CommunityPromo.md
│       ├── DualAudienceCards.md
│       ├── BottomCtaBanner.md
│       ├── SiteFooter.md
│       └── FormStubAndMockApi.md
├── public\
│   ├── favicon.svg
│   ├── favicon.ico
│   ├── apple-touch-icon_512.png
│   └── brand\
│       ├── EduCentro_Open_Graph_share_1200x630_light.png
│       └── logos\                         # 5 verbatim EduCentro SVG logos
├── scripts\
│   ├── capture-live-recon.mjs             # Phase 1 script (hit Akamai Access Denied; no bypass attempted)
│   └── verify-educentro.mjs               # Phase 5 offline Playwright verification & BOX_COMPARISON_REPORT generator
└── src\
    ├── app\
    │   ├── layout.tsx                     # Montserrat imports, noindex/nofollow metadata, favicons, OG image
    │   ├── globals.css                    # Tailwind v4 import, --educentro-* tokens, container rules, marquee & reduced-motion
    │   ├── page.tsx                       # Page assembly of 11 sections, 3 spacers, and StubActionModal
    │   └── api\mock\route.ts              # Non-persistent GET /api/mock stub
    ├── data\
    │   └── siteContent.ts                 # Typed EduCentro placeholder content & copy
    └── components\
        ├── layout\
        │   ├── AnnouncementBanner.tsx
        │   ├── Navbar.tsx
        │   └── SiteFooter.tsx
        ├── sections\
        │   ├── HeroSection.tsx
        │   ├── TrustMarquee.tsx
        │   ├── NarrativeShift.tsx
        │   ├── NextGenSwitcher.tsx
        │   ├── BuildAccordion.tsx
        │   ├── BeforeAfterSlider.tsx
        │   ├── VoicesGrid.tsx
        │   ├── CommunityPromo.tsx
        │   ├── DualAudienceCards.tsx
        │   └── BottomCtaBanner.tsx
        └── ui\
            ├── BrandLogo.tsx
            └── StubActionModal.tsx
```
