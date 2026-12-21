import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import net from 'node:net';
import { spawn, spawnSync } from 'node:child_process';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const REF_BOXES_PATH = path.join(ROOT_DIR, 'docs', 'recon', 'reference_boxes.json');
const REPORT_PATH = path.join(ROOT_DIR, 'docs', 'BOX_COMPARISON_REPORT.md');

const STATIONERY_FORBIDDEN = [
  '+91 00000 00000',
  'name@educentro.com',
  'hello@educentro.com',
  'www.educentro.com',
  'Company address line, City, State, PIN',
  'Your Name',
  'Designation',
];

const TARGET_FORBIDDEN_REGEX = /hackerrank|satoshi|kalice|onetrust|cdn-cgi/i;

const MONT_ALLOWLIST = new Map([
  [
    'desktop:banner-badge.width',
    'ALLOWLISTED (Montserrat metric): 10px uppercase "NEW" + 7px horizontal padding renders 41.19px vs 36.39px Satoshi badge',
  ],
  [
    'desktop_1440:banner-badge.width',
    'ALLOWLISTED (Montserrat metric): 10px uppercase "NEW" + 7px horizontal padding renders 41.19px vs 36.39px Satoshi badge',
  ],
]);

function parseArgs() {
  const args = process.argv.slice(2);
  let url = process.env.BASE_URL || null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--url' && args[i + 1]) {
      url = args[i + 1];
      i++;
    }
  }
  return { url };
}

function isPortFree(port, host = '127.0.0.1') {
  return new Promise((resolve) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', () => resolve(false));
    srv.listen(port, host, () => {
      srv.close(() => resolve(true));
    });
  });
}

function getEphemeralPort(host = '127.0.0.1') {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, host, () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : 3001;
      srv.close(() => resolve(port));
    });
  });
}

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url, { redirect: 'manual' });
      if (res.status >= 200 && res.status < 500) {
        return;
      }
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for server at ${url}`);
}

async function startLocalServer() {
  const port = (await isPortFree(3000)) ? 3000 : await getEphemeralPort();
  const nextBin = path.join(ROOT_DIR, 'node_modules', 'next', 'dist', 'bin', 'next');
  const child = spawn(
    process.execPath,
    [nextBin, 'start', '-p', String(port), '-H', '127.0.0.1'],
    {
      cwd: ROOT_DIR,
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env, NODE_ENV: 'production' },
    }
  );

  let logs = '';
  child.stdout?.on('data', (chunk) => {
    logs += chunk.toString();
  });
  child.stderr?.on('data', (chunk) => {
    logs += chunk.toString();
  });

  const baseUrl = `http://127.0.0.1:${port}`;
  try {
    await waitForServer(baseUrl, 30000);
  } catch (err) {
    stopServer(child);
    throw new Error(`${err.message}\nServer logs:\n${logs}`);
  }

  return { child, baseUrl, port };
}

function stopServer(child) {
  if (!child) return;
  try {
    child.stdout?.destroy();
    child.stderr?.destroy();
    child.unref();
    if (!child.killed) {
      if (process.platform === 'win32' && child.pid) {
        spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], {
          stdio: 'ignore',
          timeout: 5000,
        });
      } else {
        child.kill('SIGKILL');
      }
    }
  } catch {
    // best-effort cleanup
  }
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

function pushCheck(results, category, name, passed, details) {
  results.push({ category, name, passed: Boolean(passed), details });
}

async function collectDomTelemetry(page) {
  return await page.evaluate(() => {
    const innerWidth = window.innerWidth;
    const scrollWidth = document.documentElement.scrollWidth;
    const scrollHeight = document.documentElement.scrollHeight;
    const viewportCenterX = innerWidth / 2;

    const getParentSection = (el) => {
      let cur = el.parentElement;
      while (cur) {
        if (cur.hasAttribute('data-section')) return cur;
        cur = cur.parentElement;
      }
      return null;
    };

    const rectInfo = (el, relBaseEl) => {
      const r = el.getBoundingClientRect();
      const cs = window.getComputedStyle(el);
      const baseRect = relBaseEl ? relBaseEl.getBoundingClientRect() : null;
      const visible =
        r.width > 0 &&
        r.height > 0 &&
        cs.display !== 'none' &&
        cs.visibility !== 'hidden';
      return {
        visible,
        x: Math.round(r.left * 100) / 100,
        y: Math.round((r.top + window.scrollY) * 100) / 100,
        relY: baseRect
          ? Math.round((r.top - baseRect.top) * 100) / 100
          : 0,
        width: Math.round(r.width * 100) / 100,
        height: Math.round(r.height * 100) / 100,
        centerX: Math.round((r.left + r.width / 2) * 100) / 100,
        centerOffset:
          Math.round((r.left + r.width / 2 - viewportCenterX) * 100) / 100,
        padding: `${cs.paddingTop} ${cs.paddingRight} ${cs.paddingBottom} ${cs.paddingLeft}`,
        padTop: Math.round((parseFloat(cs.paddingTop) || 0) * 100) / 100,
        padRight: Math.round((parseFloat(cs.paddingRight) || 0) * 100) / 100,
        padBottom: Math.round((parseFloat(cs.paddingBottom) || 0) * 100) / 100,
        padLeft: Math.round((parseFloat(cs.paddingLeft) || 0) * 100) / 100,
        gap: `${cs.rowGap} / ${cs.columnGap}`,
        rowGapNum: Math.round((parseFloat(cs.rowGap) || 0) * 100) / 100,
        colGapNum: Math.round((parseFloat(cs.columnGap) || 0) * 100) / 100,
      };
    };

    const sections = {};
    for (const el of document.querySelectorAll('[data-section]')) {
      const id = el.getAttribute('data-section');
      const parentSec = getParentSection(el);
      sections[id] = rectInfo(el, parentSec || el);
    }

    const boxes = {};
    for (const el of document.querySelectorAll('[data-box]')) {
      const id = el.getAttribute('data-box');
      const parentSec = getParentSection(el);
      boxes[id] = rectInfo(el, parentSec || el);
    }

    const nextGenCard0 = document.querySelector('[data-box="nextgen-card-0"]');
    const nextGenCardsRow = nextGenCard0?.parentElement;
    const nextGenCardsRowCs = nextGenCardsRow ? window.getComputedStyle(nextGenCardsRow) : null;
    const extraMetrics = {
      nextGenCardGap: nextGenCardsRowCs ? Math.round((parseFloat(nextGenCardsRowCs.columnGap) || 0) * 100) / 100 : null,
    };

    const countLines = (el) => {
      const range = document.createRange();
      const lineTops = [];
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (!node.textContent || !node.textContent.trim()) continue;
        range.selectNodeContents(node);
        for (const rect of range.getClientRects()) {
          if (rect.width <= 0 || rect.height <= 0) continue;
          const top = Math.round(rect.top / 2) * 2;
          if (!lineTops.some((t) => Math.abs(t - top) <= 3)) {
            lineTops.push(top);
          }
        }
      }
      return lineTops.length;
    };

    const headings = {};
    for (const el of document.querySelectorAll('h1, h2, h3, [data-box="banner-cta"], [data-box="trust-label"]')) {
      const cs = window.getComputedStyle(el);
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0 || cs.display === 'none') continue;
      const sec = el.closest('[data-section]')?.getAttribute('data-section') || 'global';
      const tag = el.tagName.toLowerCase();
      const key = el.getAttribute('data-box') || `${sec}:${tag}:${el.id || ''}`;
      if (!headings[key]) {
        headings[key] = {
          tag,
          section: sec,
          text: el.textContent?.trim().slice(0, 60) || '',
          lines: countLines(el),
          width: Math.round(r.width * 100) / 100,
          height: Math.round(r.height * 100) / 100,
          fontSize: cs.fontSize,
          fontWeight: cs.fontWeight,
          lineHeight: cs.lineHeight,
        };
      }
    }

    const fontsLoaded = Array.from(document.fonts)
      .filter((f) => f.family.toLowerCase().includes('montserrat'))
      .map((f) => ({ family: f.family, weight: f.weight, status: f.status }));

    const bodyStyle = window.getComputedStyle(document.body);
    const bodyMetrics = {
      fontFamily: bodyStyle.fontFamily,
      fontWeight: bodyStyle.fontWeight,
      fontSize: parseFloat(bodyStyle.fontSize),
      lineHeightPx: parseFloat(bodyStyle.lineHeight),
      lineHeightRatio: Math.round((parseFloat(bodyStyle.lineHeight) / parseFloat(bodyStyle.fontSize)) * 1000) / 1000,
    };

    const logos = [];
    for (const img of document.querySelectorAll('img[src*="/brand/logos/"]')) {
      const r = img.getBoundingClientRect();
      const cs = window.getComputedStyle(img);
      const wrapper = img.parentElement;
      const ws = wrapper ? window.getComputedStyle(wrapper) : null;
      const visible = r.width > 0 && r.height > 0 && cs.display !== 'none';
      const naturalWidth = img.naturalWidth || parseFloat(img.getAttribute('width') || '0');
      const naturalHeight = img.naturalHeight || parseFloat(img.getAttribute('height') || '0');
      const naturalRatio = naturalHeight > 0 ? naturalWidth / naturalHeight : 0;
      const renderedRatio = r.height > 0 ? r.width / r.height : 0;
      const distortionPct =
        naturalRatio > 0 && renderedRatio > 0
          ? Math.abs(renderedRatio - naturalRatio) / naturalRatio * 100
          : 0;
      const isSymbol = img.getAttribute('src')?.includes('symbol');
      const svgInternalPad = isSymbol ? (41 / 369) * r.height : (41 / 369) * r.height;
      const wrapperPad = ws ? Math.min(parseFloat(ws.paddingTop), parseFloat(ws.paddingRight), parseFloat(ws.paddingBottom), parseFloat(ws.paddingLeft)) : 0;
      const capEHeight = (67 / 369) * r.height;
      logos.push({
        src: img.getAttribute('src'),
        section: img.closest('[data-section]')?.getAttribute('data-section') || 'unknown',
        visible,
        width: Math.round(r.width * 100) / 100,
        height: Math.round(r.height * 100) / 100,
        naturalWidth,
        naturalHeight,
        distortionPct: Math.round(distortionPct * 1000) / 1000,
        filter: cs.filter,
        boxShadow: cs.boxShadow,
        wrapperPaddingPx: wrapperPad,
        totalClearSpacePx: Math.round((wrapperPad + svgInternalPad) * 100) / 100,
        capEHeightPx: Math.round(capEHeight * 100) / 100,
        isSymbol: Boolean(isSymbol),
      });
    }

    const robotsMeta = document.querySelector('meta[name="robots"]')?.getAttribute('content') || '';
    const allAnchors = Array.from(document.querySelectorAll('a')).map((a) => ({
      href: a.getAttribute('href') || '',
      text: (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 40),
    }));

    const fullText = document.documentElement.outerHTML;

    return {
      innerWidth,
      scrollWidth,
      scrollHeight,
      sections,
      boxes,
      headings,
      fontsLoaded,
      bodyMetrics,
      logos,
      robotsMeta,
      allAnchors,
      extraMetrics,
      htmlSnippetLength: fullText.length,
    };
  });
}

