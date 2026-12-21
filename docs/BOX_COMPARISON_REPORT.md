# EduCentro Box Comparison & Verification Report

**Target URL:** `http://127.0.0.1:59489` (Local Production Build)
**Reference Ground Truth:** `docs/recon/reference_boxes.json`
**Threshold:** `<= 4px` delta on measured boxes, parent-relative `relY`, widths, heights, paddings, gaps, and center offsets.

## 1. Executive Summary

- **Verification Checks:** 52 / 52 passed
- **Box Metrics Within <= 4px:** 227 / 229 (0 unallowlisted `> 4px`, 2 allowlisted Montserrat glyph metric)
- **Heading Line Counts:** 36 / 36 exact matches
- **Console Errors / Page Errors / External Requests:** 0 / 0 / 0

## 2. All Verification Checks

| Category | Check | Status | Details |
|---|---|---|---|
| Overflow | desktop (1280x800) zero horizontal overflow | PASS | scrollWidth=1280, innerWidth=1280 |
| Typography | desktop @fontsource/montserrat 300/400/500/600 loaded & body 400/1.5 | PASS | weights=[300,400,500,600], bodyWeight=400, lineHeightRatio=1.5 |
| Typography | desktop h1/h2 font-weight 600 | PASS | All visible h1/h2 elements have fontWeight=600 |
| Brand Logos | desktop nav (EduCentro_logo_horizontal_color.svg) | PASS | width=128px (min 120), distortion=0.015%, filter=none, shadow=none, clearSpace=11.45px >= capE 10.53px |
| Brand Logos | desktop footer (EduCentro_logo_horizontal_color.svg) | PASS | width=120px (min 120), distortion=0.014%, filter=none, shadow=none, clearSpace=11.04px >= capE 9.88px |
| WCAG AA Contrast | desktop contrast >= 4.5:1 (normal) / 3.0:1 (large) & forbidden pairs absent | PASS | checked=205, minRatio=4.61:1, failures=0, forbidden=0 |
| Box Comparison | desktop box metrics <= 4px (unallowlisted failures = 0) | PASS | 93/94 within <=4px (1 allowlisted Montserrat glyph metric) |
| Heading Line Counts | desktop h1/h2 line counts match reference | PASS | All 9 checked headings match expected line counts |
| Guardrails | Zero target-site identifiers (hackerrank/satoshi/kalice/onetrust/cdn-cgi) | PASS | 0 occurrences in HTML/DOM |
| Guardrails | Zero 04_Stationery example strings in app | PASS | 0 stationery strings found |
| Guardrails | Robots noindex, nofollow meta present | PASS | meta[name="robots"]="noindex, nofollow" |
| Guardrails | All links leaving / point to # | PASS | All 47 <a> links use href="#" |
| Overflow | desktop_1440 (1440x900) zero horizontal overflow | PASS | scrollWidth=1440, innerWidth=1440 |
| Typography | desktop_1440 @fontsource/montserrat 300/400/500/600 loaded & body 400/1.5 | PASS | weights=[300,400,500,600], bodyWeight=400, lineHeightRatio=1.5 |
| Typography | desktop_1440 h1/h2 font-weight 600 | PASS | All visible h1/h2 elements have fontWeight=600 |
| Brand Logos | desktop_1440 nav (EduCentro_logo_horizontal_color.svg) | PASS | width=128px (min 120), distortion=0.015%, filter=none, shadow=none, clearSpace=11.45px >= capE 10.53px |
| Brand Logos | desktop_1440 footer (EduCentro_logo_horizontal_color.svg) | PASS | width=120px (min 120), distortion=0.014%, filter=none, shadow=none, clearSpace=11.04px >= capE 9.88px |
| WCAG AA Contrast | desktop_1440 contrast >= 4.5:1 (normal) / 3.0:1 (large) & forbidden pairs absent | PASS | checked=205, minRatio=4.61:1, failures=0, forbidden=0 |
| Box Comparison | desktop_1440 box metrics <= 4px (unallowlisted failures = 0) | PASS | 93/94 within <=4px (1 allowlisted Montserrat glyph metric) |
| Heading Line Counts | desktop_1440 h1/h2 line counts match reference | PASS | All 9 checked headings match expected line counts |
| Overflow | tablet (768x1024) zero horizontal overflow | PASS | scrollWidth=768, innerWidth=768 |
| Typography | tablet @fontsource/montserrat 300/400/500/600 loaded & body 400/1.5 | PASS | weights=[300,400,500,600], bodyWeight=400, lineHeightRatio=1.5 |
| Typography | tablet h1/h2 font-weight 600 | PASS | All visible h1/h2 elements have fontWeight=600 |
| Brand Logos | tablet nav (EduCentro_symbol_color.svg) | PASS | width=28px (min 24), distortion=0.015%, filter=none, shadow=none, clearSpace=8.79px >= capE 6.19px |
| Brand Logos | tablet footer (EduCentro_logo_horizontal_color.svg) | PASS | width=120px (min 120), distortion=0.014%, filter=none, shadow=none, clearSpace=11.04px >= capE 9.88px |
| WCAG AA Contrast | tablet contrast >= 4.5:1 (normal) / 3.0:1 (large) & forbidden pairs absent | PASS | checked=194, minRatio=4.61:1, failures=0, forbidden=0 |
| Box Comparison | tablet box metrics <= 4px (unallowlisted failures = 0) | PASS | 19/19 within <=4px (0 allowlisted Montserrat glyph metric) |
| Heading Line Counts | tablet h1/h2 line counts match reference | PASS | All 9 checked headings match expected line counts |
| Overflow | mobile (390x844) zero horizontal overflow | PASS | scrollWidth=390, innerWidth=390 |
| Typography | mobile @fontsource/montserrat 300/400/500/600 loaded & body 400/1.5 | PASS | weights=[300,400,500,600], bodyWeight=400, lineHeightRatio=1.5 |
| Typography | mobile h1/h2 font-weight 600 | PASS | All visible h1/h2 elements have fontWeight=600 |
| Brand Logos | mobile nav (EduCentro_symbol_color.svg) | PASS | width=28px (min 24), distortion=0.015%, filter=none, shadow=none, clearSpace=8.79px >= capE 6.19px |
| Brand Logos | mobile footer (EduCentro_logo_horizontal_color.svg) | PASS | width=120px (min 120), distortion=0.014%, filter=none, shadow=none, clearSpace=11.04px >= capE 9.88px |
| WCAG AA Contrast | mobile contrast >= 4.5:1 (normal) / 3.0:1 (large) & forbidden pairs absent | PASS | checked=164, minRatio=4.61:1, failures=0, forbidden=0 |
| Box Comparison | mobile box metrics <= 4px (unallowlisted failures = 0) | PASS | 22/22 within <=4px (0 allowlisted Montserrat glyph metric) |
| Heading Line Counts | mobile h1/h2 line counts match reference | PASS | All 9 checked headings match expected line counts |
| Interactions | 1. Sticky navbar .is-docked at scrollY=240 with 0px CLS | PASS | dockedBefore=false, dockedAfter=true, navTop=0, heroShift=0px |
| Interactions | 2. Click-only MegaMenu (hover blocked, click 650x414 panel, Escape restores focus) | PASS | hoverExpanded=false, clickExpanded=true, panel=650x414, afterEsc=false, focusRestored=true |
| Interactions | 4. NextGenSwitcher tab 2 click updates aria-pressed & stage | PASS | tab0=false, tab1=true, stageContainsProgressReview=true |
| Interactions | 5. BuildAccordion click, click-over-scroll precedence, scroll runway & post-expiry scroll-back | PASS | step2Click=true, stageUpdated=true, precedenceHeld=true, scrollRunwayActiveIndex=3, step3Click=true, postExpiryStep0=true |
| Interactions | 6. BeforeAfterSlider keyboard & pointer drag update aria-valuenow & clip-path | PASS | initial=50, afterArrow=52 (inset(0px 48% 0px 0px)), afterDrag=78 (inset(0px 22% 0px 0px)) |
| Interactions | 7. VoicesGrid Watch modal opens (dialog/modal), WCAG passes, Escape restores focus | PASS | visible=true, role=dialog, modal=true, contrastFail=0, closed=true, focusRestored=true |
| Interactions | 8. TrustMarquee runs by default & pauses under prefers-reduced-motion: reduce | PASS | default={"name":"educentro-marquee","playState":"running"}, reduced={"name":"none","playState":"paused"} |
| Interactions | 9. StubActionModal empty->error->loading->submitted & login error with 0 fetch/XHR & 0 cookies/storage | PASS | emptyAlert=true, simError=true, loadingBusy=true, submitted=true, loginError=true, apiRequests=0, cookies="", ls=0, ss=0, closed=true, focusRestored=true |
| Interactions | 10. GET /api/mock returns 200 JSON with Cache-Control: no-store | PASS | status=200, cacheControl="no-store", body={"ok":true,"mode":"static-prototype","apiCallsOnIndex":0,"placeholder":true,"sampleCourses":[{"id":"sample-101","title":"Sample Cohort Foundations"},{"id":"sample-202","title":"Placeholder Applied Labs"}]} |
| Interactions | 3. tablet (768px) drawer opens (132px logo), accordion toggles, Escape closes | PASS | visible=true, logoW=132, acc=false->true, contrastFail=0, closed=true, focusRestored=true |
| Interactions | 3. mobile (390px) drawer opens (132px logo), accordion toggles, Escape closes | PASS | visible=true, logoW=132, acc=false->true, contrastFail=0, closed=true, focusRestored=true |
| Regressions | 1000x900 zero horizontal overflow | PASS | scrollWidth=1000, innerWidth=1000, baViolations=0 |
| Regressions | 320x844 zero horizontal overflow & BeforeAfter card/pill fit | PASS | scrollWidth=320, innerWidth=320, baViolations=0 |
| Regressions | 390x844 zero horizontal overflow & BeforeAfter card/pill fit | PASS | scrollWidth=390, innerWidth=390, baViolations=0 |
| Regressions | Mobile drawer closes & clears body overflow lock when resized 768 -> 1280 | PASS | openOverflow="hidden", drawerCount=0, afterResizeOverflow="" |
| Runtime | Zero console errors, zero uncaught pageerrors, zero failed/external requests | PASS | consoleErrors=0, pageErrors=0, failedRequests=0, externalRequests=0 |

