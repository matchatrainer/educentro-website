import { ArrowRight } from 'lucide-react';
import { siteContent, type StubActionKind } from '@/data/siteContent';

export interface BottomCtaBannerProps {
  onOpenStub?: (kind: StubActionKind) => void;
}

export function BottomCtaBanner({ onOpenStub }: BottomCtaBannerProps) {
  const { headingLine1, headingAccent, primaryCta, secondaryCta } = siteContent.bottomCta;

  return (
    <section
      data-section="bottom-cta"
      aria-labelledby="bottom-cta-heading"
      className="hr-band bg-[var(--educentro-white)] min-[1000px]:h-[295.2px] max-[999.98px]:min-[768px]:h-[288.8px] max-[767.98px]:h-[347.2px] pt-[80.8px] pb-[80px] max-[999.98px]:py-[64px] max-[767.98px]:py-[56px]"
    >
      <div
        data-box="bottom-cta-inner"
        className="educentro-inset min-[1000px]:min-h-[134.4px] flex flex-col min-[1000px]:flex-row min-[1000px]:items-center min-[1000px]:justify-between gap-8 max-[767.98px]:gap-6"
      >
        <h2
          id="bottom-cta-heading"
          data-box="bottom-cta-h2"
          className="m-0 font-semibold text-[var(--educentro-ink)] text-[44px] leading-[67.2px] min-[1000px]:w-[491.51px] min-[1000px]:h-[134.4px] max-[999.98px]:min-[768px]:text-[29px] max-[999.98px]:min-[768px]:leading-[56px] max-[999.98px]:min-[768px]:w-[575.7px] max-[999.98px]:min-[768px]:max-w-full max-[767.98px]:text-[26px] max-[767.98px]:leading-[39.2px] max-[767.98px]:w-full tracking-[-0.025em]"
        >
          <span>{headingLine1} </span>
          <span className="text-[var(--educentro-blue)]">{headingAccent}</span>
          <span
            aria-hidden="true"
            className="educentro-caret !bg-[var(--educentro-blue)]"
          />
        </h2>

        <div
          data-box="bottom-cta-btns"
          className="flex flex-wrap items-center gap-[16px] max-[767.98px]:gap-[12px]"
        >
          <a
            data-box="bottom-cta-primary"
            href={primaryCta.href}
            onClick={(e) => {
              e.preventDefault();
              onOpenStub?.(primaryCta.kind);
            }}
            className="group focus-ring-blue inline-flex items-center justify-center gap-1.5 w-[157.18px] h-[40px] whitespace-nowrap rounded-full bg-[var(--educentro-blue)] hover:bg-[var(--educentro-navy)] text-[var(--educentro-white)] text-[13.5px] font-medium no-underline transition-colors duration-200 shadow-[0_6px_16px_rgba(41,113,183,0.24)]"
          >
            <span>{primaryCta.label}</span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>
          <a
            data-box="bottom-cta-secondary"
            href={secondaryCta.href}
            onClick={(e) => {
              e.preventDefault();
              onOpenStub?.(secondaryCta.kind);
            }}
            className="focus-ring-blue inline-flex items-center justify-center w-[134.93px] h-[40px] whitespace-nowrap rounded-full bg-[var(--educentro-white)] hover:bg-[var(--educentro-mist)] text-[var(--educentro-navy)] border border-[rgba(39,55,114,0.24)] text-[13.5px] font-medium no-underline transition-colors duration-200"
          >
            {secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
