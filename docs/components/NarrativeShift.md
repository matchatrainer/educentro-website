# Component Spec: `NarrativeShift`

**File:** `src/components/sections/NarrativeShift.tsx`
**Section Role:** Editorial 2-column narrative statement inside a subtle dashed container (`data-section="shift"`).

---

## 1. Semantic HTML Structure & Measurement Hooks
```tsx
<section data-section="shift" aria-labelledby="shift-heading">
  <div data-box="shift-frame" className="border-dashed-subtle ...">
    <h2 id="shift-heading" data-box="shift-h2">...</h2>
    <div data-box="shift-body">
      <p>...</p>
      <p>...</p>
    </div>
  </div>
</section>
```

---

## 2. Exact Layout & Behavioural Values

| Property | Desktop (`1264.8px` / `1440px`) | Tablet (`752.8px` / `768px`) | Mobile (`375.2px` / `390px`) | Tag |
|---|---|---|---|---|
| Section height | `495.6px` | `425.6px` | `424px` | `[observed]` |
| Inner dashed frame (`shift-frame`) | `max-width: 1135.2px; margin-inline: auto; padding-top: 100.8px; padding-bottom: 100.8px` | `max-width: 671.2px; padding-block: 72px` | `max-width: 311.2px; padding-block: 56px` | `[observed]` desktop / `[inferred]` tablet & mobile |
| `h2` (`shift-h2`) | `width: 505.94px; height: 124.8px`, **2 lines** (`48px` / `62.4px`, `600`) | `width: 671.2px; height: 52px`, **1 line** (`40px` / `52px`, `600`) | `width: 309.6px; height: 72.8px`, **2 lines**, centered (`28px` / `36.4px`, `600`) | `[observed]` |
| Body container (`shift-body`) | `width: 529.26px; height: 294px; gap: 42px` (2 paragraphs: ~`84px` + ~`168px`), `margin-left: 100px` (`670.74 - (64.8 + 505.94) = 100px`) | Stacked below `h2`, `gap: 56px` (`h2` to body), `body height: 172px` | Stacked centered, `body height: 201.6px` | `[observed]` |
| Body typography | `18px` `400` `line-height: 1.5` | `16px` `400` `line-height: 1.5` | `15px` `400` `line-height: 1.5` | `[observed]` `line-height: 1.5` (R2) / `[inferred]` size |

---

## 3. Colour-Role-to-Palette Mappings (WCAG AA)
- `surface`: `--educentro-white` (`#ffffff`).
- `primary` (`h2`): `--educentro-navy` (`#273772`, **10.7:1** on White).
- `muted` (Body copy): `--educentro-ink` (`#0b1220`, **18.7:1** on White) for paragraph 1 and `--educentro-slate` (`#5a6478`, **5.95:1** on White) or `--educentro-ink` for paragraph 2.
- `border`: `1px dashed rgba(90, 100, 120, 0.28)` around the `1135.2px` inner container (`browser_recon.md`: "subtle dashed inner container").

---

## 4. Interactive States
- Non-interactive editorial section (zero clickable controls).
- Respects `prefers-reduced-motion: reduce` (no scroll-reveal animation blocking visibility).

---

## 5. Responsive Changes
- **Desktop (`>= 1000px`):** 2-column grid (`505.94px` left `h2` + `100px` column gap + `529.26px` right body).
- **Tablet (`768px`–`999.98px`):** Single-column stack (`671.2px`), `h2` collapses to **1 line** (`52px`), `56px` vertical gap before body.
- **Mobile (`<= 767.98px`):** Single-column centered stack (`309.6px` `h2` in **2 lines**), centered paragraphs.

---

## 6. EduCentro Placeholder Copy & Line-Count Targets
- **`h2` (2 lines desktop, 1 line tablet, 2 lines mobile):** `Learning needs a unified core.` (tuned so at `48px` inside `505.94px` it wraps 2 lines; at `40px` inside `671.2px` it fits 1 line; at `28px` inside `309.6px` it wraps 2 lines).
- **Paragraph 1 (2 lines desktop):** `Placeholder copy: Modern classrooms and training programs move faster than fragmented spreadsheets and static PDFs.`
- **Paragraph 2 (4 lines desktop):** `Placeholder overview: EduCentro brings structured lessons, live practice cohorts, and formative checkpoints into one calm workspace so educators focus on mentorship while learners see clear progress across every milestone.`
