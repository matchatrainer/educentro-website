# Component Spec: `HeroSection`

**File:** `src/components/sections/HeroSection.tsx`
**Props:** `{ onOpenStub?: (kind: StubActionKind) => void }`
**Section Role:** Above-the-fold hero (`data-section="hero"`) housing the vertical `Mist`-to-`White` wash, centered headline/subtitle/CTAs, and `TrustMarquee` directly at its bottom edge to match exact `reference_boxes.json` geometry.

---

## 1. Semantic HTML Structure & Measurement Hooks
```tsx
<section data-section="hero" aria-labelledby="hero-heading">
  <div className="hero-about">
    <div data-box="hero-copy">
      <h1 id="hero-heading">...</h1>
      <p>...</p>
      <div data-box="hero-ctas">
        <a data-box="hero-cta-primary" href="#">Start free trial</a>
        <a data-box="hero-cta-secondary" href="#">Request demo</a>
      </div>
    </div>
  </div>
  <TrustMarquee />
</section>
```

---

## 2. Exact Layout & Behavioural Values

| Property | Desktop (`1264.8px` / `1440px`) | Tablet (`752.8px` / `768px`) | Mobile (`375.2px` / `390px`) | Tag |
|---|---|---|---|---|
| Total section height (`hero` + `trust`) | `980px` (`796.05px` about + `183.95px` trust) | `980px` (`796.05px` + `183.95px`) | `800px` (`662.95px` + `137.05px`) | `[observed]` |
| Top padding for sticky nav offset | `72px` | `56px` | `56px` | `[observed]` |
| `data-box="hero-copy"` | `width: 724.04px; height: 225px; relY: 311.52px; x: 270.38px` (centered) | `max-width: 724px`, centered | `width: 311.2px–338px`, centered | `[observed]` |
| `h1` (`#hero-heading`) | `width: 724.04px; height: 88px`, **1 line** (`64px` / `88px` `font-weight: 600`) | `width: 724px; height: 88px`, **1 line** | `max-width: 338px; height: 96.8px`, **2 lines** (`40px` / `48.4px` `600`) | `[observed]` box & lines / `[inferred]` font-size |
| Subtitle `<p>` | **2 lines**, `18px` `400` `line-height: 1.5`, `max-width: 580px` | **2 lines** | **2–3 lines**, `15.5px` `400` `line-height: 1.5` | `[observed]` 2 lines / `[inferred]` size |
| `data-box="hero-cta-primary"` | `157.18px` x `40px`, `relY: 496.53px` (inline) | `157.18px` x `40px` (inline) | `311.2px` x `40px` (stacked) | `[observed]` |
| `data-box="hero-cta-secondary"` | `134.93px` x `40px`, `relY: 496.53px` (inline) | `134.93px` x `40px` (inline) | `311.2px` x `40px` (stacked) | `[observed]` |
| CTA gap | `16px` | `16px` | `12px` | `[observed]` |

---

## 3. Colour-Role-to-Palette Mappings (WCAG AA)
- `surface`: `linear-gradient(180deg, var(--educentro-mist) 0%, var(--educentro-mist) 58%, var(--educentro-white) 100%)` over the hero-about region.
- `primary` (`h1`): `--educentro-navy` (`#273772`, **9.8:1** on Mist, **10.7:1** on White).
- `muted` (Subtitle): `--educentro-slate` (`#5a6478`, **5.44:1** on Mist, **5.95:1** on White).
- `primary` (Primary CTA): `--educentro-blue` (`#2971b7`) bg + `--educentro-white` (`#ffffff`) text (**5.05:1**); hover `--educentro-navy` (`#273772`).
- `primary` (Secondary CTA): `--educentro-white` bg + `--educentro-navy` text (**10.7:1**); hover `--educentro-mist` bg.
- `border` (Secondary CTA): `1px solid rgba(90, 100, 120, 0.35)`.

---

## 4. Interactive States
- **Default:** Static hero copy + two CTA pills (`min-width`/`width` tuned to `157.18px` and `134.93px` on desktop/tablet).
- **Hover (CTAs):** Primary fills `--educentro-navy` (`transition: background-color 200ms ease, border-color 200ms ease`); secondary fills `--educentro-mist` `[inferred]`.
- **Focus (`focus-visible`):** `2px solid var(--educentro-blue)` with `2px` offset.
- **Active / Click:** `e.preventDefault(); onOpenStub?.('trial')` or `onOpenStub?.('demo')`.
- **Reduced Motion:** Disables transition durations.

---

## 5. Responsive Changes
- **Desktop (`>= 1000px`):** `980px` total height; `h1` fits on **1 line** (`724px`); CTAs side-by-side (`16px` gap).
- **Tablet (`768px`–`999.98px`):** `980px` total height; `h1` fits on **1 line** (`724px`); CTAs remain inline (`16px` gap).
- **Mobile (`<= 767.98px`):** `800px` total height; `h1` wraps cleanly to **2 lines** (`338px`); CTAs stack full-width (`311.2px` x `40px`, `12px` vertical gap).

---

## 6. EduCentro Placeholder Copy & Line-Count Targets
- **`h1` (1 line desktop/tablet, 2 lines mobile):** `Empower every learner` (21 chars — fits `724px` at `64px` SemiBold on 1 line, wraps cleanly to 2 lines at `40px` within `338px`).
- **Subtitle (2 lines desktop/tablet):** `Placeholder copy for EduCentro's unified curriculum, cohort analytics, and interactive learning workspace.`
- **CTAs (`href="#"`):** `Start free trial` (`157.18px`) and `Request demo` (`134.93px`).
