import { ArrowRight } from 'lucide-react';
import { siteContent } from '@/data/siteContent';

export function CommunityPromo() {
  const {
    heading,
    description,
    ctaLabel,
    ctaHref,
    posterEyebrow,
    posterTitle,
    posterSubtitle,
    posterCta,
  } = siteContent.community;

  return (
    <section
      data-section="one-more-thing"
      aria-labelledby="omt-heading"
      className="hr-band bg-[var(--educentro-white)] min-[1000px]:h-[631.7px] max-[999.98px]:min-[768px]:h-[894.16px] max-[767.98px]:h-[708.24px]"
    >
      <div className="educentro-row relative h-full py-[100px] max-[999.98px]:py-[72px] max-[767.98px]:py-[48px] flex flex-col gap-[40px] max-[767.98px]:gap-[32px] min-[1000px]:grid min-[1000px]:grid-cols-[minmax(0,510fr)_minmax(0,577.2fr)] min-[1000px]:gap-[48px] min-[1000px]:items-center">
        <div
          aria-hidden="true"
          className="hidden min-[1000px]:block pointer-events-none absolute -inset-x-6 inset-y-0 border-x border-dashed border-[rgba(90,100,120,0.22)]"
        />
        <div
          data-box="omt-text"
          className="w-full min-w-0 min-[1000px]:h-[234.4px] flex flex-col justify-center items-start"
        >
          <h2
            id="omt-heading"
            className="m-0 font-semibold text-[var(--educentro-ink)] text-[44px] leading-[62.4px] max-[1199.98px]:text-[38px] max-[1199.98px]:leading-[52px] min-[1000px]:h-[62.4px] max-[767.98px]:text-[26px] max-[767.98px]:leading-[34.71px] max-[767.98px]:max-w-[309.6px] tracking-[-0.025em] whitespace-nowrap"
          >
            {heading}
          </h2>

          <p className="mt-4 mb-0 text-[16px] max-[767.98px]:text-[14.5px] leading-[1.55] text-[var(--educentro-slate)] font-normal max-w-[468px]">
            {description}
          </p>

          <a
            data-box="omt-cta"
            href={ctaHref}
            className="group focus-ring-blue mt-6 inline-flex items-center justify-center gap-1.5 w-[183.85px] h-[40px] rounded-full bg-[var(--educentro-blue)] hover:bg-[var(--educentro-navy)] text-[var(--educentro-white)] text-[13.5px] font-medium no-underline transition-colors duration-200 shadow-[0_6px_16px_rgba(41,113,183,0.24)]"
          >
            <span>{ctaLabel}</span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        {/* 577.2 x 430.9 Atmospheric Event Poster Card */}
        <div
          data-box="omt-visual"
          aria-label="Placeholder community symposium poster"
          className="relative overflow-hidden w-full min-w-0 min-[1000px]:h-[430.9px] max-[999.98px]:h-[430px] max-[767.98px]:h-[296px] rounded-[16px] bg-[var(--educentro-ink)] border border-[rgba(75,179,225,0.28)] shadow-[0_20px_50px_rgba(11,18,32,0.18)] p-8 max-[767.98px]:p-5 flex flex-col items-center justify-between text-center"
        >
          {/* Painterly Twilight Sky & Meadow Horizon Illustration */}
          <svg
            aria-hidden="true"
            viewBox="0 0 577 431"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full"
            fill="none"
          >
            <defs>
              <linearGradient id="omt-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0b1220" />
                <stop offset="52%" stopColor="#273772" />
                <stop offset="82%" stopColor="#2971b7" />
                <stop offset="100%" stopColor="#0b1220" />
              </linearGradient>
              <radialGradient id="omt-glow" cx="50%" cy="68%" r="52%">
                <stop offset="0%" stopColor="#4bb3e1" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#4bb3e1" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="577" height="431" fill="url(#omt-sky)" />
            <rect width="577" height="431" fill="url(#omt-glow)" />
            {/* Constellation arcs */}
            <circle cx="288.5" cy="240" r="168" stroke="#4bb3e1" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="3 5" />
            <circle cx="288.5" cy="240" r="224" stroke="#eef5fb" strokeOpacity="0.1" strokeWidth="1" />
            {/* Painterly rolling horizon hills */}
            <path
              d="M0 326C115 292 215 338 332 308C430 284 508 302 577 290V431H0V326Z"
              fill="#273772"
            />
            <path
              d="M0 358C145 332 295 376 445 344C505 331 546 338 577 346V431H0V358Z"
              fill="#17244d"
            />
            <path
              d="M0 388C180 370 390 404 577 378V431H0V388Z"
              fill="#0b1220"
            />
          </svg>

          <span className="relative z-10 inline-flex items-center px-3 py-1 rounded-full bg-[var(--educentro-ink)] border border-[rgba(75,179,225,0.4)] text-[10.5px] font-semibold tracking-[0.14em] text-[var(--educentro-sky)]">
            {posterEyebrow}
          </span>

          <div className="relative z-10 my-auto px-3 py-2 rounded-[12px] bg-[var(--educentro-ink)]/85">
            <p className="m-0 text-[46px] max-[767.98px]:text-[32px] font-semibold italic tracking-[-0.03em] leading-[1.08] text-[var(--educentro-white)]">
              {posterTitle}
            </p>
            <p className="mt-2 mb-0 text-[13px] max-[767.98px]:text-[12px] font-normal text-[var(--educentro-mist)]">
              {posterSubtitle}
            </p>
          </div>

          <span className="relative z-10 inline-flex items-center px-4 py-2 rounded-full bg-[var(--educentro-ink)] border border-[rgba(238,245,251,0.32)] text-[12.5px] font-medium text-[var(--educentro-white)]">
            {posterCta}
          </span>
        </div>
      </div>
    </section>
  );
}
