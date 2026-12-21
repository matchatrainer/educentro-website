# Component Spec: `AnnouncementBanner`

**File:** `src/components/layout/AnnouncementBanner.tsx`
**Section Role:** Top full-bleed announcement strip preceding the sticky navbar and hero.

---

## 1. Semantic HTML Structure & Measurement Hooks
```tsx
<aside data-section="banner" aria-label="Announcement">
  <div className="...">
    <span data-box="banner-badge">NEW</span>
    <a data-box="banner-cta" href="#">
      Placeholder: Explore EduCentro Cohort Workspace
    </a>
  </div>
</aside>
```
- Uses semantic `<aside aria-label="Announcement">` (not a generic `<div>` landmark) so screen readers can distinguish the promo bar from `<header>`/`<nav>`.
- Outbound CTA uses `<a href="#">` with `ArrowRight` from `lucide-react` (`size={14}`, `aria-hidden="true"`).

---

## 2. Exact Layout & Behavioural Values

| Property | Desktop (`1264.8px` / `1440px`) | Tablet (`752.8px` / `768px`) | Mobile (`375.2px` / `390px`) | Tag |
|---|---|---|---|---|
| Banner width x height | `100%` (`1264.8px`) x `42px` | `100%` (`752.8px`) x `42px` | `100%` (`375.2px`) x `42px` | `[observed]` |
| `data-box="banner-badge"` | `36.39px` x `18px`, `relY: 12px`, `x: 536.11` | Centered inline, `h: 18px` | Centered inline, `h: 18px` | `[observed]` |
| `data-box="banner-cta"` | `146.19px`–`280px` x `16.33px`, `relY: 12.84px`, **1 line** | **1 line** | **1 line** (truncated/concise) | `[observed]` |
| Inline gap (badge to CTA) | `10px` (`582.5 - (536.11 + 36.39) = 10px`) | `10px` | `8px` | `[observed]` desktop / `[inferred]` mobile |
| Typography | Badge: `10px` `500` uppercase; CTA: `12px` `500` `line-height: 16px` | Same | `11.5px`–`12px` `500` | `[inferred]` |
| Badge border-radius | `9999px` (pill) | `9999px` | `9999px` | `[inferred]` |

---

## 3. Colour-Role-to-Palette Mappings (WCAG AA)
- `surface`: `--educentro-ink` (`#0b1220`) full-bleed background.
- `primary` (Badge): `--educentro-sky` (`#4bb3e1`) background with `--educentro-ink` (`#0b1220`) text (**8.24:1** AAA; **NEVER** white text on Sky).
- `primary` (CTA link): `--educentro-white` (`#ffffff`) text on `--educentro-ink` (**18.7:1** AAA); hover `--educentro-sky` (`#4bb3e1`) (**7.97:1** AAA).
- `muted`: `--educentro-mist` (`#eef5fb`) if secondary icon/separator used (**17.1:1**).
- `border`: Bottom hairline `1px solid rgba(238, 245, 251, 0.14)`.

---

## 4. Interactive States
- **Default:** Static full-bleed dark strip at `y = 0`.
- **Hover (CTA link):** Text transitions to `--educentro-sky` and arrow shifts `translateX(2px)` (`transition: color 200ms ease, transform 200ms ease`) `[inferred]`.
- **Focus (`focus-visible`):** `2px solid var(--educentro-sky)` with `2px` offset.
- **Active:** `opacity: 0.85`.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables arrow translation and colour transition.

---

## 5. Responsive Changes
- **Desktop (`>= 1000px`):** Centered horizontal flex row inside `42px` height.
- **Tablet (`768px`–`999.98px`):** Same `42px` centered row.
- **Mobile (`<= 767.98px`):** `padding-inline: 16px`, `gap: 8px`, concise 1-line CTA (`white-space: nowrap; overflow: hidden; text-overflow: ellipsis` safeguard so `h` stays `42px` and `0` horizontal overflow).

---

## 6. EduCentro Placeholder Copy & Line-Count Targets
- **Badge (`banner-badge`):** `NEW` (1 line)
- **CTA (`banner-cta`):** `Sample: Explore EduCentro Cohort Hub` (1 line across all viewports; `href="#"`).
- **Zero HackerRank content:** No reference to target events or products.