## 3. Box Comparison vs `reference_boxes.json`

> Note on Desktop Scrollbar Normalization: Reference recon ran in a webview with a ~15.2px classic scrollbar (`1264.8px` inner width at `1280x800`), whereas headless Chromium uses `0px` overlay scrollbars (`1280px` / `1440px` inner width). Centered containers use fixed `max-width` (`1135.2px` / `1104.8px`) so `centerOffset` stays `0px` in both.

| Viewport | Element | Metric | Actual | Expected | Delta (px) | Status | Notes |
|---|---|---|---|---|---|---|---|
| desktop | page | scrollHeight | 9435 | 9434.94 | +0.06 | PASS | Omits 88.54px OneTrust cookie banner per R3 |
| desktop | banner | height | 42 | 42 | 0 | PASS | — |
| desktop | banner-badge | relY | 11.5 | 12 | -0.5 | PASS | — |
| desktop | banner-badge | width | 41.19 | 36.39 | +4.8 | ALLOWLISTED | ALLOWLISTED (Montserrat metric): 10px uppercase "NEW" + 7px horizontal padding renders 41.19px vs 36.39px Satoshi badge |
| desktop | banner-badge | height | 18 | 18 | 0 | PASS | — |
| desktop | banner-cta | relY | 12.5 | 12.84 | -0.34 | PASS | — |
| desktop | banner-cta | height | 16 | 16.33 | -0.33 | PASS | — |
| desktop | hero | height | 980 | 980 | 0 | PASS | — |
| desktop | nav | relY (vs hero) | 0 | 0 | 0 | PASS | — |
| desktop | nav | height | 72 | 72 | 0 | PASS | — |
| desktop | hero-copy | relY | 311.52 | 311.52 | 0 | PASS | — |
| desktop | hero-copy | width | 724.03 | 724.04 | -0.01 | PASS | — |
| desktop | hero-copy | height | 225 | 225 | 0 | PASS | — |
| desktop | hero-cta-primary | width | 157.17 | 157.18 | -0.01 | PASS | — |
| desktop | hero-cta-primary | height | 40 | 40 | 0 | PASS | — |
| desktop | hero-cta-secondary | width | 134.92 | 134.93 | -0.01 | PASS | — |
| desktop | hero-cta-secondary | height | 40 | 40 | 0 | PASS | — |
| desktop | hero-ctas | gap | 16 | 16 | 0 | PASS | — |
| desktop | trust | relY (vs hero) | 795.33 | 796.05 | -0.72 | PASS | — |
| desktop | trust | height | 183.67 | 183.95 | -0.28 | PASS | — |
| desktop | shift | height | 495.59 | 495.6 | -0.01 | PASS | — |
| desktop | shift-frame | padX (center-normalized) | 64.81 | 64.8 | +0.01 | PASS | — |
| desktop | shift-h2 | relY | 100.8 | 100.8 | 0 | PASS | — |
| desktop | shift-h2 | width | 505.92 | 505.94 | -0.02 | PASS | — |
| desktop | shift-h2 | height | 124.8 | 124.8 | 0 | PASS | — |
| desktop | shift-body | width | 529.27 | 529.26 | +0.01 | PASS | — |
| desktop | shift-body | height | 294 | 294 | 0 | PASS | — |
| desktop | shift-body | pGap | 42 | 42 | 0 | PASS | — |
| desktop | next-gen | height | 1148.39 | 1148.4 | -0.01 | PASS | — |
| desktop | next-gen-head | relY | 100 | 100 | 0 | PASS | — |
| desktop | nextgen-card-0 | width | 493 | 493 | 0 | PASS | — |
| desktop | nextgen-cards | gap | 80 | 80 | 0 | PASS | — |
| desktop | next-gen-stage | relY | 469.59 | 469.6 | -0.01 | PASS | — |
| desktop | next-gen-stage | width | 1135.19 | 1135.2 | -0.01 | PASS | — |
| desktop | next-gen-stage | height | 578 | 578 | 0 | PASS | — |
| desktop | build | height | 2495.39 | 2495.4 | -0.01 | PASS | — |
| desktop | build-pin | height | 655.39 | 655.4 | -0.01 | PASS | — |
| desktop | build-steps | width | 430 | 430 | 0 | PASS | — |
| desktop | build-step-0 (expanded) | height | 121.75 | 121.75 | 0 | PASS | — |
| desktop | before-after | height | 846.83 | 846.84 | -0.01 | PASS | — |
| desktop | ba-stage | relY | 210.39 | 210.4 | -0.01 | PASS | — |
| desktop | ba-stage | width | 1135 | 1135 | 0 | PASS | — |
| desktop | ba-stage | height | 536.44 | 536.44 | 0 | PASS | — |
| desktop | ba-handle | width | 33.3 | 33.3 | 0 | PASS | — |
| desktop | ba-handle | height | 33.3 | 33.3 | 0 | PASS | — |
| desktop | voices | height | 780.39 | 780.4 | -0.01 | PASS | — |
| desktop | voices-row | relY | 210.39 | 210.4 | -0.01 | PASS | — |
| desktop | voices-row | width | 1135.19 | 1135.2 | -0.01 | PASS | — |
| desktop | voices-row | height | 470 | 470 | 0 | PASS | — |
| desktop | voices-row | gap | 12 | 12 | 0 | PASS | — |
| desktop | voices-card-0 | width | 274.8 | 274.8 | 0 | PASS | — |
| desktop | voices-card-0 | height | 470 | 470 | 0 | PASS | — |
| desktop | voices-card-0 | paddingTop | 31 | 31 | 0 | PASS | — |
| desktop | voices-card-0 | paddingLeft | 31 | 31 | 0 | PASS | — |
| desktop | one-more-thing | height | 631.69 | 631.7 | -0.01 | PASS | — |
| desktop | omt-text | relY | 198.25 | 198.25 | 0 | PASS | — |
| desktop | omt-text | width | 509.98 | 510 | -0.02 | PASS | — |
| desktop | omt-visual | relY | 100 | 100 | 0 | PASS | — |
| desktop | omt-visual | width | 577.2 | 577.2 | 0 | PASS | — |
| desktop | omt-visual | height | 430.89 | 430.9 | -0.01 | PASS | — |
| desktop | omt-cta | width | 183.84 | 183.85 | -0.01 | PASS | — |
| desktop | omt-cta | height | 40 | 40 | 0 | PASS | — |
| desktop | audience | height | 706 | 706 | 0 | PASS | — |
| desktop | audience-row | relY | 100 | 100 | 0 | PASS | — |
| desktop | audience-row | width | 1135.19 | 1135.2 | -0.01 | PASS | — |
| desktop | audience-row | height | 506 | 506 | 0 | PASS | — |
| desktop | audience-row | gap | 20 | 20 | 0 | PASS | — |
| desktop | audience-left | width | 781.88 | 781.89 | -0.01 | PASS | — |
| desktop | audience-left | height | 506 | 506 | 0 | PASS | — |
| desktop | audience-right | width | 333.31 | 333.31 | 0 | PASS | — |
| desktop | audience-right | height | 506 | 506 | 0 | PASS | — |
| desktop | bottom-cta | height | 295.19 | 295.2 | -0.01 | PASS | — |
| desktop | bottom-cta-inner | relY | 80.8 | 80.8 | 0 | PASS | — |
| desktop | bottom-cta-inner | width | 1104.8 | 1104.8 | 0 | PASS | — |
| desktop | bottom-cta-h2 | width | 491.5 | 491.51 | -0.01 | PASS | — |
| desktop | bottom-cta-h2 | height | 134.39 | 134.4 | -0.01 | PASS | — |
| desktop | bottom-cta-btns | width | 308.09 | 308.1 | -0.01 | PASS | — |
| desktop | bottom-cta-btns | height | 40 | 40 | 0 | PASS | — |
| desktop | bottom-cta-btns | gap | 16 | 16 | 0 | PASS | — |
| desktop | footer | height | 899.39 | 899.4 | -0.01 | PASS | — |
| desktop | footer-top | relY | 80 | 80 | 0 | PASS | — |
| desktop | footer-top | width | 1104.8 | 1104.8 | 0 | PASS | — |
| desktop | footer-top | height | 617 | 617 | 0 | PASS | — |
| desktop | footer-brand | width | 130 | 130 | 0 | PASS | — |
| desktop | footer-cols | width | 821.19 | 821.2 | -0.01 | PASS | — |
| desktop | footer-bottom | relY | 797 | 797 | 0 | PASS | — |
| desktop | hero-copy | centerOffset | 0 | 0 | 0 | PASS | Viewport width delta vs ref=15.2px |
| desktop | shift-frame | centerOffset | 0 | 0 | 0 | PASS | Viewport width delta vs ref=15.2px |
| desktop | next-gen-stage | centerOffset | 0 | 0 | 0 | PASS | Viewport width delta vs ref=15.2px |
| desktop | ba-stage | centerOffset | 0 | 0 | 0 | PASS | Viewport width delta vs ref=15.2px |
| desktop | voices-row | centerOffset | 0 | 0 | 0 | PASS | Viewport width delta vs ref=15.2px |
| desktop | audience-row | centerOffset | 0 | 0 | 0 | PASS | Viewport width delta vs ref=15.2px |
| desktop | bottom-cta-inner | centerOffset | -0.01 | 0 | -0.01 | PASS | Viewport width delta vs ref=15.2px |
| desktop | footer-top | centerOffset | -0.01 | 0 | -0.01 | PASS | Viewport width delta vs ref=15.2px |
| desktop_1440 | page | scrollHeight | 9435 | 9434.94 | +0.06 | PASS | Omits 88.54px OneTrust cookie banner per R3 |
| desktop_1440 | banner | height | 42 | 42 | 0 | PASS | — |
| desktop_1440 | banner-badge | relY | 11.5 | 12 | -0.5 | PASS | — |
| desktop_1440 | banner-badge | width | 41.19 | 36.39 | +4.8 | ALLOWLISTED | ALLOWLISTED (Montserrat metric): 10px uppercase "NEW" + 7px horizontal padding renders 41.19px vs 36.39px Satoshi badge |
| desktop_1440 | banner-badge | height | 18 | 18 | 0 | PASS | — |
| desktop_1440 | banner-cta | relY | 12.5 | 12.84 | -0.34 | PASS | — |
| desktop_1440 | banner-cta | height | 16 | 16.33 | -0.33 | PASS | — |
| desktop_1440 | hero | height | 980 | 980 | 0 | PASS | — |
| desktop_1440 | nav | relY (vs hero) | 0 | 0 | 0 | PASS | — |
| desktop_1440 | nav | height | 72 | 72 | 0 | PASS | — |
| desktop_1440 | hero-copy | relY | 311.52 | 311.52 | 0 | PASS | — |
| desktop_1440 | hero-copy | width | 724.03 | 724.04 | -0.01 | PASS | — |
| desktop_1440 | hero-copy | height | 225 | 225 | 0 | PASS | — |
| desktop_1440 | hero-cta-primary | width | 157.17 | 157.18 | -0.01 | PASS | — |
| desktop_1440 | hero-cta-primary | height | 40 | 40 | 0 | PASS | — |
| desktop_1440 | hero-cta-secondary | width | 134.92 | 134.93 | -0.01 | PASS | — |
| desktop_1440 | hero-cta-secondary | height | 40 | 40 | 0 | PASS | — |
| desktop_1440 | hero-ctas | gap | 16 | 16 | 0 | PASS | — |
| desktop_1440 | trust | relY (vs hero) | 795.33 | 796.05 | -0.72 | PASS | — |
| desktop_1440 | trust | height | 183.67 | 183.95 | -0.28 | PASS | — |
| desktop_1440 | shift | height | 495.59 | 495.6 | -0.01 | PASS | — |
| desktop_1440 | shift-frame | padX (center-normalized) | 64.81 | 64.8 | +0.01 | PASS | — |
| desktop_1440 | shift-h2 | relY | 100.8 | 100.8 | 0 | PASS | — |
| desktop_1440 | shift-h2 | width | 505.92 | 505.94 | -0.02 | PASS | — |
| desktop_1440 | shift-h2 | height | 124.8 | 124.8 | 0 | PASS | — |
| desktop_1440 | shift-body | width | 529.27 | 529.26 | +0.01 | PASS | — |
| desktop_1440 | shift-body | height | 294 | 294 | 0 | PASS | — |
| desktop_1440 | shift-body | pGap | 42 | 42 | 0 | PASS | — |
| desktop_1440 | next-gen | height | 1148.39 | 1148.4 | -0.01 | PASS | — |
| desktop_1440 | next-gen-head | relY | 100 | 100 | 0 | PASS | — |
| desktop_1440 | nextgen-card-0 | width | 493 | 493 | 0 | PASS | — |
| desktop_1440 | nextgen-cards | gap | 80 | 80 | 0 | PASS | — |
| desktop_1440 | next-gen-stage | relY | 469.59 | 469.6 | -0.01 | PASS | — |
| desktop_1440 | next-gen-stage | width | 1135.19 | 1135.2 | -0.01 | PASS | — |
| desktop_1440 | next-gen-stage | height | 578 | 578 | 0 | PASS | — |
| desktop_1440 | build | height | 2495.39 | 2495.4 | -0.01 | PASS | — |
| desktop_1440 | build-pin | height | 655.39 | 655.4 | -0.01 | PASS | — |
| desktop_1440 | build-steps | width | 430 | 430 | 0 | PASS | — |
| desktop_1440 | build-step-0 (expanded) | height | 121.75 | 121.75 | 0 | PASS | — |
| desktop_1440 | before-after | height | 846.83 | 846.84 | -0.01 | PASS | — |
| desktop_1440 | ba-stage | relY | 210.39 | 210.4 | -0.01 | PASS | — |
| desktop_1440 | ba-stage | width | 1135 | 1135 | 0 | PASS | — |
| desktop_1440 | ba-stage | height | 536.44 | 536.44 | 0 | PASS | — |
| desktop_1440 | ba-handle | width | 33.3 | 33.3 | 0 | PASS | — |
| desktop_1440 | ba-handle | height | 33.3 | 33.3 | 0 | PASS | — |
| desktop_1440 | voices | height | 780.39 | 780.4 | -0.01 | PASS | — |
| desktop_1440 | voices-row | relY | 210.39 | 210.4 | -0.01 | PASS | — |
| desktop_1440 | voices-row | width | 1135.19 | 1135.2 | -0.01 | PASS | — |
| desktop_1440 | voices-row | height | 470 | 470 | 0 | PASS | — |
| desktop_1440 | voices-row | gap | 12 | 12 | 0 | PASS | — |
| desktop_1440 | voices-card-0 | width | 274.8 | 274.8 | 0 | PASS | — |
| desktop_1440 | voices-card-0 | height | 470 | 470 | 0 | PASS | — |
| desktop_1440 | voices-card-0 | paddingTop | 31 | 31 | 0 | PASS | — |
| desktop_1440 | voices-card-0 | paddingLeft | 31 | 31 | 0 | PASS | — |
| desktop_1440 | one-more-thing | height | 631.69 | 631.7 | -0.01 | PASS | — |
| desktop_1440 | omt-text | relY | 198.25 | 198.25 | 0 | PASS | — |
| desktop_1440 | omt-text | width | 509.98 | 510 | -0.02 | PASS | — |
| desktop_1440 | omt-visual | relY | 100 | 100 | 0 | PASS | — |
| desktop_1440 | omt-visual | width | 577.2 | 577.2 | 0 | PASS | — |
| desktop_1440 | omt-visual | height | 430.89 | 430.9 | -0.01 | PASS | — |
| desktop_1440 | omt-cta | width | 183.84 | 183.85 | -0.01 | PASS | — |
| desktop_1440 | omt-cta | height | 40 | 40 | 0 | PASS | — |
| desktop_1440 | audience | height | 706 | 706 | 0 | PASS | — |
| desktop_1440 | audience-row | relY | 100 | 100 | 0 | PASS | — |
| desktop_1440 | audience-row | width | 1135.19 | 1135.2 | -0.01 | PASS | — |
| desktop_1440 | audience-row | height | 506 | 506 | 0 | PASS | — |
| desktop_1440 | audience-row | gap | 20 | 20 | 0 | PASS | — |
| desktop_1440 | audience-left | width | 781.88 | 781.89 | -0.01 | PASS | — |
| desktop_1440 | audience-left | height | 506 | 506 | 0 | PASS | — |
| desktop_1440 | audience-right | width | 333.31 | 333.31 | 0 | PASS | — |
| desktop_1440 | audience-right | height | 506 | 506 | 0 | PASS | — |
| desktop_1440 | bottom-cta | height | 295.19 | 295.2 | -0.01 | PASS | — |
| desktop_1440 | bottom-cta-inner | relY | 80.8 | 80.8 | 0 | PASS | — |
| desktop_1440 | bottom-cta-inner | width | 1104.8 | 1104.8 | 0 | PASS | — |
| desktop_1440 | bottom-cta-h2 | width | 491.5 | 491.51 | -0.01 | PASS | — |
| desktop_1440 | bottom-cta-h2 | height | 134.39 | 134.4 | -0.01 | PASS | — |
| desktop_1440 | bottom-cta-btns | width | 308.09 | 308.1 | -0.01 | PASS | — |
| desktop_1440 | bottom-cta-btns | height | 40 | 40 | 0 | PASS | — |
| desktop_1440 | bottom-cta-btns | gap | 16 | 16 | 0 | PASS | — |
| desktop_1440 | footer | height | 899.39 | 899.4 | -0.01 | PASS | — |
| desktop_1440 | footer-top | relY | 80 | 80 | 0 | PASS | — |
| desktop_1440 | footer-top | width | 1104.8 | 1104.8 | 0 | PASS | — |
| desktop_1440 | footer-top | height | 617 | 617 | 0 | PASS | — |
| desktop_1440 | footer-brand | width | 130 | 130 | 0 | PASS | — |
| desktop_1440 | footer-cols | width | 821.19 | 821.2 | -0.01 | PASS | — |
| desktop_1440 | footer-bottom | relY | 797 | 797 | 0 | PASS | — |
| desktop_1440 | hero-copy | centerOffset | 0 | 0 | 0 | PASS | Viewport width delta vs ref=175.2px |
| desktop_1440 | shift-frame | centerOffset | 0 | 0 | 0 | PASS | Viewport width delta vs ref=175.2px |
| desktop_1440 | next-gen-stage | centerOffset | 0 | 0 | 0 | PASS | Viewport width delta vs ref=175.2px |
| desktop_1440 | ba-stage | centerOffset | 0 | 0 | 0 | PASS | Viewport width delta vs ref=175.2px |
| desktop_1440 | voices-row | centerOffset | 0 | 0 | 0 | PASS | Viewport width delta vs ref=175.2px |
| desktop_1440 | audience-row | centerOffset | 0 | 0 | 0 | PASS | Viewport width delta vs ref=175.2px |
| desktop_1440 | bottom-cta-inner | centerOffset | -0.01 | 0 | -0.01 | PASS | Viewport width delta vs ref=175.2px |
| desktop_1440 | footer-top | centerOffset | -0.01 | 0 | -0.01 | PASS | Viewport width delta vs ref=175.2px |
| tablet | nav | height | 56 | 56 | 0 | PASS | — |
| tablet | hero | height | 980 | 980 | 0 | PASS | — |
| tablet | hero-ctas | gap | 16 | 16 | 0 | PASS | — |
| tablet | trust | height | 183.67 | 183.95 | -0.28 | PASS | — |
| tablet | shift | height | 425.59 | 425.6 | -0.01 | PASS | — |
| tablet | shift-h2 | width | 671.19 | 671.2 | -0.01 | PASS | — |
| tablet | shift-h2 | height | 52 | 52 | 0 | PASS | — |
| tablet | next-gen | height | 1199.44 | 1199.45 | -0.01 | PASS | — |
| tablet | nextgen-card-0 | width | 643.19 | 643.2 | -0.01 | PASS | — |
| tablet | nextgen-card-0 | height | 82 | 82 | 0 | PASS | — |
| tablet | build | height | 1215.53 | 1215.54 | -0.01 | PASS | — |
| tablet | before-after | height | 561.13 | 561.13 | 0 | PASS | — |
| tablet | voices | height | 664 | 664 | 0 | PASS | — |
| tablet | voices-card-0 | paddingTop | 31 | 31 | 0 | PASS | — |
| tablet | voices-card-0 | paddingLeft | 31 | 31 | 0 | PASS | — |
| tablet | one-more-thing | height | 894.16 | 894.16 | 0 | PASS | — |
| tablet | audience | height | 1004 | 1004 | 0 | PASS | — |
| tablet | bottom-cta | height | 288.8 | 288.8 | 0 | PASS | — |
| tablet | footer | height | 1000.39 | 1000.4 | -0.01 | PASS | — |
| mobile | nav | height | 56 | 56 | 0 | PASS | — |
| mobile | hero | height | 800 | 800 | 0 | PASS | — |
| mobile | hero-cta-primary | width | 311.19 | 311.2 | -0.01 | PASS | — |
| mobile | hero-ctas | gap | 12 | 12 | 0 | PASS | — |
| mobile | trust | height | 136.81 | 137.05 | -0.24 | PASS | — |
| mobile | shift | height | 424 | 424 | 0 | PASS | — |
| mobile | shift-h2 | width | 309.59 | 309.6 | -0.01 | PASS | — |
| mobile | shift-h2 | height | 72.8 | 72.8 | 0 | PASS | — |
| mobile | next-gen | height | 1126.39 | 1126.4 | -0.01 | PASS | — |
| mobile | nextgen-card-0 | width | 289.59 | 289.6 | -0.01 | PASS | — |
| mobile | nextgen-card-0 | height | 64.69 | 64.7 | -0.01 | PASS | — |
| mobile | build | height | 945.03 | 945.04 | -0.01 | PASS | — |
| mobile | before-after | height | 629.42 | 629.43 | -0.01 | PASS | — |
| mobile | voices | height | 702.42 | 702.43 | -0.01 | PASS | — |
| mobile | voices-card-0 | paddingTop | 31 | 31 | 0 | PASS | — |
| mobile | voices-card-0 | paddingLeft | 31 | 31 | 0 | PASS | — |
| mobile | one-more-thing | height | 708.23 | 708.24 | -0.01 | PASS | — |
| mobile | audience | height | 794 | 794 | 0 | PASS | — |
| mobile | bottom-cta | height | 347.19 | 347.2 | -0.01 | PASS | — |
| mobile | bottom-cta-h2 | width | 311.19 | 311.2 | -0.01 | PASS | — |
| mobile | footer | height | 1398.13 | 1398.13 | 0 | PASS | — |
| mobile | footer-cols | colGap | 12 | 12 | 0 | PASS | — |

