# Component Spec: `FormStubAndMockApi`

**Files:** `src/components/ui/StubActionModal.tsx`, `src/app/api/mock/route.ts`
**Section Role:** Accessible non-functional form stub modal (`demo` | `trial` | `login`) triggered by `#` navigation/CTA links, paired with a read-only non-persistent mock API endpoint (`GET /api/mock`).

---

## 1. Semantic HTML Structure & Measurement Hooks
```tsx
{isOpen && (
  <div data-box="stub-modal-backdrop" onClick={onClose}>
    <div
      data-box="stub-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stub-modal-title"
      onClick={(e) => e.stopPropagation()}
    >
      <header>
        <h2 id="stub-modal-title">{titleByKind[kind]}</h2>
        <button type="button" ref={closeBtnRef} aria-label="Close dialog" onClick={onClose}>
          <X size={20} aria-hidden="true" />
        </button>
      </header>
      <p className="stub-notice">Prototype stub: no data is transmitted or stored.</p>
      <form onSubmit={handleSubmit} noValidate>
        {/* Ephemeral controlled inputs (email / name / institution) */}
        {status === 'empty' && <p role="alert">Please enter a sample email to test the stub.</p>}
        {status === 'error' && <p role="alert">Simulated notice: form actions are disabled in prototype mode.</p>}
        {status === 'submitted' && (
          <div role="status">
            <strong>Stub confirmation:</strong> Zero data was sent or stored.
          </div>
        )}
        <button type="submit" aria-busy={status === 'loading'}>
          {status === 'loading' ? 'Simulating...' : submitLabel}
        </button>
      </form>
    </div>
  </div>
)}
```

---

## 2. Exact Layout & Behavioural Values

| Property | Desktop / Tablet | Mobile (`<= 767.98px`) | Tag |
|---|---|---|---|
| Backdrop | `position: fixed; inset: 0; z-index: 70` | Same | `[inferred]` |
| Dialog width x padding | `max-width: 460px; width: calc(100% - 32px); padding: 28px; border-radius: 16px` | `padding: 20px` | `[inferred]` |
| Input height & radius | `height: 42px; border-radius: 8px; padding-inline: 12px` | Same | `[inferred]` |
| Submit pill height | `height: 40px; border-radius: 9999px` | `width: 100%; height: 40px` | `[inferred]` |
| Simulated loading timer | `350ms` local `setTimeout` (cleared on unmount/close) | Same | `[inferred]` |

---

## 3. Colour-Role-to-Palette Mappings (WCAG AA)
- `surface` (Backdrop): `rgba(11, 18, 32, 0.65)`.
- `surface` (Dialog): `--educentro-white` (`#ffffff`).
- `surface` (Prototype notice & submitted banner): `--educentro-mist` (`#eef5fb`).
- `primary` (Heading & labels): `--educentro-navy` (`#273772`, **10.7:1** on White) / `--educentro-ink` (`#0b1220`, **18.7:1** on White).
- `primary` (Submit CTA): `--educentro-blue` (`#2971b7`) bg + `--educentro-white` (`#ffffff`) text (**5.05:1**); hover `--educentro-navy` (`#273772`).
- `muted` (Helper copy & placeholders): `--educentro-slate` (`#5a6478`, **5.95:1** on White, **5.44:1** on Mist).
- `border`: Inputs `1px solid rgba(90, 100, 120, 0.35)` (focus `--educentro-blue`).

---

## 4. Interactive States (Full State Machine)
1. **`idle`:** Initial form ready for local test input; zero side effects.
2. **`empty`:** Submitting with blank required input sets `status = 'empty'` and renders `role="alert"` inline validation feedback without network activity.
3. **`loading`:** Valid non-empty input transitions to `status = 'loading'` (`aria-busy="true"`, disabled submit button) for `350ms`.
4. **`error`:** When `kind === 'login'` (or user triggers `"Test simulated error"` option), transitions cleanly to `status = 'error'` (`role="alert"`) explaining login/payment flows are non-functional in prototype mode.
5. **`submitted`:** For `demo` / `trial`, transitions to `status = 'submitted'` (`role="status"`) confirming **zero data was sent or stored**.
6. **Focus & Scroll Lock:** Moves focus to `closeBtnRef` (or first control) on open, locks `document.body.style.overflow = "hidden"` (restored on close & unmount cleanup), closes on `Escape`/backdrop/Close button, resets all fields/state on close, and restores focus to trigger element.
7. **Privacy Hard Rule (R3):** **Zero `fetch()`, zero `localStorage`, zero `sessionStorage`, zero `document.cookie`**.

---

## 5. Mock Backend Route (`src/app/api/mock/route.ts`)
- Implements `export async function GET()` returning `NextResponse.json({ ok: true, mode: "static-prototype", apiCallsOnIndex: 0, placeholder: true, sampleCourses: [...] }, { status: 200, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } })`.
- Does **NOT** implement `POST` or persist/echo any user data.

---

## 6. EduCentro Placeholder Copy
- **Titles by `kind`:**
  - `demo`: `Request a Sample Demo`
  - `trial`: `Start a Prototype Trial`
  - `login`: `Educator Portal (Stub)`
- **Notice:** `Non-functional prototype stub: nothing typed here is sent or stored.`
- **Input Placeholders:** `sample.educator@example.edu`, `Sample Institution` (never use `04_Stationery/` email or phone).
