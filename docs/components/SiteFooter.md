# Component Spec: `SiteFooter`

**File:** `src/components/layout/SiteFooter.tsx`
**Section Role:** Full-width dark-band site footer (`data-section="footer"`) with a `24px` White-to-Navy top gradient transition strip, `BrandLogo` (white horizontal) + 4 social links, 6 link columns (`3x2` desktop/tablet, `2x3` mobile), and legal bottom bar. Zero cookie banner.

---

## 1. Semantic HTML Structure & Measurement Hooks
```tsx
<footer data-section="footer" aria-label="Site footer">
  <div className="footer-transition-strip" aria-hidden="true" />
  <div className="footer-band">
    <div data-box="footer-top">
      <div data-box="footer-brand">
        <BrandLogo variant="white" width={120} />
        <ul className="social-row">
          {/* 4 18x18 Lucide social icon links (href="#") */}
        </ul>
      </div>
      <nav data-box="footer-cols" aria-label="Footer links">
        {/* 6 link groups (3x2 grid desktop/tablet, 2x3 mobile) */}
      </nav>
    </div>
    <div data-box="footer-bottom">
      <p>Copyright © 2026 EduCentro (Prototype)</p>
      <div>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Use</a>
      </div>
    </div>
  </div>
</footer>
```

---

## 2. Exact Layout & Behavioural Values

| Property | Desktop (`1264.8px` / `1440px`) | Tablet (`752.8px` / `768px`) | Mobile (`375.2px` / `390px`) | Tag |
|---|---|---|---|---|
| Total Footer height | `899.4px` | `1000.4px` | `1398.13px` | `[observed]` |
| Top gradient transition strip | `height: 24px` (`White -> Navy`) | `height: 24px` | `height: 24px` | `[observed]` SPEC contract |
| `data-box="footer-top"` | `max-width: 1104.8px; height: 617px; relY: 80px` | `max-width: 672.8px`, brand stacked above `3x2` grid | `max-width: 311.2px`, brand stacked above `2x3` grid | `[observed]` |
| `data-box="footer-brand"` | `width: 130px` (`120px` white SVG + `5px` clear space each side = `130px`) + 4 `18x18` social icons (`gap: 16px`, `34px` pitch -> `120px <= 130px`) | Stacked above cols | Stacked above cols | `[observed]` `130px`, `18x18`, `34px` pitch |
| `data-box="footer-cols"` | `width: 821.2px`, `3x2` grid (`304.14px / 273.74px / 243.32px`, row 2 `relY: 434.35`) | `3x2` grid (`249.2px / 224.3px / 199.3px`) | `2x3` grid (`149.6px` cols, `gap: 12px`) | `[observed]` |
| `data-box="footer-bottom"` | `max-width: 1104.8px; height: 22.4px; relY: 797px`, copyright left (`~278.68x16`), 2 links right (`~222.78x22.4`) | Same inside `672.8px` | Stacked inside `311.2px` | `[observed]` |

---

## 3. Colour-Role-to-Palette Mappings (WCAG AA)
- `surface` (Top strip): `linear-gradient(180deg, var(--educentro-white) 0%, var(--educentro-navy) 100%)`.
- `surface` (Main footer band): `linear-gradient(180deg, var(--educentro-navy) 0%, var(--educentro-ink) 100%)`.
- `primary` (Column group headings): `--educentro-white` (`#ffffff`, `font-weight: 500`, **10.7:1** on Navy, **18.7:1** on Ink).
- `muted` (Links & copyright): `--educentro-mist` (`#eef5fb`, `font-weight: 400` links / `300` copyright, **9.8:1** on Navy, **17.1:1** on Ink).
- `primary` (Link hover): `--educentro-sky` (`#4bb3e1`, **4.53:1** on Navy, **7.97:1** on Ink).
- `border`: Top rule above `footer-bottom`: `1px solid rgba(238, 245, 251, 0.14)`.

---

## 4. Interactive States
- **Link Hover:** `transition: color 0.4s, background-color 0.4s` (`[observed]` exact `0.4s` in live inline footer CSS), changing `--educentro-mist` -> `--educentro-sky`.
- **Social Icon Hover:** Icon color shifts `--educentro-mist` -> `--educentro-sky`.
- **Focus (`focus-visible`):** `2px solid var(--educentro-sky)` with `2px` offset.
- **Reduced Motion:** Disables `0.4s` transitions under `prefers-reduced-motion: reduce`.
- **Cookie Banner:** **Omitted** completely (R3).

---

## 5. Responsive Changes
- **Desktop (`>= 1000px`):** Brand col left (`130px`), `3x2` link grid right (`821.2px` at `x=363.6`).
- **Tablet (`768px`–`999.98px`):** Brand stacks above `3x2` link grid (`249.2 / 224.3 / 199.3`).
- **Mobile (`<= 767.98px`):** Brand stacks above `2x3` link grid (`149.6px` cols, `12px` gap); bottom bar stacks cleanly.

---

## 6. EduCentro Placeholder Copy & Guardrails
- **Logo:** `EduCentro_logo_horizontal_white.svg` via `BrandLogo` (`width={120}`, `5px` clear-space wrapper = `130px`).
- **6 Placeholder Link Groups (`href="#"`):** `Curriculum`, `Solutions`, `Resources`, `Institutions`, `Support`, `About EduCentro` (zero `04_Stationery/` contact details, zero HackerRank links).
- **Bottom Legal:** `© 2026 EduCentro (Reference Prototype)` + `Privacy Policy` (`#`) + `Terms of Use` (`#`).
