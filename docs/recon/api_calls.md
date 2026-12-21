# Network & API Call Reconnaissance (`api_calls.md`)

**Target URL:** `https://www.hackerrank.com/` (route `/`)
**Capture Source:** Built-in `browser` subagent live visit (`HTTP 200 OK`, `visited_origins: https://www.hackerrank.com`)

---

## 1. Summary of Observed Network Traffic
During the live load of `/`, **45 total network requests** were logged:

| Category | Count | Method & Path | Status | Action in EduCentro Prototype |
|---|---|---|---|---|
| **Application Data / REST / GraphQL API Calls** | **0** | None (`/` is statically rendered HTML) | N/A | Replicated as static/SSR Next.js App Router page + local non-persistent `/api/mock` stub |
| **Telemetry / Analytics** | 1 | `POST /cdn-cgi/rum?` (Cloudflare Real User Monitoring) | `200` | **Omitted** (R3: remove all analytics, tracking pixels, and telemetry) |
| **Static Assets (HTML, JS, CSS, WOFF2, SVG/WEBP/PNG/JPG, MP4)** | 44 | Astro JS bundles, scoped CSS, `.woff2` fonts, marketing media, `proctor-webcam-1080.mp4` (`206` / later aborted) | `200` / `206` | **Not downloaded** (R1/R2: zero target assets; replaced by local EduCentro Brand Kit + `@fontsource/montserrat` + `lucide-react` + neutral CSS/geometric frames) |

### Key API Conclusion
- **`apiCallsOnIndex = 0`**: The `/` landing route makes **zero application API requests** on initial load, interaction, or form trigger preview (since marketing forms open external/gated flows or inline client modals).

---

## 2. Environment & Measurement Notes
1. **Akamai EdgeSuite Headless Block:**
   - Headless Playwright (`scripts/capture-live-recon.mjs`) hit Akamai EdgeSuite `Access Denied` (`Reference #18.568cd017.1797837459.3ee1fad3`) when attempting automated screenshot capture.
   - No bypass was attempted (R3), and error PNGs were removed. Live recon and `reference_boxes.json` were captured cleanly via the built-in `browser` subagent.
2. **Browser Subagent `1.125x` DPI Scaling (`1280x800` / `1264.8px`):**
   - Requesting `1440x900` in the browser webview resulted in an effective `1280x800` CSS layout viewport (`1264.8px` inner width after `15.2px` scrollbar) due to `1.125x` OS/webview DPI scaling.
   - Tablet (`768x1024`) reported `752.8px` inner width; mobile (`390x844`) reported `375.2px` inner width.

---

## 3. Mock Backend Contract (`src/app/api/mock/route.ts`)
To satisfy R5 ("backed by a mock backend returning recorded response shapes with fake data") while strictly honoring R3 ("nothing typed into the clone is sent or stored") and the `0` live API calls finding:
- **`GET /api/mock`**
  - **Params:** Optional `?section=summary` (ignored safely, no PII accepted or logged).
  - **Status:** `200 OK`
  - **Headers:** `Cache-Control: no-store`, `X-Robots-Tag: noindex, nofollow`
  - **Response Shape:**
    ```json
    {
      "ok": true,
      "mode": "static-prototype",
      "apiCallsOnIndex": 0,
      "placeholder": true,
      "timestamp": "2026-01-01T00:00:00.000Z",
      "sampleCourses": [
        { "id": "sample-1", "title": "Placeholder Curriculum Track A", "level": "Sample" },
        { "id": "sample-2", "title": "Placeholder Assessment Module B", "level": "Sample" }
      ]
    }
    ```
- **Form Submissions (`StubActionModal`):**
  - Strictly **never** call `fetch('/api/mock', { method: 'POST', ... })` or any network endpoint with user-typed form input. Form submission transitions (`idle` -> `empty` -> `loading` -> `submitted` / `error`) occur 100% locally in ephemeral React component state and reset on modal close.