async function runWcagAudit(page, contextLabel) {
  return await page.evaluate((ctxLabel) => {
    const parseColor = (str) => {
      const m = str.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i);
      if (!m) return null;
      return {
        r: Number(m[1]),
        g: Number(m[2]),
        b: Number(m[3]),
        a: m[4] === undefined ? 1 : Number(m[4]),
      };
    };

    const extractGradientColors = (bgImg) => {
      if (!bgImg || bgImg === 'none' || !bgImg.includes('gradient')) return [];
      const matches = bgImg.match(/rgba?\([^)]+\)/gi) || [];
      return matches.map(parseColor).filter(Boolean);
    };

    const blend = (fg, bg) => {
      const a = fg.a;
      return {
        r: fg.r * a + bg.r * (1 - a),
        g: fg.g * a + bg.g * (1 - a),
        b: fg.b * a + bg.b * (1 - a),
        a: 1,
      };
    };

    const srgbChannel = (v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };

    const luminance = (c) =>
      0.2126 * srgbChannel(c.r) + 0.7152 * srgbChannel(c.g) + 0.0722 * srgbChannel(c.b);

    const contrastRatio = (c1, c2) => {
      const l1 = luminance(c1);
      const l2 = luminance(c2);
      const hi = Math.max(l1, l2);
      const lo = Math.min(l1, l2);
      return (hi + 0.05) / (lo + 0.05);
    };

    const nearColor = (c, target, tol = 8) =>
      Math.abs(c.r - target.r) <= tol &&
      Math.abs(c.g - target.g) <= tol &&
      Math.abs(c.b - target.b) <= tol;

    const SKY = { r: 75, g: 179, b: 225 };
    const WHITE = { r: 255, g: 255, b: 255 };
    const MIST = { r: 238, g: 245, b: 251 };

    const getEffectiveBackgrounds = (el) => {
      const layers = [];
      let cur = el;
      while (cur && cur.nodeType === 1) {
        const cs = window.getComputedStyle(cur);
        const bgCol = parseColor(cs.backgroundColor);
        const gradCols = extractGradientColors(cs.backgroundImage);
        if (gradCols.length > 0) {
          layers.push({ type: 'gradient', colors: gradCols });
        } else if (bgCol && bgCol.a > 0.01) {
          layers.push({ type: 'solid', color: bgCol });
          if (bgCol.a >= 0.999) break;
        }
        cur = cur.parentElement;
      }

      // Composite top-down onto white base
      let candidates = [{ r: 255, g: 255, b: 255, a: 1 }];
      for (let i = layers.length - 1; i >= 0; i--) {
        const layer = layers[i];
        if (layer.type === 'solid') {
          candidates = candidates.map((base) => blend(layer.color, base));
        } else {
          const next = [];
          for (const base of candidates) {
            for (const gc of layer.colors) {
              next.push(blend(gc, base));
            }
          }
          // deduplicate nearby colors
          candidates = next.slice(0, 6);
        }
      }
      return candidates;
    };

    const isVisiblyRendered = (el) => {
      let cur = el;
      while (cur && cur.nodeType === 1) {
        const cs = window.getComputedStyle(cur);
        if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) {
          return false;
        }
        cur = cur.parentElement;
      }
      const r = el.getBoundingClientRect();
      if (r.width <= 1 && r.height <= 1) return false;
      return r.width > 0 && r.height > 0;
    };

    const checked = [];
    const failures = [];
    const forbidden = [];

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    const seenEl = new Set();
    while ((node = walker.nextNode())) {
      if (!node.textContent || !node.textContent.trim()) continue;
      const el = node.parentElement;
      if (!el || seenEl.has(el)) continue;
      if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'TITLE'].includes(el.tagName)) continue;
      if (el.closest('svg')) continue;
      if (!isVisiblyRendered(el)) continue;

      seenEl.add(el);
      const cs = window.getComputedStyle(el);
      const fgRaw = parseColor(cs.color);
      if (!fgRaw) continue;

      const bgs = getEffectiveBackgrounds(el);
      let minRatio = Infinity;
      let worstBg = bgs[0];
      for (const bg of bgs) {
        const fg = fgRaw.a < 1 ? blend(fgRaw, bg) : fgRaw;
        const ratio = contrastRatio(fg, bg);
        if (ratio < minRatio) {
          minRatio = ratio;
          worstBg = bg;
        }
        if (nearColor(fg, SKY) && (nearColor(bg, WHITE) || nearColor(bg, MIST))) {
          forbidden.push({
            context: ctxLabel,
            rule: 'No Sky (#4bb3e1) text on White/Mist',
            text: el.textContent.trim().slice(0, 50),
            fg: cs.color,
            bg: `rgb(${Math.round(bg.r)}, ${Math.round(bg.g)}, ${Math.round(bg.b)})`,
          });
        }
        if (nearColor(fg, WHITE) && nearColor(bg, SKY)) {
          forbidden.push({
            context: ctxLabel,
            rule: 'No White (#ffffff) text on Sky (#4bb3e1)',
            text: el.textContent.trim().slice(0, 50),
            fg: cs.color,
            bg: `rgb(${Math.round(bg.r)}, ${Math.round(bg.g)}, ${Math.round(bg.b)})`,
          });
        }
      }

      const fontSize = parseFloat(cs.fontSize);
      const fontWeight = parseInt(cs.fontWeight, 10) || 400;
      const isLarge = fontSize >= 24 || (fontSize >= 18.6667 && fontWeight >= 700);
      const required = isLarge ? 3.0 : 4.5;

      const entry = {
        context: ctxLabel,
        text: el.textContent.trim().slice(0, 45),
        fg: cs.color,
        bg: `rgb(${Math.round(worstBg.r)}, ${Math.round(worstBg.g)}, ${Math.round(worstBg.b)})`,
        fontSize,
        fontWeight,
        isLarge,
        required,
        ratio: Math.round(minRatio * 100) / 100,
      };
      checked.push(entry);
      if (minRatio < required) {
        failures.push(entry);
      }
    }

    return {
      totalChecked: checked.length,
      minRatio: checked.reduce((m, c) => Math.min(m, c.ratio), Infinity),
      failures,
      forbidden,
    };
  }, contextLabel);
}

