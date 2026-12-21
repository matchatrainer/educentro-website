# Component Spec: `BuildAccordion`

**File:** `src/components/sections/BuildAccordion.tsx`
**Section Role:** Scroll-pinned 4-step feature accordion (`data-section="build"`) on desktop (`>= 1000px`) with a `2495.4px` scroll runway, collapsing to an unpinned stacked accordion on tablet and mobile.

---

## 1. Semantic HTML Structure & Measurement Hooks
```tsx
<section data-section="build" aria-labelledby="build-heading">
  <div data-box="build-pin">
    <h2 id="build-heading">...</h2>
    <div className="build-grid">
      <div data-box="build-steps">
        {steps.map((step, i) => (
          <div key={step.id} data-box={`build-step-${i}`}>
            <button
              type="button"
              aria-expanded={activeStep === i}
              aria-pressed={activeStep === i}
              onClick={() => handleSelectStep(i)}
            >
              <span>{step.title}</span>
              <span className="progress-bar" aria-hidden="true" />
            </button>
            {activeStep === i && <p>{step.description}</p>}
          </div>
        ))}
      </div>
      <div data-box="build-stage" aria-live="polite">
        {/* Neutral interactive step preview card */}
      </div>
    </div>
  </div>
</section>
```

---

## 2. Exact Layout & Behavioural Values

| Property | Desktop (`1264.8px` / `1440px`) | Tablet (`752.8px` / `768px`) | Mobile (`375.2px` / `390px`) | Tag |
|---|---|---|---|---|
| Section height (runway) | `2495.4px` | `1215.54px` (no pin) | `945.04px` (no pin) | `[observed]` |
| Sticky container (`build-pin`) | `max-width: 1135.2px; height: 655.4px; position: sticky; top: 96px` | Static (`position: static; max-width: 671.2px`) | Static (`position: static; max-width: 311.2px`) | `[observed]` `655.4px` / `[inferred]` `top: 96px` |
| `h2` (`#build-heading`) | `width: 844.33px; height: 62.4px`, **1 line** (`48px` / `62.4px`, `600`) | **2 lines** (`height: 104px`, `40px` / `52px`) | **2 lines** (`height: 69.43px`, `28px` / `34.71px`) | `[observed]` |
| Left column (`build-steps`) | `width: 430px` | `100%` (`671.2px`) | `100%` (`311.2px`) | `[observed]` |
| Step height (collapsed / expanded) | `29.75px` collapsed / `121.75px` expanded (`4` steps) | Auto accordion height | Auto accordion height | `[observed]` |
| Right column (`build-stage`) | `width: ~645px; height: ~480px; border-radius: 12px` | Stacked below (`height: ~360px`) | Stacked below (`height: ~260px`) | `[inferred]` |

---

## 3. Colour-Role-to-Palette Mappings (WCAG AA)
- `surface` (Section): `--educentro-white` (`#ffffff`).
- `surface` (Preview stage): `--educentro-mist` (`#eef5fb`) outer card with `--educentro-white` inner panel and `--educentro-navy` header bar.
- `primary` (`h2`, active step title): `--educentro-navy` (`#273772`, **10.7:1** on White).
- `primary` (Progress bar): Track `rgba(90, 100, 120, 0.16)`, active fill `--educentro-blue` (`#2971b7`) -> `--educentro-sky` (`#4bb3e1`) decorative gradient.
- `muted` (Inactive step title & expanded body): `--educentro-slate` (`#5a6478`, **5.95:1** on White) / `--educentro-ink` (`#0b1220`, **18.7:1**).
- `border`: Step bottom divider `1px solid rgba(90, 100, 120, 0.18)`.

---

## 4. Interactive States & Click-Over-Scroll Precedence
- **Scroll-Triggered (`>= 1000px`):** A passive `scroll` listener calculates normalized progress (`0..1`) through `data-section="build"`'s `2495.4px` runway and maps quartiles `[0..0.25, 0.25..0.5, 0.5..0.75, 0.75..1]` to steps `0..3`.
- **Click-Over-Scroll Precedence (Mandatory):** When a user clicks any step button `handleSelectStep(i)`:
  1. Immediately sets `activeStep = i`.
  2. Records `manualLockUntilRef.current = Date.now() + 1000` (and stores the scroll-index at click time) so scroll events within `~1000ms` (or until scroll moves to a different step threshold after the lock expires) **never** overwrite the user's manual click.
- **Open/Collapsed:** `aria-expanded="true"` + `aria-pressed="true"` on active step (`121.75px`), `false` on collapsed (`29.75px`).
- **Hover / Focus:** Hover shifts inactive step title to `--educentro-blue`; `focus-visible` shows `2px solid var(--educentro-blue)`.
- **Reduced Motion:** Disables `max-height` / stage fade transitions (`260ms ease-out`).

---

## 5. Responsive Changes
- **Desktop (`>= 1000px`):** `2495.4px` sticky scroll runway (`top: 96px`), 1-line `h2`, 2-column split (`430px` steps + stage).
- **Tablet (`768px`–`999.98px`):** Sticky pin disabled (`1215.54px`), 2-line `h2`, stacked steps above stage.
- **Mobile (`<= 767.98px`):** Sticky pin disabled (`945.04px`), 2-line `h2`, compact stacked accordion + preview.

---

## 6. EduCentro Placeholder Copy & Line-Count Targets
- **`h2` (1 line desktop, 2 lines tablet/mobile):** `Build programs that adapt.`
- **4 Step Titles (1 line each):**
  1. `Design curriculum blueprints`
  2. `Launch guided cohort labs`
  3. `Automate rubric feedback`
  4. `Track mastery milestones`
- **Stage Labels:** Marked `"Placeholder Preview"` / `"Sample Metrics"`.
