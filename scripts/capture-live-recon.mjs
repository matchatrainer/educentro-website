import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const TARGET_URL = 'https://www.hackerrank.com/';
const OUT_DIR = path.resolve('docs/recon');
const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-390', width: 390, height: 844 },
];

const ANALYTICS_HOSTS = [
  'google-analytics',
  'googletagmanager',
  'doubleclick',
  'facebook',
  'linkedin',
  'segment',
  'hubspot',
  'hotjar',
  'clarity',
  'amplitude',
  'mixpanel',
  'intercom',
  'drift',
  'sentry',
  'datadog',
  'cdn-cgi/rum',
  'onetrust',
  'cookielaw',
  'marketo',
  '6sc.co',
  'clearbit',
  'hs-scripts',
  'hs-analytics',
  'demandbase',
];

function isAnalytics(urlStr) {
  const lower = urlStr.toLowerCase();
  return ANALYTICS_HOSTS.some((h) => lower.includes(h));
}

function summarizeShape(val, depth = 0) {
  if (depth > 3) return typeof val;
  if (val === null) return 'null';
  if (Array.isArray(val)) {
    return val.length ? [summarizeShape(val[0], depth + 1)] : [];
  }
  if (typeof val === 'object') {
    const out = {};
    for (const key of Object.keys(val).slice(0, 20)) {
      out[key] = summarizeShape(val[key], depth + 1);
    }
    return out;
  }
  return typeof val;
}

async function dismissCookieBanner(page) {
  // Just hide the cookie banner visually for layout measurement if present, without accepting tracking cookies.
  await page.evaluate(() => {
    const ot = document.querySelector('#onetrust-banner-sdk, #onetrust-consent-sdk');
    if (ot) ot.setAttribute('data-recon-hidden', 'true');
  });
}