## 4. Flagged Box Deltas (> 4px)

- **desktop `banner-badge` (width) [ALLOWLISTED]:** actual `41.19px` vs expected `36.39px` (delta `+4.8px`) — ALLOWLISTED (Montserrat metric): 10px uppercase "NEW" + 7px horizontal padding renders 41.19px vs 36.39px Satoshi badge
- **desktop_1440 `banner-badge` (width) [ALLOWLISTED]:** actual `41.19px` vs expected `36.39px` (delta `+4.8px`) — ALLOWLISTED (Montserrat metric): 10px uppercase "NEW" + 7px horizontal padding renders 41.19px vs 36.39px Satoshi badge

## 5. Heading Line Counts (`Range.getClientRects()`)

| Viewport | Heading | Actual Lines | Expected Lines | Font Weight | Status | Sample Text |
|---|---|---|---|---|---|---|
| desktop | banner.cta | 1 | 1 | 500 | PASS | Explore the unified cohort workspace |
| desktop | hero.h1 | 1 | 1 | 600 | PASS | Teach for the applied era |
| desktop | shift.h2 | 2 | 2 | 600 | PASS | Learning is changing has changed. |
| desktop | nextGen.h2 | 1 | 1 | 600 | PASS | The modern learning workflow |
| desktop | build.h2 | 1 | 1 | 600 | PASS | Mirror coursework with real practice |
| desktop | beforeAfter.h2 | 1 | 1 | 600 | PASS | Build cohorts for the applied era |
| desktop | voices.h2 | 1 | 1 | 600 | PASS | Voices from placeholder cohorts |
| desktop | oneMoreThing.h2 | 1 | 1 | 600 | PASS | One more thing… |
| desktop | bottomCta.h2 | 2 | 2 | 600 | PASS | Ready to teach for the applied era |
| desktop_1440 | banner.cta | 1 | 1 | 500 | PASS | Explore the unified cohort workspace |
| desktop_1440 | hero.h1 | 1 | 1 | 600 | PASS | Teach for the applied era |
| desktop_1440 | shift.h2 | 2 | 2 | 600 | PASS | Learning is changing has changed. |
| desktop_1440 | nextGen.h2 | 1 | 1 | 600 | PASS | The modern learning workflow |
| desktop_1440 | build.h2 | 1 | 1 | 600 | PASS | Mirror coursework with real practice |
| desktop_1440 | beforeAfter.h2 | 1 | 1 | 600 | PASS | Build cohorts for the applied era |
| desktop_1440 | voices.h2 | 1 | 1 | 600 | PASS | Voices from placeholder cohorts |
| desktop_1440 | oneMoreThing.h2 | 1 | 1 | 600 | PASS | One more thing… |
| desktop_1440 | bottomCta.h2 | 2 | 2 | 600 | PASS | Ready to teach for the applied era |
| tablet | hero.h1 | 1 | 1 | 600 | PASS | Teach for the applied era |
| tablet | trust.label | 1 | 1 | 500 | PASS | Placeholder institution slots — academic & training cohorts  |
| tablet | shift.h2 | 1 | 1 | 600 | PASS | Learning is changing has changed. |
| tablet | nextGen.h2 | 1 | 1 | 600 | PASS | The modern learning workflow |
| tablet | build.h2 | 2 | 2 | 600 | PASS | Mirror coursework with real practice |
| tablet | beforeAfter.h2 | 1 | 1 | 600 | PASS | Build cohorts for the applied era |
| tablet | voices.h2 | 1 | 1 | 600 | PASS | Voices from placeholder cohorts |
| tablet | oneMoreThing.h2 | 1 | 1 | 600 | PASS | One more thing… |
| tablet | bottomCta.h2 | 1 | 1 | 600 | PASS | Ready to teach for the applied era |
| mobile | hero.h1 | 2 | 2 | 600 | PASS | Teach for the applied era |
| mobile | trust.label | 2 | 2 | 500 | PASS | Placeholder institution slots — academic & training cohorts  |
| mobile | shift.h2 | 2 | 2 | 600 | PASS | Learning is changing has changed. |
| mobile | nextGen.h2 | 1 | 1 | 600 | PASS | The modern learning workflow |
| mobile | build.h2 | 2 | 2 | 600 | PASS | Mirror coursework with real practice |
| mobile | beforeAfter.h2 | 2 | 2 | 600 | PASS | Build cohorts for the applied era |
| mobile | voices.h2 | 2 | 2 | 600 | PASS | Voices from placeholder cohorts |
| mobile | oneMoreThing.h2 | 1 | 1 | 600 | PASS | One more thing… |
| mobile | bottomCta.h2 | 2 | 2 | 600 | PASS | Ready to teach for the applied era |