function compareBoxes(viewportName, actual, expected) {
  const rows = [];
  const add = (item, metric, act, exp, note = '') => {
    if (act === undefined || act === null || exp === undefined || exp === null) return;
    const delta = round2(act - exp);
    const absDelta = Math.abs(delta);
    const pass = absDelta <= 4;
    const allowKey = `${viewportName}:${item}.${metric}`;
    const allowReason = !pass ? MONT_ALLOWLIST.get(allowKey) || null : null;
    rows.push({
      viewport: viewportName,
      item,
      metric,
      actual: round2(act),
      expected: round2(exp),
      delta,
      pass,
      allowlisted: Boolean(allowReason),
      note: allowReason || note,
    });
  };

  const s = actual.sections;
  const b = actual.boxes;
  const sec = expected.sections;
  const extra = actual.extraMetrics || {};

  if (viewportName === 'desktop' || viewportName === 'desktop_1440') {
    const sbDelta = round2(actual.innerWidth - expected.effectiveWidth);
    const shiftPadXNormalized =
      b['shift-frame'] !== undefined ? round2(b['shift-frame'].x - sbDelta / 2) : undefined;

    add('page', 'scrollHeight', actual.scrollHeight, expected.scrollHeight, 'Omits 88.54px OneTrust cookie banner per R3');
    add('banner', 'height', s.banner?.height, sec.banner.height);
    add('banner-badge', 'relY', b['banner-badge']?.relY, sec.banner.badge.relY);
    add('banner-badge', 'width', b['banner-badge']?.width, sec.banner.badge.width);
    add('banner-badge', 'height', b['banner-badge']?.height, sec.banner.badge.height);
    add('banner-cta', 'relY', b['banner-cta']?.relY, sec.banner.cta.relY);
    add('banner-cta', 'height', b['banner-cta']?.height, sec.banner.cta.height);

    add('hero', 'height', s.hero?.height, sec.hero.height);
    add('nav', 'relY (vs hero)', s.nav?.y - s.hero?.y, sec.hero.nav.relY);
    add('nav', 'height', s.nav?.height, sec.hero.nav.height);
    add('hero-copy', 'relY', b['hero-copy']?.relY, sec.hero.copy.relY);
    add('hero-copy', 'width', b['hero-copy']?.width, sec.hero.copy.width);
    add('hero-copy', 'height', b['hero-copy']?.height, sec.hero.copy.height);
    add('hero-cta-primary', 'width', b['hero-cta-primary']?.width, sec.hero.ctaPrimary.width);
    add('hero-cta-primary', 'height', b['hero-cta-primary']?.height, sec.hero.ctaPrimary.height);
    add('hero-cta-secondary', 'width', b['hero-cta-secondary']?.width, sec.hero.ctaSecondary.width);
    add('hero-cta-secondary', 'height', b['hero-cta-secondary']?.height, sec.hero.ctaSecondary.height);
    add('hero-ctas', 'gap', b['hero-ctas']?.colGapNum, sec.hero.ctaGap);
    add('trust', 'relY (vs hero)', s.trust?.relY, sec.hero.trust.relY);
    add('trust', 'height', s.trust?.height, sec.hero.trust.height);

    add('shift', 'height', s.shift?.height, sec.shift.height);
    add('shift-frame', 'padX (center-normalized)', shiftPadXNormalized, sec.shift.padX);
    add('shift-h2', 'relY', b['shift-h2']?.relY, sec.shift.relContentY);
    add('shift-h2', 'width', b['shift-h2']?.width, sec.shift.h2.width);
    add('shift-h2', 'height', b['shift-h2']?.height, sec.shift.h2.height);
    add('shift-body', 'width', b['shift-body']?.width, sec.shift.body.width);
    add('shift-body', 'height', b['shift-body']?.height, sec.shift.body.height);
    add('shift-body', 'pGap', b['shift-body']?.rowGapNum, sec.shift.body.pGap);

    add('next-gen', 'height', s['next-gen']?.height, sec.nextGen.height);
    add('next-gen-head', 'relY', b['next-gen-head']?.relY, sec.nextGen.relHeadY);
    add('nextgen-card-0', 'width', b['nextgen-card-0']?.width, sec.nextGen.cardWidth);
    add('nextgen-cards', 'gap', extra.nextGenCardGap, sec.nextGen.cardGap);
    add('next-gen-stage', 'relY', b['next-gen-stage']?.relY, sec.nextGen.stage.relY);
    add('next-gen-stage', 'width', b['next-gen-stage']?.width, sec.nextGen.stage.width);
    add('next-gen-stage', 'height', b['next-gen-stage']?.height, sec.nextGen.stage.height);

    add('build', 'height', s.build?.height, sec.build.height);
    add('build-pin', 'height', b['build-pin']?.height, sec.build.pinHeight);
    add('build-steps', 'width', b['build-steps']?.width, sec.build.leftColWidth);
    add('build-step-0 (expanded)', 'height', b['build-step-0']?.height, sec.build.stepExpandedHeight);

    add('before-after', 'height', s['before-after']?.height, sec.beforeAfter.height);
    add('ba-stage', 'relY', b['ba-stage']?.relY, sec.beforeAfter.stage.relY);
    add('ba-stage', 'width', b['ba-stage']?.width, sec.beforeAfter.stage.width);
    add('ba-stage', 'height', b['ba-stage']?.height, sec.beforeAfter.stage.height);
    add('ba-handle', 'width', b['ba-handle']?.width, sec.beforeAfter.sliderHandle);
    add('ba-handle', 'height', b['ba-handle']?.height, sec.beforeAfter.sliderHandle);

    add('voices', 'height', s.voices?.height, sec.voices.height);
    add('voices-row', 'relY', b['voices-row']?.relY, sec.voices.row.relY);
    add('voices-row', 'width', b['voices-row']?.width, sec.voices.row.width);
    add('voices-row', 'height', b['voices-row']?.height, sec.voices.row.height);
    add('voices-row', 'gap', b['voices-row']?.colGapNum, sec.voices.row.gap);
    add('voices-card-0', 'width', b['voices-card-0']?.width, sec.voices.card.width);
    add('voices-card-0', 'height', b['voices-card-0']?.height, sec.voices.card.height);
    add('voices-card-0', 'paddingTop', b['voices-card-0']?.padTop, 31);
    add('voices-card-0', 'paddingLeft', b['voices-card-0']?.padLeft, 31);

    add('one-more-thing', 'height', s['one-more-thing']?.height, sec.oneMoreThing.height);
    add('omt-text', 'relY', b['omt-text']?.relY, sec.oneMoreThing.text.relY);
    add('omt-text', 'width', b['omt-text']?.width, sec.oneMoreThing.text.width);
    add('omt-visual', 'relY', b['omt-visual']?.relY, sec.oneMoreThing.image.relY);
    add('omt-visual', 'width', b['omt-visual']?.width, sec.oneMoreThing.image.width);
    add('omt-visual', 'height', b['omt-visual']?.height, sec.oneMoreThing.image.height);
    add('omt-cta', 'width', b['omt-cta']?.width, sec.oneMoreThing.cta.width);
    add('omt-cta', 'height', b['omt-cta']?.height, sec.oneMoreThing.cta.height);

    add('audience', 'height', s.audience?.height, sec.audience.height);
    add('audience-row', 'relY', b['audience-row']?.relY, sec.audience.row.relY);
    add('audience-row', 'width', b['audience-row']?.width, sec.audience.row.width);
    add('audience-row', 'height', b['audience-row']?.height, sec.audience.row.height);
    add('audience-row', 'gap', b['audience-row']?.colGapNum, sec.audience.row.gap);
    add('audience-left', 'width', b['audience-left']?.width, sec.audience.leftCard.width);
    add('audience-left', 'height', b['audience-left']?.height, sec.audience.leftCard.height);
    add('audience-right', 'width', b['audience-right']?.width, sec.audience.rightCard.width);
    add('audience-right', 'height', b['audience-right']?.height, sec.audience.rightCard.height);

    add('bottom-cta', 'height', s['bottom-cta']?.height, sec.bottomCta.height);
    add('bottom-cta-inner', 'relY', b['bottom-cta-inner']?.relY, sec.bottomCta.inner.relY);
    add('bottom-cta-inner', 'width', b['bottom-cta-inner']?.width, sec.bottomCta.inner.width);
    add('bottom-cta-h2', 'width', b['bottom-cta-h2']?.width, sec.bottomCta.h2.width);
    add('bottom-cta-h2', 'height', b['bottom-cta-h2']?.height, sec.bottomCta.h2.height);
    add('bottom-cta-btns', 'width', b['bottom-cta-btns']?.width, sec.bottomCta.btns.width);
    add('bottom-cta-btns', 'height', b['bottom-cta-btns']?.height, sec.bottomCta.btns.height);
    add('bottom-cta-btns', 'gap', b['bottom-cta-btns']?.colGapNum, sec.bottomCta.btns.gap);

    add('footer', 'height', s.footer?.height, sec.footer.height);
    add('footer-top', 'relY', b['footer-top']?.relY, sec.footer.top.relY);
    add('footer-top', 'width', b['footer-top']?.width, sec.footer.top.width);
    add('footer-top', 'height', b['footer-top']?.height, sec.footer.top.height);
    add('footer-brand', 'width', b['footer-brand']?.width, sec.footer.brandWidth);
    add('footer-cols', 'width', b['footer-cols']?.width, sec.footer.colsWidth);
    add('footer-bottom', 'relY', b['footer-bottom']?.relY, sec.footer.bottom.relY);

    // Center-offset checks (account for 0px scrollbar vs 15.2px webview scrollbar)
    for (const centeredId of ['hero-copy', 'shift-frame', 'next-gen-stage', 'ba-stage', 'voices-row', 'audience-row', 'bottom-cta-inner', 'footer-top']) {
      if (b[centeredId]) {
        add(centeredId, 'centerOffset', b[centeredId].centerOffset, 0, `Viewport width delta vs ref=${sbDelta}px`);
      }
    }
  } else if (viewportName === 'tablet') {
    add('nav', 'height', s.nav?.height, sec.nav.height);
    add('hero', 'height', s.hero?.height, sec.hero.height);
    add('hero-ctas', 'gap', b['hero-ctas']?.colGapNum, 16);
    add('trust', 'height', s.trust?.height, sec.trust.height);
    add('shift', 'height', s.shift?.height, sec.shift.height);
    add('shift-h2', 'width', b['shift-h2']?.width, sec.shift.h2.width);
    add('shift-h2', 'height', b['shift-h2']?.height, sec.shift.h2.height);
    add('next-gen', 'height', s['next-gen']?.height, sec.nextGen.height);
    add('nextgen-card-0', 'width', b['nextgen-card-0']?.width, sec.nextGen.card.width);
    add('nextgen-card-0', 'height', b['nextgen-card-0']?.height, sec.nextGen.card.height);
    add('build', 'height', s.build?.height, sec.build.height);
    add('before-after', 'height', s['before-after']?.height, sec.beforeAfter.height);
    add('voices', 'height', s.voices?.height, sec.voices.height);
    add('voices-card-0', 'paddingTop', b['voices-card-0']?.padTop, 31);
    add('voices-card-0', 'paddingLeft', b['voices-card-0']?.padLeft, 31);
    add('one-more-thing', 'height', s['one-more-thing']?.height, sec.oneMoreThing.height);
    add('audience', 'height', s.audience?.height, sec.audience.height);
    add('bottom-cta', 'height', s['bottom-cta']?.height, sec.bottomCta.height);
    add('footer', 'height', s.footer?.height, sec.footer.height);
  } else if (viewportName === 'mobile') {
    add('nav', 'height', s.nav?.height, sec.nav.height);
    add('hero', 'height', s.hero?.height, sec.hero.height);
    add('hero-cta-primary', 'width', b['hero-cta-primary']?.width, sec.hero.ctaWidth);
    add('hero-ctas', 'gap', b['hero-ctas']?.rowGapNum, sec.hero.ctaGap);
    add('trust', 'height', s.trust?.height, sec.trust.height);
    add('shift', 'height', s.shift?.height, sec.shift.height);
    add('shift-h2', 'width', b['shift-h2']?.width, sec.shift.h2.width);
    add('shift-h2', 'height', b['shift-h2']?.height, sec.shift.h2.height);
    add('next-gen', 'height', s['next-gen']?.height, sec.nextGen.height);
    add('nextgen-card-0', 'width', b['nextgen-card-0']?.width, sec.nextGen.card.width);
    add('nextgen-card-0', 'height', b['nextgen-card-0']?.height, sec.nextGen.card.height);
    add('build', 'height', s.build?.height, sec.build.height);
    add('before-after', 'height', s['before-after']?.height, sec.beforeAfter.height);
    add('voices', 'height', s.voices?.height, sec.voices.height);
    add('voices-card-0', 'paddingTop', b['voices-card-0']?.padTop, 31);
    add('voices-card-0', 'paddingLeft', b['voices-card-0']?.padLeft, 31);
    add('one-more-thing', 'height', s['one-more-thing']?.height, sec.oneMoreThing.height);
    add('audience', 'height', s.audience?.height, sec.audience.height);
    add('bottom-cta', 'height', s['bottom-cta']?.height, sec.bottomCta.height);
    add('bottom-cta-h2', 'width', b['bottom-cta-h2']?.width, sec.bottomCta.h2.width);
    add('footer', 'height', s.footer?.height, sec.footer.height);
    add('footer-cols', 'colGap', b['footer-cols']?.colGapNum, sec.footer.colGap);
  }

  return rows;
}

