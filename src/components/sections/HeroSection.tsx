'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { siteContent, type StubActionKind } from '@/data/siteContent';
import { TrustMarquee } from '@/components/sections/TrustMarquee';

export interface HeroSectionProps {
  onOpenStub?: (kind: StubActionKind) => void;
}

export function HeroSection({ onOpenStub }: HeroSectionProps) {
  const { headline, subtitle, ctas } = siteContent.hero;
  const primaryCta = ctas[0];
  const secondaryCta = ctas[1];
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (t: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w <= 0 || h <= 0) return;

      ctx.clearRect(0, 0, w, h);

      // High-key airy Mist base sweeping to pure white
      const base = ctx.createLinearGradient(0, 0, w, h * 0.85);
      base.addColorStop(0, '#eef5fb');
      base.addColorStop(0.52, '#f5fafe');
      base.addColorStop(1, '#ffffff');
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);

      // Procedural drifting organic aurora clouds (EduCentro Sky & Blue washes)
      const blobs = [
        {
          cx: w * (0.76 + Math.sin(t * 0.00042) * 0.07),
          cy: h * (0.24 + Math.cos(t * 0.00035) * 0.05),
          r: Math.max(w, h) * 0.46,
          c0: 'rgba(75, 179, 225, 0.28)',
          c1: 'rgba(75, 179, 225, 0)',
        },
        {
          cx: w * (0.22 + Math.cos(t * 0.00038) * 0.06),
          cy: h * (0.42 + Math.sin(t * 0.00044) * 0.06),
          r: Math.max(w, h) * 0.44,
          c0: 'rgba(41, 113, 183, 0.16)',
          c1: 'rgba(41, 113, 183, 0)',
        },
        {
          cx: w * (0.54 + Math.sin(t * 0.0003 + 1.4) * 0.08),
          cy: h * (0.16 + Math.cos(t * 0.00028) * 0.04),
          r: Math.max(w, h) * 0.38,
          c0: 'rgba(75, 179, 225, 0.22)',
          c1: 'rgba(238, 245, 251, 0)',
        },
      ];

      for (const b of blobs) {
        const g = ctx.createRadialGradient(b.cx, b.cy, 0, b.cx, b.cy, b.r);
        g.addColorStop(0, b.c0);
        g.addColorStop(1, b.c1);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // Seamless bottom white dissolve so TrustMarquee sits on crisp pure white
      const vignette = ctx.createLinearGradient(0, h * 0.56, 0, h * 0.84);
      vignette.addColorStop(0, 'rgba(255, 255, 255, 0)');
      vignette.addColorStop(1, 'rgba(255, 255, 255, 1)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, h * 0.56, w, h * 0.44);

      if (!reduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame(0);

    window.addEventListener('resize', resize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleCtaClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    kind: StubActionKind
  ) => {
    event.preventDefault();
    onOpenStub?.(kind);
  };

  return (
    <section
      data-section="hero"
      aria-labelledby="hero-heading"
      className="hr-band relative w-full flex flex-col justify-between overflow-hidden bg-[var(--educentro-white)] h-[980px] pt-[72px] max-[999.98px]:pt-[56px] max-[767.98px]:h-[800px]"
    >
      {/* Procedural Live Aurora Canvas + Subtle Architectural Perspective Grid */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px] w-full z-0 opacity-[0.38]"
        preserveAspectRatio="none"
        viewBox="0 0 1440 760"
        fill="none"
      >
        <defs>
          <pattern id="hero-grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M 72 0 L 0 0 0 72" stroke="rgba(39,55,114,0.08)" strokeWidth="1" />
          </pattern>
          <radialGradient id="hero-grid-mask" cx="50%" cy="38%" r="54%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="hero-fade-mask">
            <rect width="1440" height="760" fill="url(#hero-grid-mask)" />
          </mask>
        </defs>
        <rect width="1440" height="760" fill="url(#hero-grid)" mask="url(#hero-fade-mask)" />
      </svg>

      <div className="hero-about relative z-10 w-full flex flex-col items-center h-[724.05px] max-[999.98px]:h-[740.05px] max-[767.98px]:h-[606.95px] pt-[239.52px] max-[999.98px]:pt-[255.52px] max-[767.98px]:pt-[152px] px-4">
        <div
          data-box="hero-copy"
          className="w-[724.04px] max-w-full min-[768px]:h-[225px] flex flex-col items-center text-center max-[767.98px]:w-[338px]"
        >
          <h1
            id="hero-heading"
            className="m-0 font-semibold text-[var(--educentro-ink)] text-[50px] leading-[88px] tracking-[-0.032em] w-[724.04px] max-w-full min-[768px]:h-[88px] max-[999.98px]:min-[768px]:text-[45px] max-[767.98px]:w-[338px] max-[767.98px]:text-[34px] max-[767.98px]:leading-[48.4px] max-[767.98px]:tracking-[-0.025em]"
          >
            {headline}
          </h1>

          <p className="mt-[14px] mb-0 max-w-[590px] text-[17.5px] font-normal leading-[1.5] text-[var(--educentro-slate)] max-[767.98px]:max-w-[311.2px] max-[767.98px]:text-[15px]">
            {subtitle}
          </p>

          <div
            data-box="hero-ctas"
            className="mt-[28px] flex items-center justify-center gap-[16px] max-[767.98px]:mt-[24px] max-[767.98px]:flex-col max-[767.98px]:gap-[12px]"
          >
            <a
              data-box="hero-cta-primary"
              href={primaryCta.href}
              onClick={(e) => handleCtaClick(e, primaryCta.kind)}
              className="group inline-flex items-center justify-center gap-1.5 w-[157.18px] h-[40px] max-[767.98px]:w-[311.2px] rounded-full bg-[var(--educentro-blue)] text-[13.5px] font-medium text-[var(--educentro-white)] hover:bg-[var(--educentro-navy)] focus-ring-blue whitespace-nowrap no-underline transition-all duration-200 shadow-[0_6px_18px_rgba(41,113,183,0.28)]"
            >
              <span>{primaryCta.label}</span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
            <a
              data-box="hero-cta-secondary"
              href={secondaryCta.href}
              onClick={(e) => handleCtaClick(e, secondaryCta.kind)}
              className="inline-flex items-center justify-center w-[134.93px] h-[40px] max-[767.98px]:w-[311.2px] rounded-full bg-[var(--educentro-white)] border border-[rgba(39,55,114,0.24)] text-[13.5px] font-medium text-[var(--educentro-navy)] hover:bg-[var(--educentro-mist)] focus-ring-blue whitespace-nowrap no-underline transition-colors duration-200 shadow-[0_2px_6px_rgba(11,18,32,0.04)]"
            >
              {secondaryCta.label}
            </a>
          </div>
        </div>
      </div>

      <TrustMarquee />
    </section>
  );
}
