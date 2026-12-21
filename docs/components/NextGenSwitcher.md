# Component Spec: `NextGenSwitcher`

**File:** `src/components/sections/NextGenSwitcher.tsx`
**Section Role:** 2-tab interactive product switcher (`data-section="next-gen"`) toggling an active selector card and switching a large neutral UI mockup + overlaid PiP preview stage.

---

## 1. Semantic HTML Structure & Measurement Hooks
```tsx
<section data-section="next-gen" aria-labelledby="nextgen-kicker">
  <div className="row-container">
    <div data-box="nextgen-head">
      <h2 id="nextgen-kicker">...</h2>
      <div className="cards-row">
        <button type="button" data-box="nextgen-card-0" aria-pressed={activeTab === 0}>
          <h3>...</h3>
          <p>...</p>
        </button>
        <button type="button" data-box="nextgen-card-1" aria-pressed={activeTab === 1}>
          <h3>...</h3>
          <p>...</p>
        </button>
      </div>
    </div>
    <div data-box="nextgen-stage" role="region" aria-live="polite" aria-label="Selected workspace preview">
      {/* Neutral UI mockup frame (895.73 x 521.2) + PiP card */}
    </div>
  </div>
</section>
```

---

## 2. Exact Layout & Behavioural Values

| Property | Desktop (`1264.8px` / `1440px`) | Tablet (`752.8px` / `768px`) | Mobile (`375.2px` / `390px`) | Tag |
|---|---|---|---|---|
| Section height | `1148.4px` | `1199.45px` | `1126.4px` | `[observed]` |
| Head (`nextgen-head`) | `max-width: 1135.2px; height: 321.6px; relY: 100px` | `max-width: 671.2px`, stacked | `max-width: 311.2px`, stacked | `[observed]` |
| Kicker `h2` | `width: 1135.2px; height: 31.2px`, **1 line** (`24px` / `31.2px`, `600`) | `height: 31.2px`, **1 line** | `height: 26px`, **1 line**, centered (`20px` / `26px`, `600`) | `[observed]` |
| Selector cards (2) | Side-by-side (`width: 493px; gap: 80px`, `h3` `height: 62.4px` **1 line**) | Stacked (`width: 643.2px; height: 82px; gap: 16px`) | Stacked (`width: 289.6px; height: 64.7px; gap: 12px`) | `[observed]` |
| Preview stage (`nextgen-stage`) | `relY: 469.6px; width: 1135.2px; height: 578px; border-radius: 16px` | `width: 671.2px; height: ~560px` | `width: 311.2px; height: ~520px` | `[observed]` desktop / `[inferred]` tablet & mobile |
| Inner mockup & PiP | Mockup `895.73 x 521.2` centered inside stage; overlaid `"Placeholder Media"` PiP frame (`~220 x 140`, bottom-right) | Scaled `100%` width | Scaled `100%` width | `[observed]` desktop / `[inferred]` |

---

## 3. Colour-Role-to-Palette Mappings (WCAG AA)
- `surface` (Section): `--educentro-white` (`#ffffff`).
- `surface` (Active card & stage outer frame): `--educentro-mist` (`#eef5fb`).
- `surface` (Inactive card & inner mockup card): `--educentro-white` (`#ffffff`).
- `surface` (PiP floating preview): `--educentro-navy` (`#273772`) with `--educentro-white` / `--educentro-sky` badges.
- `primary` (`h2`, `h3`, active accent): `--educentro-navy` (`#273772`, **9.8:1** on Mist, **10.7:1** on White); active indicator border `--educentro-blue` (`#2971b7`).
- `muted` (Card summary & stage labels): `--educentro-slate` (`#5a6478`, **5.44:1** on Mist, **5.95:1** on White).
- `border`: Inactive card `1px solid rgba(90, 100, 120, 0.18)`; active card `1.5px solid var(--educentro-blue)`.

---

## 4. Interactive States
- **Active Tab (`aria-pressed="true"`):** Highlighted with `--educentro-mist` background, `--educentro-blue` left/full border, and renders corresponding tab stage content (`0` = Cohort Labs, `1` = Guided Grading).
- **Inactive Tab (`aria-pressed="false"`):** Clean white surface with muted border.
- **Hover (Inactive):** Border shifts to `rgba(41, 113, 183, 0.45)` + subtle `--educentro-mist` tint (`240ms ease-out`) `[inferred]`.
- **Focus (`focus-visible`):** `2px solid var(--educentro-blue)` ring.
- **Keyboard:** Standard `<button type="button">` responds to `Enter` and `Space`.
- **Reduced Motion:** Stage transition (`opacity 240ms ease-out`) disabled under `prefers-reduced-motion: reduce`.

---

## 5. Responsive Changes
- **Desktop (`>= 1000px`):** `493px` cards side-by-side (`80px` gap), `1135.2 x 578` stage.
- **Tablet (`768px`–`999.98px`):** Cards stack (`643.2 x 82`), `h2` remains 1 line (`31.2px`).
- **Mobile (`<= 767.98px`):** `h2` centered 1 line (`26px`), cards stack (`289.6 x 64.7`), compact stage with `"Placeholder Media"` PiP docked below mockup.

---

## 6. EduCentro Placeholder Copy & Line-Count Targets
- **Kicker `h2` (1 line all viewports):** `Sample EduCentro Workflows`
- **Card 1 `h3` (1 line):** `Cohort Studio` | **Desc:** `Placeholder: Build interactive modules and live labs.`
- **Card 2 `h3` (1 line):** `Progress Review` | **Desc:** `Placeholder: Review submissions with structured rubrics.`
- **Stage Badges:** Every stat/metric inside the mockup shows `"Sample"` / `"Placeholder"` (e.g., `Placeholder Completion: 84% (Sample)`).