async function extractDomData(page, vp) {
  return await page.evaluate((viewport) => {
    const docEl = document.documentElement;
    const round = (n) => Math.round(n * 100) / 100;

    function getLineCount(el) {
      try {
        const range = document.createRange();
        range.selectNodeContents(el);
        const rects = Array.from(range.getClientRects()).filter(
          (r) => r.width > 1 && r.height > 1
        );
        const tops = [];
        for (const r of rects) {
          if (!tops.some((t) => Math.abs(t - r.top) < 4)) {
            tops.push(r.top);
          }
        }
        return tops.length || 1;
      } catch {
        return null;
      }
    }

    function pickStyles(el) {
      const cs = getComputedStyle(el);
      return {
        display: cs.display,
        position: cs.position,
        top: cs.top,
        zIndex: cs.zIndex,
        boxSizing: cs.boxSizing,
        padding: `${cs.paddingTop} ${cs.paddingRight} ${cs.paddingBottom} ${cs.paddingLeft}`,
        paddingTop: cs.paddingTop,
        paddingRight: cs.paddingRight,
        paddingBottom: cs.paddingBottom,
        paddingLeft: cs.paddingLeft,
        margin: `${cs.marginTop} ${cs.marginRight} ${cs.marginBottom} ${cs.marginLeft}`,
        gap: cs.gap,
        rowGap: cs.rowGap,
        columnGap: cs.columnGap,
        maxWidth: cs.maxWidth,
        minHeight: cs.minHeight,
        flexDirection: cs.flexDirection,
        alignItems: cs.alignItems,
        justifyContent: cs.justifyContent,
        gridTemplateColumns: cs.gridTemplateColumns,
        gridTemplateRows: cs.gridTemplateRows,
        borderRadius: cs.borderRadius,
        borderWidth: cs.borderWidth,
        borderStyle: cs.borderStyle,
        boxShadow: cs.boxShadow,
        overflow: cs.overflow,
        overflowX: cs.overflowX,
        backgroundColorRole: inferBgRole(cs.backgroundColor, cs.backgroundImage),
        textColorRole: inferTextRole(cs.color),
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        lineHeight: cs.lineHeight,
        letterSpacing: cs.letterSpacing,
        textAlign: cs.textAlign,
        transitionProperty: cs.transitionProperty,
        transitionDuration: cs.transitionDuration,
        transitionTimingFunction: cs.transitionTimingFunction,
        animationName: cs.animationName,
        animationDuration: cs.animationDuration,
        animationTimingFunction: cs.animationTimingFunction,
        animationIterationCount: cs.animationIterationCount,
      };
    }

    function parseRgb(str) {
      const m = str && str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (!m) return null;
      return {
        r: Number(m[1]),
        g: Number(m[2]),
        b: Number(m[3]),
        a: m[4] === undefined ? 1 : Number(m[4]),
      };
    }

    function luminance(rgb) {
      return (0.2126 * rgb.r + 0.7152 * rgb.g + 0.0722 * rgb.b) / 255;
    }

    function inferBgRole(bgColor, bgImage) {
      if (bgImage && bgImage !== 'none' && bgImage.includes('gradient')) {
        return 'gradient/accent';
      }
      const rgb = parseRgb(bgColor);
      if (!rgb || rgb.a < 0.05) return 'transparent';
      const lum = luminance(rgb);
      if (lum > 0.96) return 'surface-white';
      if (lum > 0.85) return 'surface-tinted';
      if (lum < 0.25) return 'surface-dark';
      return 'surface-accent';
    }

    function inferTextRole(color) {
      const rgb = parseRgb(color);
      if (!rgb) return 'unknown';
      const lum = luminance(rgb);
      if (lum > 0.85) return 'text-on-dark';
      if (lum < 0.22) return 'text-primary';
      if (lum < 0.55) return 'text-secondary';
      return 'text-accent-or-muted';
    }

    function selectorHint(el) {
      const id = el.id ? `#${el.id}` : '';
      const cls =
        typeof el.className === 'string' && el.className.trim()
          ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.')
          : '';
      return `${el.tagName.toLowerCase()}${id}${cls}`;
    }

    function boxRel(el, parentTop) {
      const r = el.getBoundingClientRect();
      return {
        x: round(r.left),
        relY: round(r.top - parentTop),
        width: round(r.width),
        height: round(r.height),
      };
    }

    // Collect top-level sections inside main or body
    const candidates = Array.from(
      document.querySelectorAll(
        '.hr1-banner, nav.hr1-nav, .hr1-nav-dock, main > *, .hr1-page > *, footer.hr1-footer, footer'
      )
    );
    const seen = new Set();
    const topSections = [];
    for (const el of candidates) {
      if (seen.has(el)) continue;
      if (el.closest('#onetrust-consent-sdk, #onetrust-banner-sdk')) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 100 || r.height < 2) continue;
      // Avoid duplicating both wrapper and inner identical section
      const alreadyInside = topSections.some(
        (s) => s._el.contains(el) && !el.matches('nav.hr1-nav, footer.hr1-footer')
      );
      if (alreadyInside) continue;
      seen.add(el);
      topSections.push({ _el: el, rect: r });
    }

    topSections.sort((a, b) => a.rect.top - b.rect.top);

    const sections = topSections.map((entry, idx) => {
      const el = entry._el;
      const sectionRect = el.getBoundingClientRect();
      const sTop = sectionRect.top;

      // Key children inside section
      const childSelectors =
        'h1, h2, h3, h4, p, a, button, img, video, svg, input, [role="slider"], [role="tablist"], [aria-expanded], [aria-pressed], [class*="__inner"], [class*="__copy"], [class*="__row"], [class*="__grid"], [class*="__card"], [class*="__cols"], [class*="__bottom"], [class*="__top"], [class*="__stage"], [class*="__head"], [class*="__pin"], [class*="__text"], [class*="__img"], [class*="__body"], [class*="__rail"], [class*="__btns"], [class*="__media"], [class*="__frame"], [class*="__panel"]';
      const children = [];
      const seenChild = new Set();
      for (const ch of el.querySelectorAll(childSelectors)) {
        if (seenChild.has(ch)) continue;
        const cr = ch.getBoundingClientRect();
        if (cr.width < 4 || cr.height < 4) continue;
        // Cap per section to keep JSON readable & focused
        if (children.length >= 45) break;
        const isHeading = /^H[1-6]$/.test(ch.tagName);
        const isInteractive = ch.matches('a, button, input, [role="slider"], [aria-expanded], [aria-pressed]');
        const isMedia = ch.matches('img, video');
        const isStructural = ch.matches('[class*="__inner"], [class*="__copy"], [class*="__row"], [class*="__grid"], [class*="__card"], [class*="__cols"], [class*="__bottom"], [class*="__top"], [class*="__stage"], [class*="__head"], [class*="__pin"], [class*="__text"], [class*="__img"], [class*="__body"], [class*="__rail"], [class*="__btns"]');
        if (!isHeading && !isInteractive && !isMedia && !isStructural && ch.tagName !== 'P') continue;
        // Skip deeply nested duplicates inside nav icons/svg
        if (ch.tagName === 'SVG' && ch.closest('a, button')) continue;
        seenChild.add(ch);
        const item = {
          selector: selectorHint(ch),
          tag: ch.tagName.toLowerCase(),
          box: boxRel(ch, sTop),
          styles: pickStyles(ch),
        };
        if (isHeading || ch.tagName === 'P') {
          item.lineCount = getLineCount(ch);
          item.textLength = (ch.textContent || '').trim().length;
        }
        if (isInteractive) {
          item.role = ch.getAttribute('role') || ch.tagName.toLowerCase();
          item.ariaExpanded = ch.getAttribute('aria-expanded');
          item.ariaPressed = ch.getAttribute('aria-pressed');
          item.ariaValueNow = ch.getAttribute('aria-valuenow');
        }
        if (isMedia) {
          item.aspectRatio = cr.height > 0 ? round(cr.width / cr.height) : null;
        }
        children.push(item);
      }

      return {
        index: idx,
        selector: selectorHint(el),
        tag: el.tagName.toLowerCase(),
        box: {
          x: round(sectionRect.left),
          y: round(sectionRect.top + window.scrollY),
          width: round(sectionRect.width),
          height: round(sectionRect.height),
        },
        styles: pickStyles(el),
        children,
      };
    });

    // Unique stylesheet breakpoints
    const breakpoints = new Set();
    const keyframes = new Set();
    let corsBlockedSheets = 0;
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        for (const rule of Array.from(sheet.cssRules || [])) {
          if (rule.type === CSSRule.MEDIA_RULE && rule.conditionText) {
            if (rule.conditionText.includes('width') || rule.conditionText.includes('reduced-motion')) {
              breakpoints.add(rule.conditionText);
            }
          }
          if (rule.type === CSSRule.KEYFRAMES_RULE && rule.name) {
            keyframes.add(rule.name);
          }
        }
      } catch {
        corsBlockedSheets++;
      }
    }

    // Loaded font metadata (names/weights only, no font data)
    const loadedFonts = [];
    for (const f of document.fonts || []) {
      if (f.status === 'loaded') {
        loadedFonts.push({
          family: f.family.replace(/['"]/g, ''),
          weight: f.weight,
          style: f.style,
        });
      }
    }

    // Tech clues
    const techClues = {
      hasNextData: Boolean(document.querySelector('#__NEXT_DATA__')),
      hasAstroCid: Boolean(document.querySelector('[class*="astro"], [data-astro-cid-5mghp2bt], style[data-astro-cid]')),
      astroScripts: Array.from(document.querySelectorAll('script[src]'))
        .map((s) => s.getAttribute('src'))
        .filter((src) => src && !isAnalytics(src))
        .map((src) => {
          try {
            const u = new URL(src, location.origin);
            return u.pathname;
          } catch {
            return src;
          }
        })
        .slice(0, 30),
      stylesheets: Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
        .map((l) => l.getAttribute('href'))
        .filter(Boolean)
        .map((href) => {
          try {
            const u = new URL(href, location.origin);
            return u.pathname;
          } catch {
            return href;
          }
        }),
      inlineSvgCount: document.querySelectorAll('svg').length,
      imgCount: document.querySelectorAll('img').length,
      videoCount: document.querySelectorAll('video').length,
    };

    return {
      viewport,
      actualInnerWidth: window.innerWidth,
      actualInnerHeight: window.innerHeight,
      scrollWidth: docEl.scrollWidth,
      scrollHeight: docEl.scrollHeight,
      hasHorizontalOverflow: docEl.scrollWidth > window.innerWidth + 1,
      techClues,
      loadedFonts: Array.from(
        new Map(loadedFonts.map((f) => [`${f.family}:${f.weight}:${f.style}`, f])).values()
      ),
      breakpoints: Array.from(breakpoints).sort(),
      keyframes: Array.from(keyframes).sort(),
      corsBlockedSheets,
      sections,
    };
  }, vp);
}

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });

  const apiCalls = [];
  const results = {
    targetUrl: TARGET_URL,
    capturedAt: new Date().toISOString(),
    viewports: {},
    interactions: {},
    apiCalls,
  };

  try {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 1,
      });
      const page = await context.newPage();

      if (vp.name === 'desktop-1440') {
        page.on('response', async (resp) => {
          try {
            const req = resp.request();
            const rt = req.resourceType();
            const url = new URL(resp.url());
            if (isAnalytics(resp.url())) return;
            if (rt === 'xhr' || rt === 'fetch') {
              let shape = null;
              const ct = resp.headers()['content-type'] || '';
              if (ct.includes('application/json')) {
                try {
                  const json = await resp.json();
                  shape = summarizeShape(json);
                } catch {
                  shape = 'unparseable-json';
                }
              }
              apiCalls.push({
                method: req.method(),
                path: url.pathname,
                paramKeys: Array.from(url.searchParams.keys()),
                status: resp.status(),
                contentType: ct.split(';')[0],
                responseShape: shape,
              });
            }
          } catch {
            // ignore
          }
        });
      }

      await page.goto(TARGET_URL, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
      await page.waitForTimeout(1500);

      // Hide cookie overlay strictly for clean reference screenshot/box measurement (no accept clicked)
      await page.addStyleTag({
        content: '#onetrust-banner-sdk, #onetrust-consent-sdk { display: none !important; }',
      });

      // Scroll through page once to trigger lazy reveals before returning to top
      const totalH = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y <= totalH; y += Math.floor(vp.height * 0.8)) {
        await page.evaluate((pos) => window.scrollTo(0, pos), y);
        await page.waitForTimeout(120);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(400);

      // Full-page screenshot for local reference in docs/recon/
      await page.screenshot({
        path: path.join(OUT_DIR, `live-${vp.name}.png`),
        fullPage: true,
        timeout: 45000,
      });

      // Extract exact computed styles & relative box measurements
      const data = await extractDomData(page, vp);
      results.viewports[vp.name] = data;

      // Capture interaction states on desktop
      if (vp.name === 'desktop-1440') {
        // Check sticky navbar on scroll
        await page.evaluate(() => window.scrollTo(0, 240));
        await page.waitForTimeout(250);
        const navScroll = await page.evaluate(() => {
          const dock = document.querySelector('.hr1-nav-dock');
          const nav = document.querySelector('nav.hr1-nav');
          const el = dock || nav;
          if (!el) return null;
          const cs = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          return {
            className: el.className,
            position: cs.position,
            top: r.top,
            height: r.height,
            backdropFilter: cs.backdropFilter,
            boxShadow: cs.boxShadow,
            borderBottomWidth: cs.borderBottomWidth,
            transitionDuration: cs.transitionDuration,
            transitionTimingFunction: cs.transitionTimingFunction,
          };
        });
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(200);

        // Click first nav dropdown ("Products") to measure panel
        const dropdownInfo = await page.evaluate(() => {
          const trigger = Array.from(document.querySelectorAll('nav button, nav a')).find(
            (el) => el.getAttribute('aria-expanded') !== null
          );
          if (!trigger) return null;
          trigger.click();
          const panel = document.querySelector('.hr1-dd.is-open .hr1-dd__panel, .hr1-dd__panel');
          if (!panel) return { clicked: true, foundPanel: false };
          const r = panel.getBoundingClientRect();
          const cs = getComputedStyle(panel);
          const out = {
            clicked: true,
            foundPanel: true,
            width: Math.round(r.width * 100) / 100,
            height: Math.round(r.height * 100) / 100,
            padding: `${cs.paddingTop} ${cs.paddingRight} ${cs.paddingBottom} ${cs.paddingLeft}`,
            borderRadius: cs.borderRadius,
            boxShadow: cs.boxShadow,
            gap: cs.gap,
            gridTemplateColumns: cs.gridTemplateColumns,
            transitionDuration: cs.transitionDuration,
            transitionTimingFunction: cs.transitionTimingFunction,
          };
          trigger.click();
          return out;
        });

        results.interactions = {
          navScrolled: navScroll,
          dropdownPanel: dropdownInfo,
        };
      }

      await context.close();
    }
  } finally {
    await browser.close();
  }

  await fs.writeFile(
    path.join(OUT_DIR, 'live_measurements.json'),
    JSON.stringify(results, null, 2),
    'utf8'
  );
  console.log('Recon complete. Saved live_measurements.json and full-page screenshots to docs/recon/.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