function compareHeadings(viewportName, actualHeadings, expectedSec) {
  const rows = [];
  const checkLine = (label, actualKey, expectedLines) => {
    const h = actualHeadings[actualKey];
    if (!h) {
      rows.push({ viewport: viewportName, heading: label, actualLines: 'MISSING', expectedLines, pass: false });
      return;
    }
    rows.push({
      viewport: viewportName,
      heading: label,
      actualLines: h.lines,
      expectedLines,
      pass: h.lines === expectedLines,
      text: h.text,
      fontWeight: h.fontWeight,
    });
  };

  if (viewportName === 'desktop' || viewportName === 'desktop_1440') {
    checkLine('banner.cta', 'banner-cta', expectedSec.banner.cta.lines);
    checkLine('hero.h1', 'hero:h1:hero-heading', expectedSec.hero.h1.lines);
    checkLine('shift.h2', 'shift-h2', expectedSec.shift.h2.lines);
    checkLine('nextGen.h2', 'next-gen:h2:nextgen-kicker', expectedSec.nextGen.h2.lines);
    checkLine('build.h2', 'build:h2:build-heading', expectedSec.build.h2.lines);
    checkLine('beforeAfter.h2', 'before-after:h2:ba-heading', expectedSec.beforeAfter.h2.lines);
    checkLine('voices.h2', 'voices:h2:voices-heading', expectedSec.voices.h2.lines);
    checkLine('oneMoreThing.h2', 'one-more-thing:h2:omt-heading', expectedSec.oneMoreThing.h2.lines);
    checkLine('bottomCta.h2', 'bottom-cta-h2', expectedSec.bottomCta.h2.lines);
  } else if (viewportName === 'tablet') {
    checkLine('hero.h1', 'hero:h1:hero-heading', expectedSec.hero.h1.lines);
    checkLine('trust.label', 'trust-label', expectedSec.trust.labelLines);
    checkLine('shift.h2', 'shift-h2', expectedSec.shift.h2.lines);
    checkLine('nextGen.h2', 'next-gen:h2:nextgen-kicker', expectedSec.nextGen.h2.lines);
    checkLine('build.h2', 'build:h2:build-heading', expectedSec.build.h2.lines);
    checkLine('beforeAfter.h2', 'before-after:h2:ba-heading', expectedSec.beforeAfter.h2.lines);
    checkLine('voices.h2', 'voices:h2:voices-heading', expectedSec.voices.h2.lines);
    checkLine('oneMoreThing.h2', 'one-more-thing:h2:omt-heading', expectedSec.oneMoreThing.h2.lines);
    checkLine('bottomCta.h2', 'bottom-cta-h2', expectedSec.bottomCta.h2.lines);
  } else if (viewportName === 'mobile') {
    checkLine('hero.h1', 'hero:h1:hero-heading', expectedSec.hero.h1.lines);
    checkLine('trust.label', 'trust-label', expectedSec.trust.labelLines);
    checkLine('shift.h2', 'shift-h2', expectedSec.shift.h2.lines);
    checkLine('nextGen.h2', 'next-gen:h2:nextgen-kicker', expectedSec.nextGen.h2.lines);
    checkLine('build.h2', 'build:h2:build-heading', expectedSec.build.h2.lines);
    checkLine('beforeAfter.h2', 'before-after:h2:ba-heading', expectedSec.beforeAfter.h2.lines);
    checkLine('voices.h2', 'voices:h2:voices-heading', expectedSec.voices.h2.lines);
    checkLine('oneMoreThing.h2', 'one-more-thing:h2:omt-heading', expectedSec.oneMoreThing.h2.lines);
    checkLine('bottomCta.h2', 'bottom-cta-h2', expectedSec.bottomCta.h2.lines);
  }
  return rows;
}

