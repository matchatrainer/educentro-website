# Component Spec: `TrustMarquee`

**File:** `src/components/sections/TrustMarquee.tsx`
**Section Role:** Partner/institution placeholder strip rendered directly at the bottom of `HeroSection` (`data-section="trust"`, `data-box="hero-trust"`).

---

## 1. Semantic HTML Structure & Measurement Hooks
```tsx
<div data-section="trust" data-box="hero-trust" aria-label="Placeholder institution showcase">
  <p data-box="trust-label">
    Placeholder: Sample academic &amp; training teams using EduCentro
  </p>
  <div className="marquee-viewport">
    <ul className="marquee-track">
      {/* 16 unique neutral placeholder items */}
      {/* 16 duplicate items with aria-hidden="true" for seamless loop */}
    </ul>
  </div>
</div>
```

---

## 2. Exact Layout & Behavioural Values

| Property | Desktop (`1264.8px` / `1440px`) | Tablet (`752.8px` / `768px`) | Mobile (`375.2px` / `390px`) | Tag |
|---|---|---|---|---|
| Container `relY` inside `HeroSection` | `796.05px` | `796.05px` | `662.95px` (`800 - 137.05`) | `[observed]` |
| Height | `183.95px` | `183.95px` | `137.05px` | `[observed]` |
| Label (`data-box="trust-label"`) | `width: 434.43px; height: 19.84px`, **1 line**, centered | **1 line**, centered | `max-width: 311.2px`, **2 lines**, centered | `[observed]` |
| Marquee rail (`.marquee-viewport`) | `max-width: 1104.8px; height: 28.11px`, `overflow: hidden` | `max-width: 672.8px; height: 28.11px` | `max-width: 311.2px; height: 28.11px` | `[observed]` |
| Unique items / duplicated total | `16` unique x `2` = `32` slots (`70px–118px` x `16px–22px` each, `gap: 40px`) | `16 x 2 = 32` | `16 x 2 = 32` | `[observed]` 16x2 & dims / `[inferred]` gap |

---

## 3. Colour-Role-to-Palette Mappings (WCAG AA)
- `surface`: `--educentro-white` (`#ffffff`) with subtle left/right edge fade masks (`linear-gradient` from `--educentro-white` to `transparent`).
- `muted` (Label): `--educentro-slate` (`#5a6478`, `font-weight: 500`, **5.95:1** on White).
- `primary` (Placeholder logo slots): Geometric Lucide icon (`14px`) + `"Placeholder 01..16"` / `"Sample Inst."` text in `--educentro-slate` / `--educentro-navy` (**5.95:1** / **10.7:1** on White).
- `border`: Subtle pill chip border `1px solid rgba(90, 100, 120, 0.16)` with `--educentro-mist` soft hover tint.

---

## 4. Interactive States
- **Running (Default):** Continuous CSS `@keyframes educentro-marquee` (`transform: translateX(0)` -> `translateX(-50%)`, `36s linear infinite`) `[inferred]`.
- **Hover (optional pause):** `animation-play-state: paused` on track hover for readability `[inferred]`.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** `@media (prefers-reduced-motion: reduce)` forces `animation: none !important; transform: none !important;` and wraps or displays the primary 16-item set cleanly without motion `[observed]` requirement.

---

## 5. Responsive Changes
- **Desktop (`>= 1000px`) & Tablet (`768px`–`999.98px`):** `183.95px` tall, `1-line` centered label, rail width `1104.8px` (desktop) / `672.8px` (tablet).
- **Mobile (`<= 767.98px`):** `137.05px` tall, `2-line` centered label inside `311.2px`, rail width `311.2px`.

---

## 6. EduCentro Placeholder Copy & Guardrails
- **Label:** `Placeholder: Sample academic & training teams using EduCentro` (1 line desktop/tablet, 2 lines mobile).
- **16 Unique Slots:** `Sample Campus 01` through `Sample Academy 16` (each rendered with a small neutral `lucide-react` badge icon + `"Sample"` / `"Placeholder"` label — **zero real institution/company names**).