## 6. Section & Box Geometry Snapshot (Parent-Relative `relY`, `padding`, `gap`, `centerOffset`)

### desktop (1280px innerWidth, scrollWidth=1280px, scrollHeight=9435px)

| Type | ID | x | relY | width | height | centerOffset | padding | gap |
|---|---|---|---|---|---|---|---|---|
| section | banner | 0 | 0 | 1280 | 42 | 0 | 0px 16px 0px 16px | normal / normal |
| section | nav | 0 | 0 | 1280 | 72 | 0 | 0px 0px 0px 0px | normal / normal |
| section | hero | 0 | 0 | 1280 | 980 | 0 | 72px 0px 0px 0px | normal / normal |
| section | trust | 0 | 795.33 | 1280 | 183.67 | 0 | 0px 0px 0px 0px | normal / normal |
| section | shift | 0 | 0 | 1280 | 495.59 | 0 | 0px 0px 0px 0px | normal / normal |
| section | next-gen | 0 | 0 | 1280 | 1148.39 | 0 | 0px 0px 0px 0px | normal / normal |
| section | build | 0 | 0 | 1280 | 2495.39 | 0 | 0px 0px 0px 0px | normal / normal |
| section | spacer-1 | 0 | 0 | 1280 | 38 | 0 | 0px 0px 0px 0px | normal / normal |
| section | before-after | 0 | 0 | 1280 | 846.83 | 0 | 100px 0px 100px 0px | normal / normal |
| section | spacer-2 | 0 | 0 | 1280 | 38 | 0 | 0px 0px 0px 0px | normal / normal |
| section | voices | 0 | 0 | 1280 | 780.39 | 0 | 100px 0px 100px 0px | normal / normal |
| section | spacer-3 | 0 | 0 | 1280 | 38 | 0 | 0px 0px 0px 0px | normal / normal |
| section | one-more-thing | 0 | 0 | 1280 | 631.69 | 0 | 0px 0px 0px 0px | normal / normal |
| section | audience | 0 | 0 | 1280 | 706 | 0 | 100px 0px 100px 0px | normal / normal |
| section | bottom-cta | 0 | 0 | 1280 | 295.19 | 0 | 80.8px 0px 80px 0px | normal / normal |
| section | footer | 0 | 0 | 1280 | 899.39 | 0 | 80px 0px 0px 0px | normal / normal |
| data-box | banner-badge | 490.5 | 11.5 | 41.19 | 18 | -128.91 | 0px 7px 0px 7px | normal / normal |
| data-box | banner-cta | 541.69 | 12.5 | 247.8 | 16 | 25.59 | 0px 0px 0px 0px | 6px / 6px |
| data-box | hero-nav | 0 | 0 | 1280 | 72 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | nav-inner | 87.59 | 0 | 1104.8 | 71 | -0.01 | 0px 0px 0px 0px | normal / normal |
| data-box | brand-logo-horizontal-color | 87.59 | 80 | 130 | 64.39 | -487.41 | 5px 5px 5px 5px | normal / normal |
| data-box | hero-copy | 277.98 | 311.52 | 724.03 | 225 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | hero-ctas | 485.95 | 494.02 | 308.09 | 40 | 0 | 0px 0px 0px 0px | 16px / 16px |
| data-box | hero-cta-primary | 485.95 | 494.02 | 157.17 | 40 | -75.46 | 0px 0px 0px 0px | 6px / 6px |
| data-box | hero-cta-secondary | 659.13 | 494.02 | 134.92 | 40 | 86.59 | 0px 0px 0px 0px | normal / normal |
| data-box | hero-trust | 0 | 795.33 | 1280 | 183.67 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | trust-label | 391.3 | 54.36 | 497.39 | 19.84 | -0.01 | 0px 8px 0px 8px | normal / normal |
| data-box | shift-frame | 72.41 | 0 | 1135.19 | 494.59 | 0 | 100.8px 0px 100.8px 0px | 100px / 100px |
| data-box | shift-h2 | 72.41 | 100.8 | 505.92 | 124.8 | -314.63 | 0px 0px 0px 0px | normal / normal |
| data-box | shift-body | 678.33 | 100.8 | 529.27 | 294 | 302.96 | 0px 0px 0px 0px | 42px / 42px |
| data-box | next-gen-head | 72.41 | 100 | 1135.19 | 321.59 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | nextgen-card-0 | 72.41 | 171.2 | 493 | 250 | -321.09 | 28px 28px 28px 28px | normal / normal |
| data-box | nextgen-card-1 | 645.41 | 171.2 | 493 | 250 | 251.91 | 28px 28px 28px 28px | normal / normal |
| data-box | next-gen-stage | 72.41 | 469.59 | 1135.19 | 578 | 0 | 24px 24px 24px 24px | normal / normal |
| data-box | build-pin | 72.41 | 0 | 1135.19 | 655.39 | 0 | 56px 0px 56px 0px | normal / normal |
| data-box | build-steps | 72.41 | 162.39 | 430 | 283.75 | -352.59 | 0px 0px 0px 0px | normal / normal |
| data-box | build-step-0 | 72.41 | 162.39 | 430 | 121.75 | -352.59 | 12px 0px 12px 0px | normal / normal |
| data-box | build-step-1 | 72.41 | 284.14 | 430 | 54 | -352.59 | 12px 0px 12px 0px | normal / normal |
| data-box | build-step-2 | 72.41 | 338.14 | 430 | 54 | -352.59 | 12px 0px 12px 0px | normal / normal |
| data-box | build-step-3 | 72.41 | 392.14 | 430 | 54 | -352.59 | 12px 0px 12px 0px | normal / normal |
| data-box | build-stage | 562.41 | 162.39 | 645.19 | 480 | 245 | 24px 24px 24px 24px | normal / normal |
| data-box | ba-stage | 72.5 | 210.39 | 1135 | 536.44 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-after | 73.5 | 211.39 | 1133 | 534.44 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-before | 73.5 | 211.39 | 1133 | 534.44 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-divider | 640 | 211.39 | 2 | 534.44 | 1 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-handle | 623.35 | 461.96 | 33.3 | 33.3 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | voices-row | 72.41 | 210.39 | 1135.19 | 470 | 0 | 0px 0px 0px 0px | 12px / 12px |
| data-box | voices-card-0 | 72.41 | 210.39 | 274.8 | 470 | -430.2 | 31px 31px 31px 31px | normal / normal |
| data-box | voices-card-1 | 359.2 | 210.39 | 274.8 | 470 | -143.4 | 31px 31px 31px 31px | normal / normal |
| data-box | voices-card-2 | 646 | 210.39 | 274.8 | 470 | 143.4 | 31px 31px 31px 31px | normal / normal |
| data-box | voices-card-3 | 932.8 | 210.39 | 274.8 | 470 | 430.2 | 31px 31px 31px 31px | normal / normal |
| data-box | omt-text | 72.41 | 198.25 | 509.98 | 234.39 | -312.6 | 0px 0px 0px 0px | normal / normal |
| data-box | omt-cta | 72.41 | 383.83 | 183.84 | 40 | -475.67 | 0px 0px 0px 0px | 6px / 6px |
| data-box | omt-visual | 630.39 | 100 | 577.2 | 430.89 | 278.99 | 32px 32px 32px 32px | normal / normal |
| data-box | audience-row | 72.41 | 100 | 1135.19 | 506 | 0 | 0px 0px 0px 0px | 20px / 20px |
| data-box | audience-left | 72.41 | 100 | 781.88 | 506 | -176.66 | 48px 48px 48px 48px | normal / normal |
| data-box | aud-left-secondary | 121.41 | 519 | 143.67 | 38 | -446.76 | 0px 20px 0px 20px | normal / normal |
| data-box | aud-left-primary | 277.08 | 519 | 157.17 | 38 | -284.34 | 0px 20px 0px 20px | 6px / 6px |
| data-box | audience-right | 874.28 | 100 | 333.31 | 506 | 400.94 | 48px 36px 48px 36px | normal / normal |
| data-box | aud-right-cta | 911.28 | 519 | 180.17 | 38 | 361.37 | 0px 20px 0px 20px | normal / normal |
| data-box | bottom-cta-inner | 87.59 | 80.8 | 1104.8 | 134.39 | -0.01 | 0px 0px 0px 0px | 32px / 32px |
| data-box | bottom-cta-h2 | 87.59 | 80.8 | 491.5 | 134.39 | -306.66 | 0px 0px 0px 0px | normal / normal |
| data-box | bottom-cta-btns | 884.3 | 127.98 | 308.09 | 40 | 398.34 | 0px 0px 0px 0px | 16px / 16px |
| data-box | bottom-cta-primary | 884.3 | 127.98 | 157.17 | 40 | 322.88 | 0px 0px 0px 0px | 6px / 6px |
| data-box | bottom-cta-secondary | 1057.47 | 127.98 | 134.92 | 40 | 484.93 | 0px 0px 0px 0px | normal / normal |
| data-box | footer-top | 87.59 | 80 | 1104.8 | 617 | -0.01 | 0px 0px 0px 0px | 48px / 48px |
| data-box | footer-brand | 87.59 | 80 | 130 | 617 | -487.41 | 0px 0px 0px 0px | normal / normal |
| data-box | footer-cols | 371.2 | 80 | 821.19 | 617 | 141.8 | 0px 0px 0px 0px | 64px / normal |
| data-box | footer-bottom | 87.59 | 797 | 1104.8 | 22.39 | -0.01 | 0px 0px 0px 0px | 12px / 12px |

