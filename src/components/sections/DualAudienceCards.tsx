import { ArrowRight, Headphones, MessageSquareCode } from 'lucide-react';
import { siteContent, type StubActionKind } from '@/data/siteContent';

export interface DualAudienceCardsProps {
  onOpenStub?: (kind: StubActionKind) => void;
}

const HEX_ROWS = [
  '00348ewf 91a4c02b 7f18d3e0 44b901ca e82d15f3',
  'c7190ab4 52e8f10d 3b6a94c2 80f12e7b 19d4a6c0',
  'f402e8b1 6d39c7a5 0e81b4f2 95c30d1e 2a7f68b9',
  '81b5d0c4 3e92a7f1 c064e2b8 47a19f3d d508c2e6',
  '29f0c4a8 74d1e6b3 18a9f5c0 63e20b7d b94c18e2',
  'e107b3d9 5c84a2f0 90d6e1c4 2f73b8a5 7a1e49c3',
  '4b92e0f6 a318c7d2 05f4b9e1 8c20d7a4 36e91f5b',
  'd830a5c1 1f69e4b7 72c0d8a3 59b41e6f 04a7c3d9',
  '67e1f9b2 c405a8d3 21b7e6f0 9e38c1a5 48d20b7c',
  '9a4c20e7 30f8b1d5 e619c4a2 13d7f0b8 85a2e9c1',
  '12d8e4f0 8b35c9a1 4f02d7e6 a961b3c8 50e4f2d7',
  'b603c8a4 27e1d9f5 68a40c3b f192e7d0 3c85a1b6',
];

