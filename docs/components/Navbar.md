# Component Spec: `Navbar`

**File:** `src/components/layout/Navbar.tsx`
**Props:** `{ onOpenStub?: (kind: StubActionKind) => void }`
**Section Role:** Sticky top navigation bar (`data-section="nav"`) with constant-height CLS-free dock wrapper, 3 click-only desktop mega-menus, stubbed auth/demo/trial CTAs, and accessible mobile/tablet drawer (`<= 768px`).

---

## 1. Semantic HTML Structure & Measurement Hooks
```tsx
<div data-section="nav" className="sticky top-0 z-50 h-[72px] -mb-[72px] max-[809.98px]:h-[56px] max-[809.98px]:-mb-[56px]">
  <nav
    data-box="hero-nav"
    aria-label="Primary navigation"
    className={isDocked ? "is-docked ..." : "..."}
  >
    <div data-box="nav-inner">
      {/* Left: BrandLogo + 3 click-only MegaMenu triggers */}
      {/* Right: Log in (stub), Request demo (stub), Start free trial (stub) */}
      {/* <= 768px: Menu button (24x24) */}
    </div>
    {/* Floating MegaMenu Panel (650x414) when openMenuIndex !== null */}
  </nav>
  {/* Mobile/Tablet full-screen Drawer (role="dialog", aria-modal="true") when drawerOpen */}
</div>
```

---

## 2. Exact Layout & Behavioural Values

| Property | Desktop (`1264.8px` / `1440px`) | Tablet (`752.8px` / `768px`) | Mobile (`375.2px` / `390px`) | Tag |
|---|---|---|---|---|
| Outer sticky shell | `height: 72px; margin-bottom: -72px; position: sticky; top: 0; z-index: 50` | `height: 56px; margin-bottom: -56px` | `height: 56px; margin-bottom: -56px` | `[observed]` / `[inferred]` |
| `<nav>` height (undocked / `.is-docked`) | `72px` / `72px` | `56px` / `48px` | `56px` / `48px` | `[observed]` |
| `data-box="nav-inner"` | `max-width: 1104.8px; height: 40px; relY: 16px` (`<= 2px` outer vertical pad around logo wrapper) | `max-width: 672.8px` | `max-width: 311.2px` | `[observed]` |
| Brand Logo | `BrandLogo` (`color`, `EduCentro_logo_horizontal_color.svg`, `width: 124px`, `height: 56.21px`, `5px` clear-space wrapper = `66.21px <= 72px`) | `BrandLogo` (`symbol`, `EduCentro_symbol_color.svg`, `width: 28px`, `height: 34.1px`, `5px` clear-space = `44.1px <= 48px`) | Same symbol `28px` + `5px` clear-space (`132px` horizontal logo inside open drawer) | `[observed]` brand kit p.4 & `[inferred]` sizing |
| Desktop Nav Triggers | 3 buttons (`gap: 28px`, `font-size: 14px`, `font-weight: 500`, `h ~14px–20px`) | Hidden (`<= 809.98px` / `<= 768px`) | Hidden | `[observed]` 3 triggers |
| MegaMenu Panel | `width: 650px; height: 414px`, 2-col (`300px` featured + `329px` links, `21px` gap), `border-radius: 12px` | Inside drawer accordions | Inside drawer accordions | `[observed]` `650x414`, `300+329+21` |
| Right Action Links | `"Log in"` text link + `"Request demo"` outline pill (`h: 36px–40px`) + `"Start free trial"` solid pill (`h: 36px–40px`) | Hidden behind `24x24` `Menu` icon at `x=688.8` | Hidden behind `24x24` `Menu` icon at `x=319.2` | `[observed]` |

---

## 3. Colour-Role-to-Palette Mappings (WCAG AA)
- `surface` (Undocked): `transparent` over Hero `Mist` gradient.
- `surface` (`.is-docked`): `rgba(255, 255, 255, 0.94)` with `backdrop-filter: blur(12px)`.
- `surface` (MegaMenu & Drawer): `--educentro-white` (`#ffffff`); featured MegaMenu column `--educentro-mist` (`#eef5fb`).
- `primary` (Nav triggers & `"Log in"`): `--educentro-ink` (`#0b1220`, **18.7:1** on White, **17.1:1** on Mist), hover `--educentro-blue` (`#2971b7`, **5.05:1**).
- `primary` (`"Start free trial"`): `--educentro-blue` (`#2971b7`) bg + `--educentro-white` (`#ffffff`) text (**5.05:1**); hover `--educentro-navy` (`#273772`).
- `primary` (`"Request demo"`): `--educentro-white` bg + `--educentro-navy` text (**10.7:1**), hover `--educentro-mist` bg.
- `muted` (MegaMenu descriptions): `--educentro-slate` (`#5a6478`, **5.95:1** on White, **5.44:1** on Mist).
- `border`: Docked bottom hairline & outline button `rgba(90, 100, 120, 0.24)`; MegaMenu border `rgba(90, 100, 120, 0.16)`.

---

## 4. Interactive States
- **Sticky / Docked:** `window.scrollY > 24` toggles `.is-docked` (`transition: height 220ms cubic-bezier(0.22, 1, 0.36, 1), background-color 220ms ease, border-color 220ms ease`) `[inferred]`. Constant-height outer wrapper guarantees `0px` CLS.
- **Click-Only MegaMenu (Desktop):** Hovering triggers does **NOT** open menus. Clicking a trigger toggles `aria-expanded="true"` and opens the `650x414` panel (`opacity, transform 180ms ease-out`). Outside pointerdown or `Escape` closes the panel and returns focus to the active trigger.
- **Mobile/Tablet Drawer (`<= 768px`):** Clicking `Menu` (`aria-expanded`, `aria-label="Open menu"`) opens full-screen `role="dialog" aria-modal="true"`, focuses the `X` close button, locks `document.body.style.overflow = "hidden"` (cleaned up on close/unmount), and supports expandable accordion groups (`aria-expanded`) + `Escape` close.
- **Stub Triggers:** `"Log in"`, `"Request demo"`, and `"Start free trial"` are `<a href="#">` links calling `e.preventDefault(); onOpenStub?.(kind)`.
- **Focus:** `2px solid var(--educentro-blue)` outline with `2px` offset.
- **Reduced Motion:** Transitions disabled under `prefers-reduced-motion: reduce`.

---

## 5. Responsive Changes
- **Desktop (`>= 1000px`):** `72px` bar, `124px` horizontal logo, 3 inline dropdown triggers, 3 right CTAs.
- **Tablet (`768px`–`999.98px`) & Mobile (`<= 767.98px`):** `56px` undocked / `48px` docked bar, `28px` symbol-only logo, `24x24` Lucide `Menu` button, full-screen drawer with `132px` horizontal logo.

---

## 6. EduCentro Placeholder Copy
- **3 MegaMenu Triggers:** `Curriculum`, `Institutions`, `Resources` (concise 1-word triggers matching live widths `56px–78px`).
- **Featured Left Column (`300px`):** `"Sample: Structured Learning Pathways"` + `"Placeholder overview of cohort tools and guided modules."`
- **Right Link Column (`329px`):** 4–5 `#` links per group (`Course Builder`, `Assessment Labs`, `Cohort Analytics`, `Instructor Guides`, etc.).
- **Right CTAs:** `Log in`, `Request demo`, `Start free trial`.
