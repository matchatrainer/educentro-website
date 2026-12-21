import { siteContent } from '@/data/siteContent';

export function NarrativeShift() {
  const { struckPhrase, livePhrase, paragraphs } = siteContent.shift;

  return (
    <section
      data-section="shift"
      aria-labelledby="shift-heading"
      className="hr-band w-full bg-[var(--educentro-white)] min-[1000px]:h-[495.6px] max-[999.98px]:min-[768px]:h-[425.6px] max-[767.98px]:h-[424px]"
    >
      <div
        data-box="shift-frame"
        className="educentro-row relative h-full min-[1000px]:pt-[100.8px] min-[1000px]:pb-[100.8px] min-[1000px]:grid min-[1000px]:grid-cols-[minmax(0,505.94fr)_minmax(0,529.26fr)] min-[1000px]:gap-[100px] min-[1000px]:items-start max-[999.98px]:min-[768px]:py-[72px] max-[767.98px]:py-[48px] max-[767.98px]:px-0 max-[767.98px]:flex max-[767.98px]:flex-col max-[767.98px]:items-center max-[767.98px]:text-center"
      >
        {/* Breathing outer & center vertical dashed editorial lines on desktop */}
        <div
          aria-hidden="true"
          className="hidden min-[1000px]:block pointer-events-none absolute -inset-x-6 inset-y-0 border-x border-dashed border-[rgba(90,100,120,0.24)]"
        />
        <div
          aria-hidden="true"
          className="hidden min-[1000px]:block pointer-events-none absolute inset-y-0 left-[49.1%] border-l border-dashed border-[rgba(90,100,120,0.24)]"
        />

        <h2
          id="shift-heading"
          data-box="shift-h2"
          className="m-0 min-w-0 font-semibold text-[var(--educentro-ink)] min-[1000px]:w-full min-[1000px]:h-[124.8px] min-[1000px]:text-[44px] min-[1000px]:leading-[62.4px] min-[1000px]:tracking-[-0.025em] max-[999.98px]:min-[768px]:w-[671.2px] max-[999.98px]:min-[768px]:max-w-full max-[999.98px]:min-[768px]:h-[52px] max-[999.98px]:min-[768px]:text-[32px] max-[999.98px]:min-[768px]:leading-[52px] max-[999.98px]:min-[768px]:tracking-[-0.02em] max-[767.98px]:w-[309.6px] max-[767.98px]:max-w-full max-[767.98px]:h-[72.8px] max-[767.98px]:text-[25px] max-[767.98px]:leading-[36.4px]"
        >
          <span>Learning </span>
          <span className="line-through decoration-[2px] decoration-[var(--educentro-blue)] text-[var(--educentro-slate)]">
            {struckPhrase}
          </span>{' '}
          <span className="text-[var(--educentro-navy)]">{livePhrase}</span>
        </h2>

        <div
          data-box="shift-body"
          className="flex flex-col min-w-0 min-[1000px]:w-full min-[1000px]:h-[294px] min-[1000px]:gap-[42px] max-[999.98px]:min-[768px]:mt-[56px] max-[999.98px]:min-[768px]:gap-[24px] max-[767.98px]:mt-[28px] max-[767.98px]:gap-[20px]"
        >
          <p className="m-0 font-normal leading-[1.55] text-[var(--educentro-ink)] min-[1000px]:text-[19.5px] max-[999.98px]:min-[768px]:text-[16.5px] max-[767.98px]:text-[14.5px]">
            {paragraphs[0]}
          </p>
          <p className="m-0 font-normal leading-[1.55] text-[var(--educentro-slate)] min-[1000px]:text-[18.5px] max-[999.98px]:min-[768px]:text-[16px] max-[767.98px]:text-[14.5px]">
            {paragraphs[1]}
          </p>
        </div>
      </div>
    </section>
  );
}
