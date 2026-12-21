# Component Spec: `DualAudienceCards`

**File:** `src/components/sections/DualAudienceCards.tsx`
**Props:** `{ onOpenStub?: (kind: StubActionKind) => void }`
**Section Role:** Dual asymmetric split cards (`data-section="audience"`) — wide `Mist` institutional/educator card left + narrow `Navy` learner card right.

---

## 1. Semantic HTML Structure & Measurement Hooks
```tsx
<section data-section="audience" aria-label="EduCentro audience pathways">
  <div data-box="audience-row">
    <article data-box="audience-left">
      <div className="icon-slot" aria-hidden="true"><Building2 size={48} /></div>
      <h3>...</h3>
      <p>...</p>
      <div className="card-actions">
        <a data-box="aud-left-primary" href="#">Start free trial</a>
        <a data-box="aud-left-secondary" href="#">Request demo</a>
      </div>
    </article>
    <article data-box="audience-right">
      <div className="icon-slot" aria-hidden="true"><GraduationCap size={48} /></div>
      <h3>...</h3>
      <p>...</p>
      <div className="card-actions">
        <a data-box="aud-right-cta" href="#">Explore learner hub</a>
      </div>
    </article>
  </div>
</section>
```

---

## 2. Exact Layout & Behavioural Values

| Property | Desktop (`1264.8px` / `1440px`) | Tablet (`752.8px` / `768px`) | Mobile (`375.2px` / `390px`) | Tag |
|---|---|---|---|---|
| Section height | `706px` | `1004px` | `794px` | `[observed]` |
| Row (`data-box="audience-row"`) | `relY: 100px; width: 1135.2px; height: 506px; gap: 20px` | `width: 671.2px`, stacked (`gap: 20px`) | `width: 311.2px`, stacked (`gap: 16px`) | `[observed]` desktop / `[inferred]` gap |
| Left card (`audience-left`) | `width: 781.89px; height: 506px; border-radius: 16px; padding: 48px` | `width: 671.2px; height: ~420px; padding: 36px` | `width: 311.2px; height: ~360px; padding: 28px` | `[observed]` desktop dims / `[inferred]` pad |
| Left icon + CTAs | Icon `~65.18 x 48.81`; CTAs `143.68 x 38` & `157.18 x 38` | Same | Full-width or inline compact pills (`h: 38px`) | `[observed]` |
| Right card (`audience-right`) | `width: 333.31px; height: 506px; border-radius: 16px; padding: 48px 36px` | `width: 671.2px; height: ~380px; padding: 36px` | `width: 311.2px; height: ~310px; padding: 28px` | `[observed]` desktop dims / `[inferred]` pad |
| Right icon + CTA | Icon `~57.79 x 57.79`; CTA `166.53 x 38` | Same | Compact pill (`h: 38px`) | `[observed]` |

---

## 3. Colour-Role-to-Palette Mappings (WCAG AA)
- `surface` (Outer section): `--educentro-white` (`#ffffff`).
- `surface` (Left card): `--educentro-mist` (`#eef5fb`).
- `primary` (Left `h3` & icon): `--educentro-navy` (`#273772`, **9.8:1** on Mist).
- `muted` (Left body): `--educentro-slate` (`#5a6478`, **5.44:1** on Mist).
- `primary` (Left CTA 1): `--educentro-blue` (`#2971b7`) bg + `--educentro-white` (`#ffffff`) text (**5.05:1**).
- `primary` (Left CTA 2): `--educentro-white` bg + `--educentro-navy` text (**10.7:1**), border `rgba(90, 100, 120, 0.35)`.
- `surface` (Right card): `--educentro-navy` (`#273772`).
- `primary` (Right `h3` & CTA): `--educentro-white` (`#ffffff`, **10.7:1** on Navy); icon accent `--educentro-sky` (`#4bb3e1`, **4.53:1** on Navy).
- `muted` (Right body): `--educentro-mist` (`#eef5fb`, **9.8:1** on Navy).
- `border` (Right CTA): `1px solid rgba(238, 245, 251, 0.45)`, hover `rgba(75, 179, 225, 0.2)` tint with `--educentro-white` text.

---

## 4. Interactive States
- **Left CTAs (`href="#"`):** `e.preventDefault(); onOpenStub?.('trial')` and `onOpenStub?.('demo')`.
- **Right CTA (`href="#"`):** Non-navigating `#` placeholder link (or optional stub trigger) with smooth hover background fill.
- **Hover / Focus:** `200ms ease` background/border transitions; `2px` focus ring (`--educentro-blue` on Mist, `--educentro-sky` on Navy).
- **Reduced Motion:** Transitions disabled.

---

## 5. Responsive Changes
- **Desktop (`>= 1000px`):** Side-by-side (`781.89px` + `20px` + `333.31px`, both `506px` tall).
- **Tablet (`768px`–`999.98px`):** Stacked (`1004px` total height).
- **Mobile (`<= 767.98px`):** Stacked (`794px` total height).

---

## 6. EduCentro Placeholder Copy
- **Left Card:** `For educators & institutions` — `Placeholder copy: Launch structured cohorts, rubrics, and lab tracks across your campus.` (`Start free trial`, `Request demo`).
- **Right Card:** `For learners` — `Placeholder copy: Practice core concepts with guided feedback.` (`Explore learner hub`).