### desktop_1440 (1440px innerWidth, scrollWidth=1440px, scrollHeight=9435px)

| Type | ID | x | relY | width | height | centerOffset | padding | gap |
|---|---|---|---|---|---|---|---|---|
| section | banner | 0 | 0 | 1440 | 42 | 0 | 0px 16px 0px 16px | normal / normal |
| section | nav | 0 | 0 | 1440 | 72 | 0 | 0px 0px 0px 0px | normal / normal |
| section | hero | 0 | 0 | 1440 | 980 | 0 | 72px 0px 0px 0px | normal / normal |
| section | trust | 0 | 795.33 | 1440 | 183.67 | 0 | 0px 0px 0px 0px | normal / normal |
| section | shift | 0 | 0 | 1440 | 495.59 | 0 | 0px 0px 0px 0px | normal / normal |
| section | next-gen | 0 | 0 | 1440 | 1148.39 | 0 | 0px 0px 0px 0px | normal / normal |
| section | build | 0 | 0 | 1440 | 2495.39 | 0 | 0px 0px 0px 0px | normal / normal |
| section | spacer-1 | 0 | 0 | 1440 | 38 | 0 | 0px 0px 0px 0px | normal / normal |
| section | before-after | 0 | 0 | 1440 | 846.83 | 0 | 100px 0px 100px 0px | normal / normal |
| section | spacer-2 | 0 | 0 | 1440 | 38 | 0 | 0px 0px 0px 0px | normal / normal |
| section | voices | 0 | 0 | 1440 | 780.39 | 0 | 100px 0px 100px 0px | normal / normal |
| section | spacer-3 | 0 | 0 | 1440 | 38 | 0 | 0px 0px 0px 0px | normal / normal |
| section | one-more-thing | 0 | 0 | 1440 | 631.69 | 0 | 0px 0px 0px 0px | normal / normal |
| section | audience | 0 | 0 | 1440 | 706 | 0 | 100px 0px 100px 0px | normal / normal |
| section | bottom-cta | 0 | 0 | 1440 | 295.19 | 0 | 80.8px 0px 80px 0px | normal / normal |
| section | footer | 0 | 0 | 1440 | 899.39 | 0 | 80px 0px 0px 0px | normal / normal |
| data-box | banner-badge | 570.5 | 11.5 | 41.19 | 18 | -128.91 | 0px 7px 0px 7px | normal / normal |
| data-box | banner-cta | 621.69 | 12.5 | 247.8 | 16 | 25.59 | 0px 0px 0px 0px | 6px / 6px |
| data-box | hero-nav | 0 | 0 | 1440 | 72 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | nav-inner | 167.59 | 0 | 1104.8 | 71 | -0.01 | 0px 0px 0px 0px | normal / normal |
| data-box | brand-logo-horizontal-color | 167.59 | 80 | 130 | 64.39 | -487.41 | 5px 5px 5px 5px | normal / normal |
| data-box | hero-copy | 357.98 | 311.52 | 724.03 | 225 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | hero-ctas | 565.95 | 494.02 | 308.09 | 40 | 0 | 0px 0px 0px 0px | 16px / 16px |
| data-box | hero-cta-primary | 565.95 | 494.02 | 157.17 | 40 | -75.46 | 0px 0px 0px 0px | 6px / 6px |
| data-box | hero-cta-secondary | 739.13 | 494.02 | 134.92 | 40 | 86.59 | 0px 0px 0px 0px | normal / normal |
| data-box | hero-trust | 0 | 795.33 | 1440 | 183.67 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | trust-label | 471.3 | 54.36 | 497.39 | 19.84 | -0.01 | 0px 8px 0px 8px | normal / normal |
| data-box | shift-frame | 152.41 | 0 | 1135.19 | 494.59 | 0 | 100.8px 0px 100.8px 0px | 100px / 100px |
| data-box | shift-h2 | 152.41 | 100.8 | 505.92 | 124.8 | -314.63 | 0px 0px 0px 0px | normal / normal |
| data-box | shift-body | 758.33 | 100.8 | 529.27 | 294 | 302.96 | 0px 0px 0px 0px | 42px / 42px |
| data-box | next-gen-head | 152.41 | 100 | 1135.19 | 321.59 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | nextgen-card-0 | 152.41 | 171.2 | 493 | 250 | -321.09 | 28px 28px 28px 28px | normal / normal |
| data-box | nextgen-card-1 | 725.41 | 171.2 | 493 | 250 | 251.91 | 28px 28px 28px 28px | normal / normal |
| data-box | next-gen-stage | 152.41 | 469.59 | 1135.19 | 578 | 0 | 24px 24px 24px 24px | normal / normal |
| data-box | build-pin | 152.41 | 0 | 1135.19 | 655.39 | 0 | 56px 0px 56px 0px | normal / normal |
| data-box | build-steps | 152.41 | 162.39 | 430 | 283.75 | -352.59 | 0px 0px 0px 0px | normal / normal |
| data-box | build-step-0 | 152.41 | 162.39 | 430 | 121.75 | -352.59 | 12px 0px 12px 0px | normal / normal |
| data-box | build-step-1 | 152.41 | 284.14 | 430 | 54 | -352.59 | 12px 0px 12px 0px | normal / normal |
| data-box | build-step-2 | 152.41 | 338.14 | 430 | 54 | -352.59 | 12px 0px 12px 0px | normal / normal |
| data-box | build-step-3 | 152.41 | 392.14 | 430 | 54 | -352.59 | 12px 0px 12px 0px | normal / normal |
| data-box | build-stage | 642.41 | 162.39 | 645.19 | 480 | 245 | 24px 24px 24px 24px | normal / normal |
| data-box | ba-stage | 152.5 | 210.39 | 1135 | 536.44 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-after | 153.5 | 211.39 | 1133 | 534.44 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-before | 153.5 | 211.39 | 1133 | 534.44 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-divider | 720 | 211.39 | 2 | 534.44 | 1 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-handle | 703.35 | 461.96 | 33.3 | 33.3 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | voices-row | 152.41 | 210.39 | 1135.19 | 470 | 0 | 0px 0px 0px 0px | 12px / 12px |
| data-box | voices-card-0 | 152.41 | 210.39 | 274.8 | 470 | -430.2 | 31px 31px 31px 31px | normal / normal |
| data-box | voices-card-1 | 439.2 | 210.39 | 274.8 | 470 | -143.4 | 31px 31px 31px 31px | normal / normal |
| data-box | voices-card-2 | 726 | 210.39 | 274.8 | 470 | 143.4 | 31px 31px 31px 31px | normal / normal |
| data-box | voices-card-3 | 1012.8 | 210.39 | 274.8 | 470 | 430.2 | 31px 31px 31px 31px | normal / normal |
| data-box | omt-text | 152.41 | 198.25 | 509.98 | 234.39 | -312.6 | 0px 0px 0px 0px | normal / normal |
| data-box | omt-cta | 152.41 | 383.83 | 183.84 | 40 | -475.67 | 0px 0px 0px 0px | 6px / 6px |
| data-box | omt-visual | 710.39 | 100 | 577.2 | 430.89 | 278.99 | 32px 32px 32px 32px | normal / normal |
| data-box | audience-row | 152.41 | 100 | 1135.19 | 506 | 0 | 0px 0px 0px 0px | 20px / 20px |
| data-box | audience-left | 152.41 | 100 | 781.88 | 506 | -176.66 | 48px 48px 48px 48px | normal / normal |
| data-box | aud-left-secondary | 201.41 | 519 | 143.67 | 38 | -446.76 | 0px 20px 0px 20px | normal / normal |
| data-box | aud-left-primary | 357.08 | 519 | 157.17 | 38 | -284.34 | 0px 20px 0px 20px | 6px / 6px |
| data-box | audience-right | 954.28 | 100 | 333.31 | 506 | 400.94 | 48px 36px 48px 36px | normal / normal |
| data-box | aud-right-cta | 991.28 | 519 | 180.17 | 38 | 361.37 | 0px 20px 0px 20px | normal / normal |
| data-box | bottom-cta-inner | 167.59 | 80.8 | 1104.8 | 134.39 | -0.01 | 0px 0px 0px 0px | 32px / 32px |
| data-box | bottom-cta-h2 | 167.59 | 80.8 | 491.5 | 134.39 | -306.66 | 0px 0px 0px 0px | normal / normal |
| data-box | bottom-cta-btns | 964.3 | 127.98 | 308.09 | 40 | 398.34 | 0px 0px 0px 0px | 16px / 16px |
| data-box | bottom-cta-primary | 964.3 | 127.98 | 157.17 | 40 | 322.88 | 0px 0px 0px 0px | 6px / 6px |
| data-box | bottom-cta-secondary | 1137.47 | 127.98 | 134.92 | 40 | 484.93 | 0px 0px 0px 0px | normal / normal |
| data-box | footer-top | 167.59 | 80 | 1104.8 | 617 | -0.01 | 0px 0px 0px 0px | 48px / 48px |
| data-box | footer-brand | 167.59 | 80 | 130 | 617 | -487.41 | 0px 0px 0px 0px | normal / normal |
| data-box | footer-cols | 451.2 | 80 | 821.19 | 617 | 141.8 | 0px 0px 0px 0px | 64px / normal |
| data-box | footer-bottom | 167.59 | 797 | 1104.8 | 22.39 | -0.01 | 0px 0px 0px 0px | 12px / 12px |