export function DualAudienceCards({ onOpenStub }: DualAudienceCardsProps) {
  const { left, right } = siteContent.audience;

  return (
    <section
      data-section="audience"
      aria-label="EduCentro audience pathways"
      className="hr-band bg-[var(--educentro-white)] min-[1000px]:h-[706px] max-[999.98px]:min-[768px]:h-[1004px] max-[767.98px]:h-[794px] py-[100px] max-[999.98px]:py-[72px] max-[767.98px]:py-[48px]"
    >
      <div
        data-box="audience-row"
        className="educentro-row flex flex-col min-[1000px]:grid min-[1000px]:grid-cols-[minmax(0,781.89fr)_minmax(0,333.31fr)] gap-[20px] max-[767.98px]:gap-[16px] min-[1000px]:h-[506px]"
      >
        {/* Left Card (781.89 x 506): Pastel Aurora + Isometric Perspective Grid */}
        <article
          data-box="audience-left"
          className="relative overflow-hidden w-full min-w-0 min-[1000px]:h-[506px] max-[999.98px]:h-[420px] max-[767.98px]:h-[366px] rounded-[16px] bg-[var(--educentro-mist)] border border-[rgba(39,55,114,0.14)] p-[48px] max-[999.98px]:p-[36px] max-[767.98px]:p-[24px] flex flex-col justify-between"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 782 506"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full"
            fill="none"
          >
            <defs>
              <radialGradient id="aud-left-glow" cx="88%" cy="14%" r="64%">
                <stop offset="0%" stopColor="#4bb3e1" stopOpacity="0.34" />
                <stop offset="58%" stopColor="#2971b7" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#eef5fb" stopOpacity="0" />
              </radialGradient>
              <pattern id="aud-iso-grid" width="56" height="56" patternUnits="userSpaceOnUse">
                <path
                  d="M 56 0 L 0 0 0 56"
                  stroke="#273772"
                  strokeOpacity="0.08"
                  strokeWidth="1"
                />
                <circle cx="0" cy="0" r="1.5" fill="#2971b7" fillOpacity="0.18" />
              </pattern>
            </defs>
            <rect width="782" height="506" fill="url(#aud-iso-grid)" />
            <rect width="782" height="506" fill="url(#aud-left-glow)" />
          </svg>

          <div className="relative z-10">
            <div
              className="w-[88px] h-[88px] max-[767.98px]:w-[60px] max-[767.98px]:h-[60px] rounded-full bg-[var(--educentro-white)] border border-[rgba(39,55,114,0.12)] shadow-[0_8px_24px_rgba(39,55,114,0.08)] flex items-center justify-center text-[var(--educentro-blue)]"
              aria-hidden="true"
            >
              <MessageSquareCode size={36} strokeWidth={1.6} />
            </div>
          </div>

          <div className="relative z-10 mt-auto">
            <h3 className="m-0 text-[36px] max-[999.98px]:text-[30px] max-[767.98px]:text-[24px] font-semibold tracking-[-0.025em] text-[var(--educentro-ink)] leading-[1.2]">
              {left.title}
            </h3>
            <p className="mt-3 mb-0 max-w-[510px] text-[16px] max-[767.98px]:text-[14.5px] leading-[1.5] text-[var(--educentro-slate)] font-normal">
              {left.description}
            </p>

            <div className="mt-6 max-[767.98px]:mt-4 flex flex-wrap items-center gap-3">
              <a
                data-box="aud-left-secondary"
                href={left.secondaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenStub?.(left.secondaryCta.kind);
                }}
                className="focus-ring-blue inline-flex items-center justify-center min-w-[143.68px] h-[38px] px-5 rounded-full bg-[var(--educentro-white)] hover:bg-[var(--educentro-mist)] text-[var(--educentro-navy)] border border-[rgba(39,55,114,0.24)] text-[13.5px] font-medium no-underline transition-colors duration-200"
              >
                {left.secondaryCta.label}
              </a>
              <a
                data-box="aud-left-primary"
                href={left.primaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenStub?.(left.primaryCta.kind);
                }}
                className="group focus-ring-blue inline-flex items-center justify-center gap-1.5 min-w-[157.18px] h-[38px] px-5 rounded-full bg-[var(--educentro-blue)] hover:bg-[var(--educentro-navy)] text-[var(--educentro-white)] text-[13.5px] font-medium no-underline transition-colors duration-200 shadow-[0_6px_16px_rgba(41,113,183,0.22)]"
              >
                <span>{left.primaryCta.label}</span>
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </article>

        {/* Right Card (333.31 x 506): Monospace Hex Matrix Texture Card */}
        <article
          data-box="audience-right"
          className="relative overflow-hidden w-full min-w-0 min-[1000px]:h-[506px] max-[999.98px]:h-[420px] max-[767.98px]:h-[316px] rounded-[16px] bg-[var(--educentro-white)] border border-[rgba(39,55,114,0.16)] p-[48px_36px] max-[999.98px]:p-[36px] max-[767.98px]:p-[24px] flex flex-col justify-between shadow-[0_10px_30px_rgba(11,18,32,0.04)]"
        >
          {/* Edge-to-edge low-contrast repeating monospace hex texture inside SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 334 506"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 w-full h-full"
            fill="none"
          >
            <g fill="#273772" fillOpacity="0.075" fontFamily="monospace" fontSize="11">
              {HEX_ROWS.map((row, idx) => (
                <text key={idx} x="14" y={34 + idx * 40}>
                  {row}
                </text>
              ))}
            </g>
          </svg>

          <div className="relative z-10">
            <div
              className="w-[88px] h-[88px] max-[767.98px]:w-[58px] max-[767.98px]:h-[58px] rounded-full bg-[var(--educentro-mist)] border border-[rgba(39,55,114,0.12)] flex items-center justify-center text-[var(--educentro-navy)]"
              aria-hidden="true"
            >
              <Headphones size={34} strokeWidth={1.6} />
            </div>
          </div>

          <div className="relative z-10 mt-auto bg-[var(--educentro-white)] pt-2">
            <h3 className="m-0 text-[30px] max-[767.98px]:text-[22px] font-semibold tracking-[-0.02em] text-[var(--educentro-ink)] leading-[1.2]">
              {right.title}
            </h3>
            <p className="mt-3 mb-0 text-[15.5px] max-[767.98px]:text-[14px] leading-[1.5] text-[var(--educentro-slate)] font-normal">
              {right.description}
            </p>

            <div className="mt-6 max-[767.98px]:mt-4">
              <a
                data-box="aud-right-cta"
                href={right.cta.href}
                className="focus-ring-blue inline-flex items-center justify-center min-w-[166.53px] h-[38px] px-5 rounded-full bg-[var(--educentro-white)] hover:bg-[var(--educentro-mist)] border border-[rgba(39,55,114,0.28)] text-[var(--educentro-navy)] text-[13.5px] font-medium no-underline transition-colors duration-200"
              >
                {right.cta.label}
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