async function main() {
  const { url: cliUrl } = parseArgs();
  const refBoxes = JSON.parse(await fs.readFile(REF_BOXES_PATH, 'utf8'));

  let serverInfo = null;
  let browser = null;

  try {
    let baseUrl = cliUrl;
    if (!baseUrl) {
      serverInfo = await startLocalServer();
      baseUrl = serverInfo.baseUrl;
    }
    const baseOrigin = new URL(baseUrl).origin;

    browser = await chromium.launch({ headless: true });

    const allChecks = [];
    const boxRows = [];
    const headingRows = [];
    const contrastSummaries = [];
    const telemetryByViewport = {};
    const consoleErrors = [];
    const pageErrors = [];
    const failedRequests = [];
    const externalRequests = [];

    const attachPageListeners = (page, label) => {
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          consoleErrors.push(`[${label}] ${msg.text()}`);
        }
      });
      page.on('pageerror', (err) => {
        pageErrors.push(`[${label}] ${err.message}`);
      });
      page.on('requestfailed', (req) => {
        failedRequests.push(`[${label}] ${req.method()} ${req.url()} (${req.failure()?.errorText})`);
      });
      page.on('request', (req) => {
        const reqUrl = req.url();
        if (reqUrl.startsWith('data:') || reqUrl.startsWith('blob:')) return;
        try {
          const origin = new URL(reqUrl).origin;
          if (origin !== baseOrigin && !origin.includes('127.0.0.1') && !origin.includes('localhost')) {
            externalRequests.push(`[${label}] ${req.method()} ${reqUrl}`);
          }
        } catch {
          externalRequests.push(`[${label}] ${req.method()} ${reqUrl}`);
        }
      });
    };

    // 1. Collect Box Telemetry, Overflow, Logos, Fonts, WCAG AA Contrast across 4 viewports
    const viewports = [
      { name: 'desktop', width: 1280, height: 800, ref: refBoxes.viewports.desktop },
      { name: 'desktop_1440', width: 1440, height: 900, ref: refBoxes.viewports.desktop },
      { name: 'tablet', width: 768, height: 1024, ref: refBoxes.viewports.tablet },
      { name: 'mobile', width: 390, height: 844, ref: refBoxes.viewports.mobile },
    ];

    for (const vp of viewports) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();
      attachPageListeners(page, vp.name);

      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(200);

      const tel = await collectDomTelemetry(page);
      telemetryByViewport[vp.name] = tel;

      // Overflow
      pushCheck(
        allChecks,
        'Overflow',
        `${vp.name} (${vp.width}x${vp.height}) zero horizontal overflow`,
        tel.scrollWidth <= tel.innerWidth,
        `scrollWidth=${tel.scrollWidth}, innerWidth=${tel.innerWidth}`
      );

      // Fonts & Typography
      const weightsLoaded = new Set(
        tel.fontsLoaded.filter((f) => f.status === 'loaded').map((f) => String(f.weight))
      );
      const hasAllWeights = ['300', '400', '500', '600'].every((w) => weightsLoaded.has(w));
      pushCheck(
        allChecks,
        'Typography',
        `${vp.name} @fontsource/montserrat 300/400/500/600 loaded & body 400/1.5`,
        hasAllWeights && tel.bodyMetrics.fontWeight === '400' && Math.abs(tel.bodyMetrics.lineHeightRatio - 1.5) <= 0.02,
        `weights=[${Array.from(weightsLoaded).sort().join(',')}], bodyWeight=${tel.bodyMetrics.fontWeight}, lineHeightRatio=${tel.bodyMetrics.lineHeightRatio}`
      );

      // H1/H2 weight 600 check
      const non600Headings = Object.entries(tel.headings)
        .filter(([, h]) => h.tag === 'h1' || h.tag === 'h2')
        .filter(([, h]) => h.fontWeight !== '600');
      pushCheck(
        allChecks,
        'Typography',
        `${vp.name} h1/h2 font-weight 600`,
        non600Headings.length === 0,
        non600Headings.length === 0
          ? 'All visible h1/h2 elements have fontWeight=600'
          : `Violations: ${non600Headings.map(([k, h]) => `${k}=${h.fontWeight}`).join(', ')}`
      );

      // Logo checks
      const visibleLogos = tel.logos.filter((l) => l.visible);
      for (const logo of visibleLogos) {
        const minW = logo.isSymbol ? 24 : 120;
        const sizeOk = logo.width >= minW;
        const ratioOk = logo.distortionPct <= 1.0;
        const effectsOk = logo.filter === 'none' && logo.boxShadow === 'none';
        const clearOk = logo.totalClearSpacePx >= logo.capEHeightPx;
        pushCheck(
          allChecks,
          'Brand Logos',
          `${vp.name} ${logo.section} (${path.basename(logo.src)})`,
          sizeOk && ratioOk && effectsOk && clearOk,
          `width=${logo.width}px (min ${minW}), distortion=${logo.distortionPct}%, filter=${logo.filter}, shadow=${logo.boxShadow}, clearSpace=${logo.totalClearSpacePx}px >= capE ${logo.capEHeightPx}px`
        );
      }

      // WCAG AA Contrast
      const contrast = await runWcagAudit(page, vp.name);
      contrastSummaries.push({ viewport: vp.name, ...contrast });
      pushCheck(
        allChecks,
        'WCAG AA Contrast',
        `${vp.name} contrast >= 4.5:1 (normal) / 3.0:1 (large) & forbidden pairs absent`,
        contrast.failures.length === 0 && contrast.forbidden.length === 0,
        `checked=${contrast.totalChecked}, minRatio=${contrast.minRatio}:1, failures=${contrast.failures.length}, forbidden=${contrast.forbidden.length}`
      );

      // Box comparisons & heading lines against reference_boxes.json
      if (vp.ref) {
        const vpBoxRows = compareBoxes(vp.name, tel, vp.ref);
        boxRows.push(...vpBoxRows);
        const unallowlistedBoxFails = vpBoxRows.filter((r) => !r.pass && !r.allowlisted);
        const allowlistedCount = vpBoxRows.filter((r) => !r.pass && r.allowlisted).length;
        pushCheck(
          allChecks,
          'Box Comparison',
          `${vp.name} box metrics <= 4px (unallowlisted failures = 0)`,
          unallowlistedBoxFails.length === 0,
          unallowlistedBoxFails.length === 0
            ? `${vpBoxRows.filter((r) => r.pass).length}/${vpBoxRows.length} within <=4px (${allowlistedCount} allowlisted Montserrat glyph metric)`
            : `Unallowlisted >4px: ${unallowlistedBoxFails.map((f) => `${f.item}.${f.metric}=${f.delta}px`).join('; ')}`
        );

        const hRows = compareHeadings(vp.name, tel.headings, vp.ref.sections);
        headingRows.push(...hRows);
        const hFail = hRows.filter((r) => !r.pass);
        pushCheck(
          allChecks,
          'Heading Line Counts',
          `${vp.name} h1/h2 line counts match reference`,
          hFail.length === 0,
          hFail.length === 0
            ? `All ${hRows.length} checked headings match expected line counts`
            : hFail.map((r) => `${r.heading}: got ${r.actualLines}, exp ${r.expectedLines}`).join('; ')
        );
      }

      // Guardrails on desktop
      if (vp.name === 'desktop') {
        const htmlContent = await page.content();
        const bodyText = await page.evaluate(() => document.body.innerText);
        const targetMatches = htmlContent.match(TARGET_FORBIDDEN_REGEX);
        pushCheck(
          allChecks,
          'Guardrails',
          'Zero target-site identifiers (hackerrank/satoshi/kalice/onetrust/cdn-cgi)',
          !targetMatches,
          targetMatches ? `Found: ${targetMatches.join(', ')}` : '0 occurrences in HTML/DOM'
        );

        const stationeryFound = STATIONERY_FORBIDDEN.filter(
          (s) => htmlContent.includes(s) || bodyText.includes(s)
        );
        pushCheck(
          allChecks,
          'Guardrails',
          'Zero 04_Stationery example strings in app',
          stationeryFound.length === 0,
          stationeryFound.length === 0 ? '0 stationery strings found' : `Found: ${stationeryFound.join(', ')}`
        );

        pushCheck(
          allChecks,
          'Guardrails',
          'Robots noindex, nofollow meta present',
          tel.robotsMeta.toLowerCase().includes('noindex') && tel.robotsMeta.toLowerCase().includes('nofollow'),
          `meta[name="robots"]="${tel.robotsMeta}"`
        );

        const badLinks = tel.allAnchors.filter((a) => !a.href.startsWith('#'));
        pushCheck(
          allChecks,
          'Guardrails',
          'All links leaving / point to #',
          badLinks.length === 0,
          badLinks.length === 0
            ? `All ${tel.allAnchors.length} <a> links use href="#"`
            : `Non-# links: ${badLinks.map((b) => `${b.text}(${b.href})`).join(', ')}`
        );
      }

      await context.close();
    }

    // 2. Full Phase 2 Interaction Inventory Checks (Desktop 1280x800 + 1440x900 + Tablet/Mobile Drawer + Reduced Motion)
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      attachPageListeners(page, 'interactions-desktop');

      const apiRequestsDuringTest = [];
      page.on('request', (req) => {
        if (req.resourceType() === 'fetch' || req.resourceType() === 'xhr') {
          apiRequestsDuringTest.push(`${req.method()} ${req.url()}`);
        }
      });

      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);

      // Interaction 1: Sticky Navbar .is-docked on scroll (scrollY = 240) + 0px CLS on hero position
      const preScroll = await page.evaluate(() => {
        const hero = document.querySelector('[data-section="hero"]');
        const h1 = document.querySelector('#hero-heading');
        const nav = document.querySelector('[data-box="hero-nav"]');
        return {
          heroDocTop: hero ? hero.getBoundingClientRect().top + window.scrollY : null,
          h1DocTop: h1 ? h1.getBoundingClientRect().top + window.scrollY : null,
          navDockedBefore: nav?.classList.contains('is-docked'),
        };
      });
      await page.evaluate(() => window.scrollTo(0, 240));
      await page.waitForTimeout(300);
      const postScroll = await page.evaluate(() => {
        const hero = document.querySelector('[data-section="hero"]');
        const h1 = document.querySelector('#hero-heading');
        const nav = document.querySelector('[data-box="hero-nav"]');
        const navRect = nav?.getBoundingClientRect();
        return {
          heroDocTop: hero ? hero.getBoundingClientRect().top + window.scrollY : null,
          h1DocTop: h1 ? h1.getBoundingClientRect().top + window.scrollY : null,
          navDockedAfter: nav?.classList.contains('is-docked'),
          navTop: navRect?.top,
          navHeight: navRect?.height,
        };
      });
      const clsShift = Math.abs((postScroll.heroDocTop ?? 0) - (preScroll.heroDocTop ?? 0)) +
        Math.abs((postScroll.h1DocTop ?? 0) - (preScroll.h1DocTop ?? 0));
      pushCheck(
        allChecks,
        'Interactions',
        '1. Sticky navbar .is-docked at scrollY=240 with 0px CLS',
        !preScroll.navDockedBefore && postScroll.navDockedAfter && postScroll.navTop === 0 && clsShift === 0,
        `dockedBefore=${preScroll.navDockedBefore}, dockedAfter=${postScroll.navDockedAfter}, navTop=${postScroll.navTop}, heroShift=${clsShift}px`
      );
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(150);

      // Interaction 2: Click-only MegaMenu (hover does NOT open; click opens 650x414; Escape closes & restores focus)
      const trigger = page.locator('[data-box="hero-nav"] button[aria-controls^="megamenu-panel-"]').first();
      await trigger.hover();
      await page.waitForTimeout(150);
      const hoverExpanded = await trigger.getAttribute('aria-expanded');
      await trigger.click();
      await page.waitForTimeout(200);
      const clickExpanded = await trigger.getAttribute('aria-expanded');
      const panelId = await trigger.getAttribute('aria-controls');
      const panelBox = await page.locator(`#${panelId}`).boundingBox();
      await page.keyboard.press('Escape');
      await page.waitForTimeout(150);
      const afterEscapeExpanded = await trigger.getAttribute('aria-expanded');
      const focusRestored = await trigger.evaluate((el) => document.activeElement === el);
      pushCheck(
        allChecks,
        'Interactions',
        '2. Click-only MegaMenu (hover blocked, click 650x414 panel, Escape restores focus)',
        hoverExpanded === 'false' &&
          clickExpanded === 'true' &&
          Math.abs((panelBox?.width ?? 0) - 650) <= 1 &&
          Math.abs((panelBox?.height ?? 0) - 414) <= 1 &&
          afterEscapeExpanded === 'false' &&
          focusRestored,
        `hoverExpanded=${hoverExpanded}, clickExpanded=${clickExpanded}, panel=${panelBox?.width}x${panelBox?.height}, afterEsc=${afterEscapeExpanded}, focusRestored=${focusRestored}`
      );

      // Interaction 4: NextGenSwitcher
      const ngTab0 = page.locator('[data-box="nextgen-card-0"]');
      const ngTab1 = page.locator('[data-box="nextgen-card-1"]');
      const ngStage = page.locator('[data-box="next-gen-stage"]');
      await ngTab1.scrollIntoViewIfNeeded();
      await ngTab1.click();
      await page.waitForTimeout(150);
      const tab0Pressed = await ngTab0.getAttribute('aria-pressed');
      const tab1Pressed = await ngTab1.getAttribute('aria-pressed');
      const stageText = await ngStage.innerText();
      pushCheck(
        allChecks,
        'Interactions',
        '4. NextGenSwitcher tab 2 click updates aria-pressed & stage',
        tab0Pressed === 'false' && tab1Pressed === 'true' && stageText.includes('Progress Review'),
        `tab0=${tab0Pressed}, tab1=${tab1Pressed}, stageContainsProgressReview=${stageText.includes('Progress Review')}`
      );

      // Interaction 5: BuildAccordion click + scroll runway + click-over-scroll precedence
      await page.evaluate(() => {
        const sec = document.querySelector('[data-section="build"]');
        if (sec) {
          const topDoc = sec.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: topDoc + 100, behavior: 'instant' });
        }
      });
      await page.waitForTimeout(150);
      const step2Btn = page.locator('[data-box="build-step-1"] button');
      await step2Btn.click();
      await page.waitForTimeout(100);
      const step2Pressed = await step2Btn.getAttribute('aria-pressed');
      const buildStageTextAfterClick = await page.locator('[data-box="build-stage"]').innerText();

      // Immediately nudge scroll within Step 0 zone while within 1000ms lock -> click-over-scroll precedence must hold
      await page.evaluate(() => window.scrollBy({ top: 60, behavior: 'instant' }));
      await page.waitForTimeout(100);
      const step2PressedAfterNudge = await step2Btn.getAttribute('aria-pressed');

      // Wait past 1000ms lock and scroll near bottom of build runway -> step 3 or 4 activates
      await page.waitForTimeout(1050);
      await page.evaluate(() => {
        const sec = document.querySelector('[data-section="build"]');
        if (sec) {
          const topDoc = sec.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: topDoc + 1450, behavior: 'instant' });
        }
      });
      await page.waitForTimeout(250);
      const activeStepAfterScroll = await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('[data-box^="build-step-"] button'));
        return btns.findIndex((b) => b.getAttribute('aria-pressed') === 'true');
      });

      // Regression: BuildAccordion post-expiry scroll-back into Step 0 zone after clicking Step 3
      await page.evaluate(() => {
        const sec = document.querySelector('[data-section="build"]');
        if (sec) {
          const topDoc = sec.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: topDoc - 60, behavior: 'instant' });
        }
      });
      await page.waitForTimeout(200);
      const step0BeforeManualClick = await page.locator('[data-box="build-step-0"] button').getAttribute('aria-pressed');
      const step3Btn = page.locator('[data-box="build-step-2"] button');
      await step3Btn.click();
      await page.waitForTimeout(100);
      const step3PressedOnClick = await step3Btn.getAttribute('aria-pressed');
      await page.waitForTimeout(1050);
      await page.evaluate(() => {
        const sec = document.querySelector('[data-section="build"]');
        if (sec) {
          const topDoc = sec.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: topDoc - 20, behavior: 'instant' });
        }
      });
      await page.waitForTimeout(250);
      const step0AfterExpiryScrollBack = await page.locator('[data-box="build-step-0"] button').getAttribute('aria-pressed');

      pushCheck(
        allChecks,
        'Interactions',
        '5. BuildAccordion click, click-over-scroll precedence, scroll runway & post-expiry scroll-back',
        step2Pressed === 'true' &&
          buildStageTextAfterClick.includes('Active Lab Queue') &&
          step2PressedAfterNudge === 'true' &&
          activeStepAfterScroll >= 2 &&
          step0BeforeManualClick === 'true' &&
          step3PressedOnClick === 'true' &&
          step0AfterExpiryScrollBack === 'true',
        `step2Click=${step2Pressed}, stageUpdated=${buildStageTextAfterClick.includes('Active Lab Queue')}, precedenceHeld=${step2PressedAfterNudge}, scrollRunwayActiveIndex=${activeStepAfterScroll}, step3Click=${step3PressedOnClick}, postExpiryStep0=${step0AfterExpiryScrollBack}`
      );

      // Interaction 6: BeforeAfterSlider (keyboard + pointer drag)
      const baSection = page.locator('[data-section="before-after"]');
      await baSection.scrollIntoViewIfNeeded();
      const rangeInput = baSection.locator('input[type="range"]');
      const baBefore = page.locator('[data-box="ba-before"]');
      const initialVal = await rangeInput.getAttribute('aria-valuenow');
      await rangeInput.focus();
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(100);
      const afterArrowVal = await rangeInput.getAttribute('aria-valuenow');
      const clipAfterArrow = await baBefore.evaluate((el) => el.style.clipPath);

      const stageBox = await page.locator('[data-box="ba-stage"]').boundingBox();
      if (stageBox) {
        const startX = stageBox.x + stageBox.width * (Number(afterArrowVal) / 100);
        const targetX = stageBox.x + stageBox.width * 0.78;
        const midY = stageBox.y + stageBox.height / 2;
        await page.mouse.move(startX, midY);
        await page.mouse.down();
        await page.mouse.move(targetX, midY, { steps: 5 });
        await page.mouse.up();
      }
      await page.waitForTimeout(100);
      const afterDragVal = await rangeInput.getAttribute('aria-valuenow');
      const clipAfterDrag = await baBefore.evaluate((el) => el.style.clipPath);
      pushCheck(
        allChecks,
        'Interactions',
        '6. BeforeAfterSlider keyboard & pointer drag update aria-valuenow & clip-path',
        Number(initialVal) === 50 &&
          Number(afterArrowVal) > 50 &&
          Number(afterDragVal) >= 70 &&
          clipAfterArrow !== clipAfterDrag,
        `initial=${initialVal}, afterArrow=${afterArrowVal} (${clipAfterArrow}), afterDrag=${afterDragVal} (${clipAfterDrag})`
      );

      // Interaction 7: VoicesGrid Watch modal + Escape focus restoration + WCAG audit on modal
      const watchBtn = page.locator('[data-box="voices-card-0"] button');
      await watchBtn.scrollIntoViewIfNeeded();
      await watchBtn.click();
      await page.waitForTimeout(150);
      const voicesDialog = page.locator('[data-box="voices-modal"]');
      const voicesDialogVisible = await voicesDialog.isVisible();
      const voicesRole = await voicesDialog.getAttribute('role');
      const voicesAriaModal = await voicesDialog.getAttribute('aria-modal');
      const voicesModalContrast = await runWcagAudit(page, 'voices-modal');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(150);
      const voicesClosed = (await voicesDialog.count()) === 0;
      const voicesFocusRestored = await watchBtn.evaluate((el) => document.activeElement === el);
      pushCheck(
        allChecks,
        'Interactions',
        '7. VoicesGrid Watch modal opens (dialog/modal), WCAG passes, Escape restores focus',
        voicesDialogVisible &&
          voicesRole === 'dialog' &&
          voicesAriaModal === 'true' &&
          voicesModalContrast.failures.length === 0 &&
          voicesClosed &&
          voicesFocusRestored,
        `visible=${voicesDialogVisible}, role=${voicesRole}, modal=${voicesAriaModal}, contrastFail=${voicesModalContrast.failures.length}, closed=${voicesClosed}, focusRestored=${voicesFocusRestored}`
      );

      // Interaction 8: TrustMarquee CSS animation active by default and paused under reducedMotion
      await page.evaluate(() => window.scrollTo(0, 0));
      const marqueeDefault = await page.locator('.educentro-marquee-track').evaluate((el) => {
        const cs = window.getComputedStyle(el);
        return { name: cs.animationName, playState: cs.animationPlayState };
      });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.waitForTimeout(100);
      const marqueeReduced = await page.locator('.educentro-marquee-track').evaluate((el) => {
        const cs = window.getComputedStyle(el);
        return { name: cs.animationName, playState: cs.animationPlayState };
      });
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      pushCheck(
        allChecks,
        'Interactions',
        '8. TrustMarquee runs by default & pauses under prefers-reduced-motion: reduce',
        marqueeDefault.name === 'educentro-marquee' &&
          marqueeDefault.playState === 'running' &&
          (marqueeReduced.name === 'none' || marqueeReduced.playState === 'paused'),
        `default=${JSON.stringify(marqueeDefault)}, reduced=${JSON.stringify(marqueeReduced)}`
      );

      // Interaction 9: StubActionModal (empty -> error -> loading -> submitted, plus login error state, 0 network requests, 0 cookies/storage)
      const heroTrialBtn = page.locator('[data-box="hero-cta-primary"]');
      await heroTrialBtn.click();
      await page.waitForTimeout(150);
      const stubDialog = page.locator('[data-box="stub-modal"]');
      const stubVisible = await stubDialog.isVisible();
      const submitBtn = stubDialog.locator('button[type="submit"]');

      // Empty validation
      await submitBtn.click();
      const emptyAlertText = await stubDialog.locator('[role="alert"]').innerText();

      // Simulated error notice button
      await stubDialog.locator('button:has-text("Simulate notice")').click();
      const simulatedErrorText = await stubDialog.locator('[role="alert"]').innerText();

      // Fill and submit -> loading -> submitted
      await stubDialog.locator('#stub-email').fill('tester@example.edu');
      await stubDialog.locator('#stub-org').fill('Sample College');
      await submitBtn.click();
      const loadingBusy = await submitBtn.getAttribute('aria-busy');
      await page.waitForSelector('[data-box="stub-modal"] [role="status"]', { timeout: 3000 });
      const submittedText = await stubDialog.locator('[role="status"]').innerText();

      // Check WCAG contrast on open StubActionModal too
      const stubContrast = await runWcagAudit(page, 'stub-modal');

      await page.keyboard.press('Escape');
      await page.waitForTimeout(150);
      const stubClosed = (await stubDialog.count()) === 0;
      const stubFocusRestored = await heroTrialBtn.evaluate((el) => document.activeElement === el);

      // Login trigger -> simulated error state on submit
      const navLoginBtn = page.locator('[data-box="hero-nav"] a:has-text("Log in")');
      await navLoginBtn.click();
      await page.waitForTimeout(150);
      await stubDialog.locator('#stub-email').fill('educator@example.edu');
      await stubDialog.locator('button[type="submit"]').click();
      await page.waitForSelector('[data-box="stub-modal"] [role="alert"]', { timeout: 3000 });
      const loginErrorText = await stubDialog.locator('[role="alert"]').innerText();
      await page.keyboard.press('Escape');
      await page.waitForTimeout(150);
      const loginClosed = (await stubDialog.count()) === 0;

      // Assert zero cookies/storage writes
      const storageState = await page.evaluate(() => ({
        cookies: document.cookie,
        localStorageLen: window.localStorage.length,
        sessionStorageLen: window.sessionStorage.length,
      }));

      pushCheck(
        allChecks,
        'Interactions',
        '9. StubActionModal empty->error->loading->submitted & login error with 0 fetch/XHR & 0 cookies/storage',
        stubVisible &&
          emptyAlertText.includes('Please enter a sample email') &&
          simulatedErrorText.includes('form actions are disabled') &&
          loadingBusy === 'true' &&
          submittedText.includes('Zero data was sent or stored') &&
          loginErrorText.includes('form actions are disabled') &&
          stubContrast.failures.length === 0 &&
          apiRequestsDuringTest.length === 0 &&
          storageState.cookies === '' &&
          storageState.localStorageLen === 0 &&
          storageState.sessionStorageLen === 0 &&
          stubClosed &&
          loginClosed &&
          stubFocusRestored,
        `emptyAlert=true, simError=true, loadingBusy=${loadingBusy}, submitted=true, loginError=true, apiRequests=${apiRequestsDuringTest.length}, cookies="${storageState.cookies}", ls=${storageState.localStorageLen}, ss=${storageState.sessionStorageLen}, closed=${stubClosed && loginClosed}, focusRestored=${stubFocusRestored}`
      );

      // Interaction 10: GET /api/mock
      const apiRes = await page.request.get(`${baseUrl}/api/mock`);
      const apiStatus = apiRes.status();
      const apiCacheControl = apiRes.headers()['cache-control'] || '';
      const apiJson = await apiRes.json();
      pushCheck(
        allChecks,
        'Interactions',
        '10. GET /api/mock returns 200 JSON with Cache-Control: no-store',
        apiStatus === 200 &&
          apiJson.ok === true &&
          apiJson.apiCallsOnIndex === 0 &&
          apiJson.placeholder === true &&
          apiCacheControl.includes('no-store'),
        `status=${apiStatus}, cacheControl="${apiCacheControl}", body=${JSON.stringify(apiJson)}`
      );

      await context.close();
    }

    // 3. Interaction 3: Mobile & Tablet Drawer checks (768x1024 & 390x844)
    for (const vp of [
      { name: 'tablet', width: 768, height: 1024 },
      { name: 'mobile', width: 390, height: 844 },
    ]) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();
      attachPageListeners(page, `drawer-${vp.name}`);
      await page.goto(baseUrl, { waitUntil: 'networkidle' });

      const menuBtn = page.locator('button[aria-label="Open menu"]');
      await menuBtn.click();
      await page.waitForTimeout(200);
      const drawer = page.locator('#mobile-nav-drawer');
      const drawerVisible = await drawer.isVisible();
      const drawerRole = await drawer.getAttribute('role');
      const drawerModal = await drawer.getAttribute('aria-modal');
      const drawerLogoBox = await drawer.locator('img[src*="EduCentro_logo_horizontal_color.svg"]').boundingBox();

      const accBtn = drawer.locator('button[aria-expanded]').nth(1);
      const beforeAcc = await accBtn.getAttribute('aria-expanded');
      await accBtn.click();
      const afterAcc = await accBtn.getAttribute('aria-expanded');

      const drawerContrast = await runWcagAudit(page, `drawer-${vp.name}`);

      await page.keyboard.press('Escape');
      await page.waitForTimeout(150);
      const drawerClosed = (await drawer.count()) === 0;
      const focusBackToMenu = await menuBtn.evaluate((el) => document.activeElement === el);

      pushCheck(
        allChecks,
        'Interactions',
        `3. ${vp.name} (${vp.width}px) drawer opens (132px logo), accordion toggles, Escape closes`,
        drawerVisible &&
          drawerRole === 'dialog' &&
          drawerModal === 'true' &&
          Math.abs((drawerLogoBox?.width ?? 0) - 132) <= 1 &&
          beforeAcc === 'false' &&
          afterAcc === 'true' &&
          drawerContrast.failures.length === 0 &&
          drawerClosed &&
          focusBackToMenu,
        `visible=${drawerVisible}, logoW=${drawerLogoBox?.width}, acc=${beforeAcc}->${afterAcc}, contrastFail=${drawerContrast.failures.length}, closed=${drawerClosed}, focusRestored=${focusBackToMenu}`
      );

      await context.close();
    }

    // 3b. Challenger Regressions: Edge Viewports (1000x900, 320x844), BeforeAfterSlider pill/card overflow (320 & 390), and Drawer Resize Trap (768 -> 1280)
    for (const edgeVp of [
      { name: 'edge_1000', width: 1000, height: 900, checkBaCards: false },
      { name: 'edge_320', width: 320, height: 844, checkBaCards: true },
      { name: 'edge_390_ba', width: 390, height: 844, checkBaCards: true },
    ]) {
      const context = await browser.newContext({ viewport: { width: edgeVp.width, height: edgeVp.height } });
      const page = await context.newPage();
      attachPageListeners(page, edgeVp.name);
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);

      const overflowRes = await page.evaluate((checkBa) => {
        const docOverflow = document.documentElement.scrollWidth > window.innerWidth;
        const baViolations = [];
        if (checkBa) {
          const cards = document.querySelectorAll('[data-box="ba-before"] .rounded-\\[8px\\], [data-box="ba-after"] .rounded-\\[8px\\]');
          for (const card of cards) {
            if (card.scrollWidth > card.clientWidth + 1) {
              baViolations.push(`card:${card.scrollWidth}>${card.clientWidth}`);
            }
            const pill = card.querySelector('span');
            if (pill && pill.scrollWidth > pill.clientWidth + 1) {
              baViolations.push(`pill("${pill.textContent}"):${pill.scrollWidth}>${pill.clientWidth}`);
            }
          }
        }
        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          docOverflow,
          baViolations,
        };
      }, edgeVp.checkBaCards);

      pushCheck(
        allChecks,
        'Regressions',
        `${edgeVp.width}x${edgeVp.height} zero horizontal overflow${edgeVp.checkBaCards ? ' & BeforeAfter card/pill fit' : ''}`,
        !overflowRes.docOverflow && overflowRes.baViolations.length === 0,
        `scrollWidth=${overflowRes.scrollWidth}, innerWidth=${overflowRes.innerWidth}, baViolations=${overflowRes.baViolations.length}`
      );
      await context.close();
    }

    {
      const context = await browser.newContext({ viewport: { width: 768, height: 1024 } });
      const page = await context.newPage();
      attachPageListeners(page, 'drawer-resize-trap');
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.locator('button[aria-label="Open menu"]').click();
      await page.waitForTimeout(150);
      const openOverflow = await page.evaluate(() => document.body.style.overflow);
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.waitForTimeout(200);
      const drawerAfterResize = await page.locator('#mobile-nav-drawer').count();
      const overflowAfterResize = await page.evaluate(() => document.body.style.overflow);
      pushCheck(
        allChecks,
        'Regressions',
        'Mobile drawer closes & clears body overflow lock when resized 768 -> 1280',
        openOverflow === 'hidden' && drawerAfterResize === 0 && overflowAfterResize === '',
        `openOverflow="${openOverflow}", drawerCount=${drawerAfterResize}, afterResizeOverflow="${overflowAfterResize}"`
      );
      await context.close();
    }

    // 4. Runtime stability checks
    pushCheck(
      allChecks,
      'Runtime',
      'Zero console errors, zero uncaught pageerrors, zero failed/external requests',
      consoleErrors.length === 0 &&
        pageErrors.length === 0 &&
        failedRequests.length === 0 &&
        externalRequests.length === 0,
      `consoleErrors=${consoleErrors.length}, pageErrors=${pageErrors.length}, failedRequests=${failedRequests.length}, externalRequests=${externalRequests.length}`
    );

    // 5. Generate docs/BOX_COMPARISON_REPORT.md
    const unallowlistedBoxFailures = boxRows.filter((r) => !r.pass && !r.allowlisted);
    const allowlistedBoxDeltas = boxRows.filter((r) => !r.pass && r.allowlisted);
    const lines = [
      '# EduCentro Box Comparison & Verification Report',
      '',
      `**Target URL:** \`${baseUrl}\` (Local Production Build)`,
      `**Reference Ground Truth:** \`docs/recon/reference_boxes.json\``,
      `**Threshold:** \`<= 4px\` delta on measured boxes, parent-relative \`relY\`, widths, heights, paddings, gaps, and center offsets.`,
      '',
      '## 1. Executive Summary',
      '',
      `- **Verification Checks:** ${allChecks.filter((c) => c.passed).length} / ${allChecks.length} passed`,
      `- **Box Metrics Within <= 4px:** ${boxRows.filter((r) => r.pass).length} / ${boxRows.length} (${unallowlistedBoxFailures.length} unallowlisted \`> 4px\`, ${allowlistedBoxDeltas.length} allowlisted Montserrat glyph metric)`,
      `- **Heading Line Counts:** ${headingRows.filter((r) => r.pass).length} / ${headingRows.length} exact matches`,
      `- **Console Errors / Page Errors / External Requests:** ${consoleErrors.length} / ${pageErrors.length} / ${externalRequests.length}`,
      '',
      '## 2. All Verification Checks',
      '',
      '| Category | Check | Status | Details |',
      '|---|---|---|---|',
      ...allChecks.map(
        (c) => `| ${c.category} | ${c.name} | ${c.passed ? 'PASS' : 'FAIL'} | ${String(c.details).replace(/\|/g, '\\|')} |`
      ),
      '',
      '## 3. Box Comparison vs `reference_boxes.json`',
      '',
      '> Note on Desktop Scrollbar Normalization: Reference recon ran in a webview with a ~15.2px classic scrollbar (`1264.8px` inner width at `1280x800`), whereas headless Chromium uses `0px` overlay scrollbars (`1280px` / `1440px` inner width). Centered containers use fixed `max-width` (`1135.2px` / `1104.8px`) so `centerOffset` stays `0px` in both.',
      '',
      '| Viewport | Element | Metric | Actual | Expected | Delta (px) | Status | Notes |',
      '|---|---|---|---|---|---|---|---|',
      ...boxRows.map(
        (r) =>
          `| ${r.viewport} | ${r.item} | ${r.metric} | ${r.actual} | ${r.expected} | ${r.delta > 0 ? `+${r.delta}` : r.delta} | ${r.pass ? 'PASS' : r.allowlisted ? 'ALLOWLISTED' : 'FAIL (>4px)'} | ${r.note || '—'} |`
      ),
      '',
      '## 4. Flagged Box Deltas (> 4px)',
      '',
    ];

    const allFlagged = boxRows.filter((r) => !r.pass);
    if (allFlagged.length === 0) {
      lines.push('None — all measured box comparisons are within `<= 4px`.');
    } else {
      for (const f of allFlagged) {
        lines.push(`- **${f.viewport} \`${f.item}\` (${f.metric}) [${f.allowlisted ? 'ALLOWLISTED' : 'FAIL'}]:** actual \`${f.actual}px\` vs expected \`${f.expected}px\` (delta \`${f.delta > 0 ? `+${f.delta}` : f.delta}px\`) ${f.note ? `— ${f.note}` : ''}`);
      }
    }

    lines.push(
      '',
      '## 5. Heading Line Counts (`Range.getClientRects()`)',
      '',
      '| Viewport | Heading | Actual Lines | Expected Lines | Font Weight | Status | Sample Text |',
      '|---|---|---|---|---|---|---|',
      ...headingRows.map(
        (h) =>
          `| ${h.viewport} | ${h.heading} | ${h.actualLines} | ${h.expectedLines} | ${h.fontWeight ?? '—'} | ${h.pass ? 'PASS' : 'FAIL'} | ${String(h.text || '').replace(/\|/g, '\\|')} |`
      ),
      '',
      '## 6. Section & Box Geometry Snapshot (Parent-Relative `relY`, `padding`, `gap`, `centerOffset`)',
      ''
    );

    for (const vpName of ['desktop', 'desktop_1440', 'tablet', 'mobile']) {
      const tel = telemetryByViewport[vpName];
      lines.push(
        `### ${vpName} (${tel.innerWidth}px innerWidth, scrollWidth=${tel.scrollWidth}px, scrollHeight=${tel.scrollHeight}px)`,
        '',
        '| Type | ID | x | relY | width | height | centerOffset | padding | gap |',
        '|---|---|---|---|---|---|---|---|---|'
      );
      for (const [id, m] of Object.entries(tel.sections)) {
        lines.push(`| section | ${id} | ${m.x} | ${m.relY} | ${m.width} | ${m.height} | ${m.centerOffset} | ${m.padding} | ${m.gap} |`);
      }
      for (const [id, m] of Object.entries(tel.boxes)) {
        if (!m.visible) continue;
        lines.push(`| data-box | ${id} | ${m.x} | ${m.relY} | ${m.width} | ${m.height} | ${m.centerOffset} | ${m.padding} | ${m.gap} |`);
      }
      lines.push('');
    }

    lines.push('## 7. WCAG AA Contrast Summary', '');
    for (const c of contrastSummaries) {
      lines.push(`- **${c.viewport}:** ${c.totalChecked} visible text nodes audited, minimum ratio \`${c.minRatio}:1\`, failures: \`${c.failures.length}\`, forbidden Sky/White pairs: \`${c.forbidden.length}\``);
      for (const fail of c.failures) {
        lines.push(`  - FAIL: "${fail.text}" fg=${fail.fg} bg=${fail.bg} ratio=${fail.ratio} (required ${fail.required})`);
      }
      for (const forb of c.forbidden) {
        lines.push(`  - FORBIDDEN: ${forb.rule} on "${forb.text}" (${forb.fg} on ${forb.bg})`);
      }
    }

    if (consoleErrors.length || pageErrors.length || failedRequests.length || externalRequests.length) {
      lines.push('', '## 8. Runtime Diagnostics', '');
      for (const e of consoleErrors) lines.push(`- Console error: ${e}`);
      for (const e of pageErrors) lines.push(`- Page error: ${e}`);
      for (const e of failedRequests) lines.push(`- Failed request: ${e}`);
      for (const e of externalRequests) lines.push(`- External request: ${e}`);
    }

    await fs.writeFile(REPORT_PATH, lines.join('\n'), 'utf8');

    const failedChecks = allChecks.filter((c) => !c.passed);
    console.log(`Verification report written to: ${REPORT_PATH}`);
    console.log(`Checks passed: ${allChecks.length - failedChecks.length}/${allChecks.length}`);
    console.log(`Box deltas > 4px: ${allFlagged.length} (${unallowlistedBoxFailures.length} unallowlisted, ${allowlistedBoxDeltas.length} allowlisted)`);
    if (failedChecks.length > 0) {
      console.error('FAILED CHECKS:');
      for (const f of failedChecks) {
        console.error(` - [${f.category}] ${f.name}: ${f.details}`);
      }
    }
    if (allFlagged.length > 0) {
      console.warn('BOX DELTAS > 4px:');
      for (const b of allFlagged) {
        console.warn(` - [${b.viewport}] ${b.item}.${b.metric} [${b.allowlisted ? 'ALLOWLISTED' : 'FAIL'}]: actual=${b.actual}, expected=${b.expected}, delta=${b.delta} (${b.note})`);
      }
    }

    if (failedChecks.length > 0 || unallowlistedBoxFailures.length > 0) {
      process.exitCode = 1;
    }
  } finally {
    if (browser) {
      await Promise.race([
        browser.close().catch(() => {}),
        new Promise((r) => setTimeout(r, 4000)),
      ]);
    }
    if (serverInfo?.child) {
      stopServer(serverInfo.child);
    }
  }
}

main()
  .then(() => {
    process.exit(process.exitCode ?? 0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