### tablet (768px innerWidth, scrollWidth=768px, scrollHeight=8389px)

| Type | ID | x | relY | width | height | centerOffset | padding | gap |
|---|---|---|---|---|---|---|---|---|
| section | banner | 0 | 0 | 768 | 42 | 0 | 0px 16px 0px 16px | normal / normal |
| section | nav | 0 | 0 | 768 | 56 | 0 | 0px 0px 0px 0px | normal / normal |
| section | hero | 0 | 0 | 768 | 980 | 0 | 56px 0px 0px 0px | normal / normal |
| section | trust | 0 | 795.33 | 768 | 183.67 | 0 | 0px 0px 0px 0px | normal / normal |
| section | shift | 0 | 0 | 768 | 425.59 | 0 | 0px 0px 0px 0px | normal / normal |
| section | next-gen | 0 | 0 | 768 | 1199.44 | 0 | 0px 0px 0px 0px | normal / normal |
| section | build | 0 | 0 | 768 | 1215.53 | 0 | 0px 0px 0px 0px | normal / normal |
| section | spacer-1 | 0 | 0 | 768 | 38 | 0 | 0px 0px 0px 0px | normal / normal |
| section | before-after | 0 | 0 | 768 | 561.13 | 0 | 64px 0px 64px 0px | normal / normal |
| section | spacer-2 | 0 | 0 | 768 | 38 | 0 | 0px 0px 0px 0px | normal / normal |
| section | voices | 0 | 0 | 768 | 664 | 0 | 64px 0px 64px 0px | normal / normal |
| section | spacer-3 | 0 | 0 | 768 | 38 | 0 | 0px 0px 0px 0px | normal / normal |
| section | one-more-thing | 0 | 0 | 768 | 894.16 | 0 | 0px 0px 0px 0px | normal / normal |
| section | audience | 0 | 0 | 768 | 1004 | 0 | 72px 0px 72px 0px | normal / normal |
| section | bottom-cta | 0 | 0 | 768 | 288.8 | 0 | 64px 0px 64px 0px | normal / normal |
| section | footer | 0 | 0 | 768 | 1000.39 | 0 | 64px 0px 0px 0px | normal / normal |
| data-box | banner-badge | 234.5 | 11.5 | 41.19 | 18 | -128.91 | 0px 7px 0px 7px | normal / normal |
| data-box | banner-cta | 285.69 | 12.5 | 247.8 | 16 | 25.59 | 0px 0px 0px 0px | 6px / 6px |
| data-box | hero-nav | 0 | 0 | 768 | 56 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | nav-inner | 47.59 | 0 | 672.8 | 55 | -0.01 | 0px 0px 0px 0px | normal / normal |
| data-box | brand-logo-horizontal-color | 47.59 | 64 | 130 | 64.39 | -271.41 | 5px 5px 5px 5px | normal / normal |
| data-box | brand-logo-symbol-color | 47.59 | 5.45 | 38 | 44.09 | -317.41 | 5px 5px 5px 5px | normal / normal |
| data-box | hero-copy | 21.98 | 311.52 | 724.03 | 225 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | hero-ctas | 229.95 | 494.02 | 308.09 | 40 | 0 | 0px 0px 0px 0px | 16px / 16px |
| data-box | hero-cta-primary | 229.95 | 494.02 | 157.17 | 40 | -75.46 | 0px 0px 0px 0px | 6px / 6px |
| data-box | hero-cta-secondary | 403.13 | 494.02 | 134.92 | 40 | 86.59 | 0px 0px 0px 0px | normal / normal |
| data-box | hero-trust | 0 | 795.33 | 768 | 183.67 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | trust-label | 135.3 | 54.36 | 497.39 | 19.84 | -0.01 | 0px 8px 0px 8px | normal / normal |
| data-box | shift-frame | 48.41 | 0 | 671.19 | 424.59 | 0 | 72px 0px 72px 0px | normal / normal |
| data-box | shift-h2 | 48.41 | 72 | 671.19 | 52 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | shift-body | 48.41 | 180 | 671.19 | 124.72 | 0 | 0px 0px 0px 0px | 24px / 24px |
| data-box | next-gen-head | 48.41 | 80 | 671.19 | 243.2 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | nextgen-card-0 | 62.41 | 143.2 | 643.19 | 82 | 0 | 12px 20px 12px 20px | normal / normal |
| data-box | nextgen-card-1 | 62.41 | 241.2 | 643.19 | 82 | 0 | 12px 20px 12px 20px | normal / normal |
| data-box | next-gen-stage | 48.41 | 359.2 | 671.19 | 560 | 0 | 24px 24px 24px 24px | normal / normal |
| data-box | build-pin | 48.41 | 0 | 671.19 | 1003.66 | 0 | 72px 0px 72px 0px | normal / normal |
| data-box | build-steps | 48.41 | 212 | 671.19 | 291.66 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | build-step-0 | 48.41 | 212 | 671.19 | 112.59 | 0 | 12px 0px 12px 0px | normal / normal |
| data-box | build-step-1 | 48.41 | 324.59 | 671.19 | 59.69 | 0 | 12px 0px 12px 0px | normal / normal |
| data-box | build-step-2 | 48.41 | 384.28 | 671.19 | 59.69 | 0 | 12px 0px 12px 0px | normal / normal |
| data-box | build-step-3 | 48.41 | 443.97 | 671.19 | 59.69 | 0 | 12px 0px 12px 0px | normal / normal |
| data-box | build-stage | 48.41 | 551.66 | 671.19 | 380 | 0 | 24px 24px 24px 24px | normal / normal |
| data-box | ba-stage | 48.41 | 152 | 671.19 | 340 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-after | 49.41 | 153 | 669.19 | 338 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-before | 49.41 | 153 | 669.19 | 338 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-divider | 384 | 153 | 2 | 338 | 1 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-handle | 367.35 | 305.35 | 33.3 | 33.3 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | voices-row | 48.41 | 152 | 671.19 | 398 | 0 | 0px 0px 8px 0px | 12px / 12px |
| data-box | voices-card-0 | 48.41 | 152 | 260 | 390 | -205.59 | 31px 31px 31px 31px | normal / normal |
| data-box | voices-card-1 | 320.41 | 152 | 260 | 390 | 66.41 | 31px 31px 31px 31px | normal / normal |
| data-box | voices-card-2 | 592.41 | 152 | 260 | 390 | 338.41 | 31px 31px 31px 31px | normal / normal |
| data-box | voices-card-3 | 864.41 | 152 | 260 | 390 | 610.41 | 31px 31px 31px 31px | normal / normal |
| data-box | omt-text | 48.41 | 72 | 671.19 | 206.39 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | omt-cta | 48.41 | 238.39 | 183.84 | 40 | -243.67 | 0px 0px 0px 0px | 6px / 6px |
| data-box | omt-visual | 48.41 | 318.39 | 671.19 | 430 | 0 | 32px 32px 32px 32px | normal / normal |
| data-box | audience-row | 48.41 | 72 | 671.19 | 860 | 0 | 0px 0px 0px 0px | 20px / 20px |
| data-box | audience-left | 48.41 | 72 | 671.19 | 420 | 0 | 36px 36px 36px 36px | normal / normal |
| data-box | aud-left-secondary | 85.41 | 417 | 143.67 | 38 | -226.76 | 0px 20px 0px 20px | normal / normal |
| data-box | aud-left-primary | 241.08 | 417 | 157.17 | 38 | -64.34 | 0px 20px 0px 20px | 6px / 6px |
| data-box | audience-right | 48.41 | 512 | 671.19 | 420 | 0 | 36px 36px 36px 36px | normal / normal |
| data-box | aud-right-cta | 85.41 | 857 | 180.17 | 38 | -208.51 | 0px 20px 0px 20px | normal / normal |
| data-box | bottom-cta-inner | 47.59 | 64 | 672.8 | 128 | -0.01 | 0px 0px 0px 0px | 32px / 32px |
| data-box | bottom-cta-h2 | 47.59 | 64 | 575.69 | 56 | -48.56 | 0px 0px 0px 0px | normal / normal |
| data-box | bottom-cta-btns | 47.59 | 152 | 672.8 | 40 | -0.01 | 0px 0px 0px 0px | 16px / 16px |
| data-box | bottom-cta-primary | 47.59 | 152 | 157.17 | 40 | -257.82 | 0px 0px 0px 0px | 6px / 6px |
| data-box | bottom-cta-secondary | 220.77 | 152 | 134.92 | 40 | -95.77 | 0px 0px 0px 0px | normal / normal |
| data-box | footer-top | 47.59 | 64 | 672.8 | 545.77 | -0.01 | 0px 0px 0px 0px | 40px / 40px |
| data-box | footer-brand | 47.59 | 64 | 672.8 | 111.39 | -0.01 | 0px 0px 0px 0px | normal / normal |
| data-box | footer-cols | 47.59 | 215.39 | 672.8 | 394.38 | -0.01 | 0px 0px 0px 0px | 44px / normal |
| data-box | footer-bottom | 47.59 | 930 | 672.8 | 22.39 | -0.01 | 0px 0px 0px 0px | 12px / 12px |

