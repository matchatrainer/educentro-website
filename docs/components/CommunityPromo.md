# Component Spec: `CommunityPromo`

**File:** `src/components/sections/CommunityPromo.tsx`
**Section Role:** 2-column feature/community promo band (`data-section="one-more-thing"`) pairing left editorial copy + pill CTA with a neutral geometric visual slot on the right.

---

## 1. Semantic HTML Structure & Measurement Hooks
```tsx
<section data-section="one-more-thing" aria-labelledby="omt-heading">
  <div className="row-container">
    <div data-box="omt-text">
      <h2 id="omt-heading">...</h2>
      <p>...</p>
      <a data-box="omt-cta" href="#">...</a>
    </div>
    <div data-box="omt-visual" aria-label="Placeholder community showcase graphic">
      {/* Neutral geometric EduCentro card composition */}
    </div>
  </div>
</section>
```

---

## 2. Exact Layout & Behavioural Values

| Property | Desktop (`1264.8px` / `1440px`) | Tablet (`752.8px` / `768px`) | Mobile (`375.2px` / `390px`) | Tag |
|---|---|---|---|---|
| Section height | `631.7px` | `894.16px` | `708.24px` | `[observed]` |
| Row container | `max-width: 1135.2px; padding-block: 100px` | `max-width: 671.2px`, stacked | `max-width: 311.2px` (`309.6px` `h2`), stacked | `[observed]` |
| Text col (`data-box="omt-text"`) | `width: 510px; height: 234.4px; relY: 198.25px` | `width: 100%` | `width: 100%` | `[observed]` |
| `h2` (`#omt-heading`) | `width: 458px; height: 62.4px`, **1 line** (`48px` / `62.4px`, `600`) | **1 line** (`40px` / `52px`) | **1 line** (`28px` / `34.71px`) | `[observed]` |
| CTA (`data-box="omt-cta"`) | `width: 183.85px; height: 40px; border-radius: 9999px` | `width: 183.85px; height: 40px` | `width: 183.85px; height: 40px` | `[observed]` |
| Visual slot (`data-box="omt-visual"`) | `width: 577.2px; height: 430.9px; relY: 100px; x: 622.8px; border-radius: 16px` | `width: 671.2px; height: ~430px` | `width: 311.2px; height: ~280px` | `[observed]` desktop / `[inferred]` tablet & mobile |

---

## 3. Colour-Role-to-Palette Mappings (WCAG AA)
- `surface` (Section): `--educentro-white` (`#ffffff`).
- `surface` (Visual frame): `--educentro-mist` (`#eef5fb`) outer canvas with `--educentro-white` inner sample cards and `--educentro-navy` (`#273772`) accent tile.
- `primary` (`h2`): `--educentro-navy` (`#273772`, **10.7:1** on White).
- `primary` (CTA): `--educentro-blue` (`#2971b7`) bg + `--educentro-white` (`#ffffff`) text (**5.05:1**); hover `--educentro-navy` (`#273772`).
- `muted` (Body copy): `--educentro-slate` (`#5a6478`, **5.95:1** on White).
- `border`: `1px solid rgba(39, 55, 114, 0.12)` on visual frame.

---

## 4. Interactive States
- **CTA Hover:** Background shifts `--educentro-blue` -> `--educentro-navy` (`200ms ease`) `[inferred]`.
- **CTA Focus (`focus-visible`):** `2px solid var(--educentro-blue)` with `2px` offset.
- **CTA Click:** `<a href="#">` (leaves `/` -> points to `#` per R1; smooth top/no-op).
- **Reduced Motion:** Disables transition durations.

---

## 5. Responsive Changes
- **Desktop (`>= 1000px`):** 2-column split (`510px` text vertically centered at `relY=198.25`, `48px` gap, `577.2 x 430.9` visual at `relY=100`).
- **Tablet (`768px`–`999.98px`):** Stacked (`894.16px` total), 1-line `h2` (`52px`).
- **Mobile (`<= 767.98px`):** Stacked (`708.24px` total), 1-line `h2` (`34.71px`).

---

## 6. EduCentro Placeholder Copy & Line-Count Targets
- **`h2` (1 line all viewports):** `And one more space.` (short 1-line statement fitting `458px` at `48px`, `671.2px` at `40px`, and `309.6px` at `28px`).
- **Body:** `Placeholder copy: Connect peer mentors, study circles, and open practice challenges inside a shared EduCentro community space.`
- **CTA (`href="#"`):** `Explore community` (`min-width: 183.85px`, `h: 40px`).
- **Visual Card:** Displays `"Placeholder Visual (577 x 431)"` + `"Sample Peer Circle"` badge using `lucide-react` `Users` / `BookOpen` icons.
