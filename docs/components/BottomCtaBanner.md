# Component Spec: `BottomCtaBanner`

**File:** `src/components/sections/BottomCtaBanner.tsx`
**Props:** `{ onOpenStub?: (kind: StubActionKind) => void }`
**Section Role:** Final pre-footer conversion band (`data-section="bottom-cta"`) with left headline and right 2-button action cluster.

---

## 1. Semantic HTML Structure & Measurement Hooks
```tsx
<section data-section="bottom-cta" aria-labelledby="bottom-cta-heading">
  <div data-box="bottom-cta-inner">
    <h2 id="bottom-cta-heading" data-box="bottom-cta-h2">...</h2>
    <div data-box="bottom-cta-btns">
      <a data-box="bottom-cta-primary" href="#">Start free trial</a>
      <a data-box="bottom-cta-secondary" href="#">Request demo</a>
    </div>
  </div>
</section>
```

---

## 2. Exact Layout & Behavioural Values

| Property | Desktop (`1264.8px` / `1440px`) | Tablet (`752.8px` / `768px`) | Mobile (`375.2px` / `390px`) | Tag |
|---|---|---|---|---|
| Section height | `295.2px` | `288.8px` | `347.2px` | `[observed]` |
| Inner (`bottom-cta-inner`) | `max-width: 1104.8px; height: 134.4px; relY: 80.8px` | `max-width: 672.8px`, stacked | `max-width: 311.2px`, stacked | `[observed]` |
| `h2` (`bottom-cta-h2`) | `width: 491.51px; height: 134.4px`, **2 lines** (`48px` / `67.2px`, `600`) | `width: 575.7px; height: 56px`, **1 line** (`40px` / `56px`, `600`) | `width: 311.2px; height: 78.4px`, **2 lines** (`30px` / `39.2px`, `600`) | `[observed]` |
| Button group (`bottom-cta-btns`) | `width: 308.1px; height: 40px; gap: 16px`, right-aligned (`x=876.7`) | Inline below `h2`, `gap: 16px` | Inline/wrap or stacked `gap: 12px` | `[observed]` |
| Buttons | `157.18 x 40` (primary) + `134.93 x 40` (secondary) | Same | `150+ x 40` / full-width | `[observed]` |

---

## 3. Colour-Role-to-Palette Mappings (WCAG AA)
- `surface`: `--educentro-white` (`#ffffff`).
- `primary` (`h2`): `--educentro-navy` (`#273772`, **10.7:1** on White).
- `primary` (Primary CTA): `--educentro-blue` (`#2971b7`) bg + `--educentro-white` (`#ffffff`) text (**5.05:1**); hover `--educentro-navy` (`#273772`).
- `primary` (Secondary CTA): `--educentro-white` bg + `--educentro-navy` text (**10.7:1**); hover `--educentro-mist`.
- `border` (Secondary CTA): `1px solid rgba(90, 100, 120, 0.35)`.

---

## 4. Interactive States
- **Hover / Focus / Active:** Identical to Hero CTAs (`200ms ease`, `2px solid var(--educentro-blue)` focus ring, `e.preventDefault(); onOpenStub?.('trial' | 'demo')`).
- **Reduced Motion:** Transitions disabled.

---

## 5. Responsive Changes
- **Desktop (`>= 1000px`):** Horizontal split (`491.51px` 2-line `h2` left, `308.1px` button pair right).
- **Tablet (`768px`–`999.98px`):** Stacked (`288.8px`), `h2` compresses to **1 line** (`575.7 x 56`).
- **Mobile (`<= 767.98px`):** Stacked (`347.2px`), `h2` wraps **2 lines** (`311.2 x 78.4`).

---

## 6. EduCentro Placeholder Copy & Line-Count Targets
- **`h2` (2 lines desktop, 1 line tablet, 2 lines mobile):** `Ready to elevate learning?` (at `48px` inside `491.5px` wraps 2 lines; at `40px` inside `575.7px` fits 1 line; at `30px` inside `311.2px` wraps 2 lines).
- **CTAs (`href="#"`):** `Start free trial` (`157.18 x 40`) and `Request demo` (`134.93 x 40`).
