# Component Spec: `BeforeAfterSlider`

**File:** `src/components/sections/BeforeAfterSlider.tsx`
**Section Role:** Interactive Before/After comparison stage (`data-section="before-after"`) with 5 staggered placeholder role avatar cards and an accessible draggable/keyboard range slider (`min=10, max=90, default=50`).

---

## 1. Semantic HTML Structure & Measurement Hooks
```tsx
<section data-section="before-after" aria-labelledby="ba-heading">
  <div className="row-container">
    <h2 id="ba-heading">...</h2>
    <div data-box="ba-stage" ref={stageRef} className="relative overflow-hidden">
      {/* Base Layer: After (crisp Navy/Blue) */}
      <div data-box="ba-after" aria-hidden="true">...</div>
      {/* Clipped Layer: Before (Mist/Slate) clipped via clip-path: inset(0 ${100 - value}% 0 0) */}
      <div data-box="ba-before" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }} aria-hidden="true">...</div>
      {/* Vertical Divider Line + 33.3x33.3 circular Handle */}
      <div data-box="ba-divider" style={{ left: `${value}%` }}>
        <div data-box="ba-handle" onPointerDown={handlePointerDown}>
          <MoveHorizontal size={16} aria-hidden="true" />
        </div>
      </div>
      {/* Accessible Range Input spanning stage */}
      <input
        type="range"
        min={10}
        max={90}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        aria-label="Compare before and after EduCentro workflow"
        aria-valuenow={value}
      />
    </div>
  </div>
</section>
```

---

## 2. Exact Layout & Behavioural Values

| Property | Desktop (`1264.8px` / `1440px`) | Tablet (`752.8px` / `768px`) | Mobile (`375.2px` / `390px`) | Tag |
|---|---|---|---|---|
| Section height | `846.84px` | `561.13px` | `629.43px` | `[observed]` |
| `h2` (`#ba-heading`) | `width: 730.38px; height: 62.4px`, **1 line**, centered (`48px` / `62.4px`) | **1 line**, centered (`40px` / `52px`) | **2 lines**, centered (`28px` / `34.71px`, `h=69.43`) | `[observed]` |
| Stage (`data-box="ba-stage"`) | `relY: 210.4px; width: 1135px; height: 536.44px; border-radius: 12px` | `width: 671.2px; height: ~340px` | `width: 311.2px; height: ~390px` | `[observed]` desktop / `[inferred]` tablet & mobile |
| 5 Role Avatar Cards | `183.41px x 200.15px`, circular avatar `98.6px` (`114.38px` center active), staggered 5-col positions | Scaled compact 5-col or 3+2 staggered grid inside `671.2px` (`0` overflow) | Compact 3+2 staggered grid inside `311.2px` (`0` overflow) | `[observed]` desktop / `[inferred]` responsive |
| Slider handle (`ba-handle`) | `33.3px x 33.3px` circular button, default `value = 50` (`aria-valuenow="50"`) | `33.3px x 33.3px` | `33.3px x 33.3px` | `[observed]` |

---

## 3. Colour-Role-to-Palette Mappings (WCAG AA)
- `surface` (Section): `--educentro-white` (`#ffffff`).
- `surface` (Before layer): `--educentro-mist` (`#eef5fb`) with muted placeholder cards (`--educentro-white`, dashed/muted border).
- `surface` (After layer): `--educentro-navy` (`#273772`) with elevated `--educentro-ink` (`#0b1220`) / `--educentro-blue` (`#2971b7`) badges.
- `primary` (`h2`): `--educentro-navy` (`#273772`, **10.7:1** on White).
- `primary` (Handle & divider): Handle fill `--educentro-blue` (`#2971b7`) + `--educentro-white` `MoveHorizontal` icon (**5.05:1**); divider line `2px solid var(--educentro-sky)`.
- `muted` (Before card text): `--educentro-slate` (`#5a6478`, **5.44:1** on Mist, **5.95:1** on White).
- `muted` (After card text): `--educentro-white` / `--educentro-mist` (**10.7:1** / **9.8:1** on Navy).
- `border`: `1px solid rgba(90, 100, 120, 0.22)` on stage; `2px solid var(--educentro-white)` ring on handle.

---

## 4. Interactive States
- **Default:** `value = 50` (`50%` split), `aria-valuenow="50"`.
- **Dragging (`active`):** Pointer down on handle or stage captures pointer (`setPointerCapture` or window `pointermove`/`pointerup`), clamping `value` between `10` and `90`.
- **Keyboard / Range Input:** ArrowLeft/Right/Up/Down on the accessible `<input type="range">` steps `value` by `2`–`5` (`120ms ease-out` clip-path on keyboard step).
- **Hover:** Handle scales `1.06` and shifts to `--educentro-navy`.
- **Focus (`focus-visible`):** `2px solid var(--educentro-sky)` ring around handle when `<input type="range">` has `:focus-visible`.
- **Reduced Motion:** Disables handle scale and clip-path transitions.

---

## 5. Responsive Changes
- **Desktop (`>= 1000px`):** `1135 x 536.44` stage with 5 staggered `183.41 x 200.15` role cards.
- **Tablet (`768px`–`999.98px`):** `561.13px` total height; 1-line `h2`; 5 role cards fit inside `671.2px` `overflow-hidden` stage without horizontal overflow.
- **Mobile (`<= 767.98px`):** `629.43px` total height; 2-line `h2`; 3+2 compact role card grid inside `311.2px` `overflow-hidden` stage.

---

## 6. EduCentro Placeholder Copy & Line-Count Targets
- **`h2` (1 line desktop/tablet, 2 lines mobile):** `From scattered tools to clarity.`
- **Layer Badges:** `BEFORE — Sample` (top-left of Before layer) and `AFTER — Sample` (top-right of After layer).
- **5 Placeholder Role Cards:** `Placeholder Role 1` .. `Placeholder Role 5` (e.g., `Lead Instructor (Sample)`, `Lab Mentor (Sample)`, `CohortTA (Sample)`, `Curriculum Ops (Sample)`, `Program Dean (Sample)`), each using a Lucide `User` / `GraduationCap` icon + `"Placeholder"` tag.
