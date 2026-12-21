# Component Spec: `VoicesGrid`

**File:** `src/components/sections/VoicesGrid.tsx`
**Section Role:** 4-card stories showcase (`data-section="voices"`) with placeholder quotes/org marks and an accessible `"Watch"` preview modal.

---

## 1. Semantic HTML Structure & Measurement Hooks
```tsx
<section data-section="voices" aria-labelledby="voices-heading">
  <div className="row-container">
    <h2 id="voices-heading">...</h2>
    <div data-box="voices-row">
      {stories.map((story, i) => (
        <article key={story.id} data-box={`voices-card-${i}`}>
          <div className="card-org-slot">...</div>
          <blockquote>{story.quote}</blockquote>
          <button
            type="button"
            onClick={(e) => openStoryModal(story, e.currentTarget)}
          >
            <Play size={14} aria-hidden="true" />
            <span>Watch</span>
          </button>
        </article>
      ))}
    </div>
  </div>
  {activeStory && (
    <div role="dialog" aria-modal="true" aria-labelledby="voices-modal-title">
      {/* Placeholder story summary + Close button */}
    </div>
  )}
</section>
```

---

## 2. Exact Layout & Behavioural Values

| Property | Desktop (`1264.8px` / `1440px`) | Tablet (`752.8px` / `768px`) | Mobile (`375.2px` / `390px`) | Tag |
|---|---|---|---|---|
| Section height | `780.4px` | `664px` | `702.43px` | `[observed]` |
| `h2` (`#voices-heading`) | `width: 590.55px; height: 62.4px`, **1 line**, centered (`48px` / `62.4px`) | **1 line**, centered (`40px` / `52px`) | **2 lines**, centered (`28px` / `34.71px`, `h=69.43`) | `[observed]` |
| Row (`data-box="voices-row"`) | `relY: 210.4px; width: 1135.2px; height: 470px`, 4-col grid, `gap: 12px` | `width: 671.2px`, 2x2 or horizontal strip (`overflow-x: auto`) | `width: 311.2px`, horizontal scroll-snap slider (`overflow-x: auto; scroll-snap-type: x mandatory`, `gap: 12px`) | `[observed]` |
| Card (`voices-card-i`) | `width: 274.8px; height: 470px; border-radius: 16px; padding: 31px` | `min-width: 260px` / `height: 390px` | `min-width: 274px; height: 430px; scroll-snap-align: start` | `[observed]` desktop (`31px` inset) / `[inferred]` tablet & mobile |
| Placeholder org slot | `72px–96px` x `24px–30px` at `31px` top-left inset | Same | Same | `[observed]` |

---

## 3. Colour-Role-to-Palette Mappings (WCAG AA)
- `surface` (Section): `--educentro-white` (`#ffffff`).
- `surface` (Cards): `--educentro-ink` (`#0b1220`) with subtle top-to-bottom `--educentro-navy` (`#273772`) tint gradient.
- `primary` (`h2`): `--educentro-navy` (`#273772`, **10.7:1** on White).
- `primary` (`"Watch"` button): `transparent` background with `1px solid var(--educentro-sky)` border and `--educentro-sky` (`#4bb3e1`) text (**7.97:1** on Ink, **4.53:1** on Navy) + `Play` icon — **NEVER White text on Sky background**. Hover fills `--educentro-blue` (`#2971b7`) with `--educentro-white` text (**5.05:1**).
- `muted` (Org mark & `"Placeholder Quote"` badge): `--educentro-mist` (`#eef5fb`, **17.1:1** on Ink); Quote text `--educentro-white` (`#ffffff`, **18.7:1** on Ink).
- `border`: `1px solid rgba(75, 179, 225, 0.25)`.

---

## 4. Interactive States
- **Card Hover:** Subtle border glow (`rgba(75, 179, 225, 0.55)`) and `translateY(-2px)` (`200ms ease-out`) `[inferred]`.
- **Modal Closed -> Open:** Clicking `"Watch"` stores trigger ref, opens dimmed backdrop (`rgba(11, 18, 32, 0.72)`) + centered dialog (`role="dialog"`, `aria-modal="true"`), moves focus to the Close (`X`) button, and locks `document.body.style.overflow = "hidden"` (cleaned up on close/unmount).
- **Modal Close:** Clicking `X`, clicking backdrop, or pressing `Escape` closes modal, restores body scroll, and returns focus to the originating `"Watch"` button.
- **Focus (`focus-visible`):** `2px solid var(--educentro-sky)` on dark cards; `2px solid var(--educentro-blue)` inside light modal.
- **Reduced Motion:** Disables card lift and modal fade (`200ms ease-out`).

---

## 5. Responsive Changes
- **Desktop (`>= 1000px`):** 4 equal columns (`274.8 x 470`, `12px` gap).
- **Tablet (`768px`–`999.98px`):** `664px` height; 1-line `h2`; horizontal scrollable strip inside `671.2px` (`0` page horizontal overflow).
- **Mobile (`<= 767.98px`):** `702.43px` height; 2-line `h2`; horizontal scroll-snap slider (`overflow-x: auto`) inside `311.2px` container.

---

## 6. EduCentro Placeholder Copy & Guardrails
- **`h2` (1 line desktop/tablet, 2 lines mobile):** `Voices from sample cohorts.`
- **4 Cards (`Placeholder Quote` + `Placeholder Org`):**
  - Each card displays `"Placeholder Org 01..04"` (`72–96 x 24–30`) and a clearly badged `"Placeholder Quote"` sample sentence (no real people, testimonials, or HackerRank stories).
  - Modal displays `"Placeholder Media Preview (Sample Transcript)"` + `"Note: Placeholder story modal — zero video tracking or external requests."`