### mobile (390px innerWidth, scrollWidth=390px, scrollHeight=7989px)

| Type | ID | x | relY | width | height | centerOffset | padding | gap |
|---|---|---|---|---|---|---|---|---|
| section | banner | 0 | 0 | 390 | 42 | 0 | 0px 16px 0px 16px | normal / normal |
| section | nav | 0 | 0 | 390 | 56 | 0 | 0px 0px 0px 0px | normal / normal |
| section | hero | 0 | 0 | 390 | 800 | 0 | 56px 0px 0px 0px | normal / normal |
| section | trust | 0 | 662.19 | 390 | 136.81 | 0 | 0px 0px 0px 0px | normal / normal |
| section | shift | 0 | 0 | 390 | 424 | 0 | 0px 0px 0px 0px | normal / normal |
| section | next-gen | 0 | 0 | 390 | 1126.39 | 0 | 0px 0px 0px 0px | normal / normal |
| section | build | 0 | 0 | 390 | 945.03 | 0 | 0px 0px 0px 0px | normal / normal |
| section | spacer-1 | 0 | 0 | 390 | 24 | 0 | 0px 0px 0px 0px | normal / normal |
| section | before-after | 0 | 0 | 390 | 629.42 | 0 | 48px 0px 48px 0px | normal / normal |
| section | spacer-2 | 0 | 0 | 390 | 24 | 0 | 0px 0px 0px 0px | normal / normal |
| section | voices | 0 | 0 | 390 | 702.42 | 0 | 48px 0px 48px 0px | normal / normal |
| section | spacer-3 | 0 | 0 | 390 | 24 | 0 | 0px 0px 0px 0px | normal / normal |
| section | one-more-thing | 0 | 0 | 390 | 708.23 | 0 | 0px 0px 0px 0px | normal / normal |
| section | audience | 0 | 0 | 390 | 794 | 0 | 48px 0px 48px 0px | normal / normal |
| section | bottom-cta | 0 | 0 | 390 | 347.19 | 0 | 56px 0px 56px 0px | normal / normal |
| section | footer | 0 | 0 | 390 | 1398.13 | 0 | 48px 0px 0px 0px | normal / normal |
| data-box | banner-badge | 46.5 | 11.5 | 41.19 | 18 | -127.91 | 0px 7px 0px 7px | normal / normal |
| data-box | banner-cta | 95.69 | 12.5 | 247.8 | 16 | 24.59 | 0px 0px 0px 0px | 6px / 6px |
| data-box | hero-nav | 0 | 0 | 390 | 56 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | nav-inner | 39.41 | 0 | 311.19 | 55 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | brand-logo-horizontal-color | 39.41 | 48 | 130 | 64.39 | -90.59 | 5px 5px 5px 5px | normal / normal |
| data-box | brand-logo-symbol-color | 39.41 | 5.45 | 38 | 44.09 | -136.59 | 5px 5px 5px 5px | normal / normal |
| data-box | hero-copy | 26 | 208 | 338 | 294.31 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | hero-ctas | 39.41 | 410.31 | 311.19 | 92 | 0 | 0px 0px 0px 0px | 12px / 12px |
| data-box | hero-cta-primary | 39.41 | 410.31 | 311.19 | 40 | 0 | 0px 0px 0px 0px | 6px / 6px |
| data-box | hero-cta-secondary | 39.41 | 462.31 | 311.19 | 40 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | hero-trust | 0 | 662.19 | 390 | 136.81 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | trust-label | 39.41 | 28.34 | 311.19 | 35 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | shift-frame | 39.41 | 0 | 311.19 | 423 | 0 | 48px 0px 48px 0px | normal / normal |
| data-box | shift-h2 | 40.2 | 48 | 309.59 | 72.8 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | shift-body | 39.41 | 148.8 | 311.19 | 177.28 | 0 | 0px 0px 0px 0px | 20px / 20px |
| data-box | next-gen-head | 39.41 | 56 | 311.19 | 191.38 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | nextgen-card-0 | 50.2 | 106 | 289.59 | 64.69 | 0 | 8px 16px 8px 16px | normal / normal |
| data-box | nextgen-card-1 | 50.2 | 182.69 | 289.59 | 64.69 | 0 | 8px 16px 8px 16px | normal / normal |
| data-box | next-gen-stage | 39.41 | 275.38 | 311.19 | 520 | 0 | 14px 14px 14px 14px | normal / normal |
| data-box | build-pin | 39.41 | 0 | 311.19 | 824.5 | 0 | 48px 0px 48px 0px | normal / normal |
| data-box | build-steps | 39.41 | 145.41 | 311.19 | 293.09 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | build-step-0 | 39.41 | 145.41 | 311.19 | 125.7 | 0 | 12px 0px 12px 0px | normal / normal |
| data-box | build-step-1 | 39.41 | 271.11 | 311.19 | 55.8 | 0 | 12px 0px 12px 0px | normal / normal |
| data-box | build-step-2 | 39.41 | 326.91 | 311.19 | 55.8 | 0 | 12px 0px 12px 0px | normal / normal |
| data-box | build-step-3 | 39.41 | 382.7 | 311.19 | 55.8 | 0 | 12px 0px 12px 0px | normal / normal |
| data-box | build-stage | 39.41 | 486.5 | 311.19 | 290 | 0 | 14px 14px 14px 14px | normal / normal |
| data-box | ba-stage | 39.41 | 149.41 | 311.19 | 390 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-after | 40.41 | 150.41 | 309.19 | 388 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-before | 40.41 | 150.41 | 309.19 | 388 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-divider | 195 | 150.41 | 2 | 388 | 1 | 0px 0px 0px 0px | normal / normal |
| data-box | ba-handle | 178.35 | 327.76 | 33.3 | 33.3 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | voices-row | 39.41 | 149.41 | 311.19 | 438 | 0 | 0px 0px 8px 0px | 12px / 12px |
| data-box | voices-card-0 | 39.41 | 149.41 | 274 | 430 | -18.59 | 31px 31px 31px 31px | normal / normal |
| data-box | voices-card-1 | 325.41 | 149.41 | 274 | 430 | 267.41 | 31px 31px 31px 31px | normal / normal |
| data-box | voices-card-2 | 611.41 | 149.41 | 274 | 430 | 553.41 | 31px 31px 31px 31px | normal / normal |
| data-box | voices-card-3 | 897.41 | 149.41 | 274 | 430 | 839.41 | 31px 31px 31px 31px | normal / normal |
| data-box | omt-text | 39.41 | 48 | 311.19 | 204.58 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | omt-cta | 39.41 | 212.58 | 183.84 | 40 | -63.67 | 0px 0px 0px 0px | 6px / 6px |
| data-box | omt-visual | 39.41 | 284.58 | 311.19 | 296 | 0 | 20px 20px 20px 20px | normal / normal |
| data-box | audience-row | 39.41 | 48 | 311.19 | 698 | 0 | 0px 0px 0px 0px | 16px / 16px |
| data-box | audience-left | 39.41 | 48 | 311.19 | 366 | 0 | 24px 24px 24px 24px | normal / normal |
| data-box | aud-left-secondary | 64.41 | 301 | 143.67 | 38 | -58.76 | 0px 20px 0px 20px | normal / normal |
| data-box | aud-left-primary | 64.41 | 351 | 157.17 | 38 | -52.01 | 0px 20px 0px 20px | 6px / 6px |
| data-box | audience-right | 39.41 | 430 | 311.19 | 316 | 0 | 24px 24px 24px 24px | normal / normal |
| data-box | aud-right-cta | 64.41 | 683 | 180.17 | 38 | -40.51 | 0px 20px 0px 20px | normal / normal |
| data-box | bottom-cta-inner | 39.41 | 56 | 311.19 | 142.41 | 0 | 0px 0px 0px 0px | 24px / 24px |
| data-box | bottom-cta-h2 | 39.41 | 56 | 311.19 | 78.41 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | bottom-cta-btns | 39.41 | 158.41 | 311.19 | 40 | 0 | 0px 0px 0px 0px | 12px / 12px |
| data-box | bottom-cta-primary | 39.41 | 158.41 | 157.17 | 40 | -77.01 | 0px 0px 0px 0px | 6px / 6px |
| data-box | bottom-cta-secondary | 208.58 | 158.41 | 134.92 | 40 | 81.04 | 0px 0px 0px 0px | normal / normal |
| data-box | footer-top | 39.41 | 48 | 311.19 | 763.95 | 0 | 0px 0px 0px 0px | 40px / 40px |
| data-box | footer-brand | 39.41 | 48 | 311.19 | 111.39 | 0 | 0px 0px 0px 0px | normal / normal |
| data-box | footer-cols | 39.41 | 199.39 | 311.19 | 612.56 | 0 | 0px 0px 0px 0px | 28px / 12px |
| data-box | footer-bottom | 39.41 | 1294.63 | 311.19 | 67.5 | 0 | 0px 0px 0px 0px | 12px / 12px |

## 7. WCAG AA Contrast Summary

- **desktop:** 205 visible text nodes audited, minimum ratio `4.61:1`, failures: `0`, forbidden Sky/White pairs: `0`
- **desktop_1440:** 205 visible text nodes audited, minimum ratio `4.61:1`, failures: `0`, forbidden Sky/White pairs: `0`
- **tablet:** 194 visible text nodes audited, minimum ratio `4.61:1`, failures: `0`, forbidden Sky/White pairs: `0`
- **mobile:** 164 visible text nodes audited, minimum ratio `4.61:1`, failures: `0`, forbidden Sky/White pairs: `0`