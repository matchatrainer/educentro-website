import { siteContent, type TrustSlot } from '@/data/siteContent';

function WordmarkGlyph({ index }: { index: number }) {
  const variant = index % 4;
  if (variant === 0) {
    return (
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="9" y="1.5" width="5.5" height="5.5" rx="1" fill="currentColor" fillOpacity="0.35" />
        <rect x="1.5" y="9" width="5.5" height="5.5" rx="1" fill="currentColor" fillOpacity="0.35" />
        <rect x="9" y="9" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (variant === 1) {
    return (
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="8" cy="8" r="2.2" fill="currentColor" />
      </svg>
    );
  }
  if (variant === 2) {
    return (
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M8 1.5L14 5v6l-6 3.5L2 11V5l6-3.5Z" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 12.5L8 3l6 9.5H2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function TrustMarquee() {
  const { label, slots } = siteContent.trust;

  const getWordmarkClass = (style: TrustSlot['markStyle']) => {
    switch (style) {
      case 'tracked':
        return 'text-[13px] font-semibold tracking-[0.14em]';
      case 'geometric':
        return 'text-[14.5px] font-semibold tracking-[-0.02em]';
      case 'serif':
        return 'text-[14px] font-medium tracking-[0.06em]';
      case 'mono':
        return 'text-[12.5px] font-medium tracking-[0.1em]';
    }
  };

  const renderSlot = (slot: TrustSlot, index: number, isDuplicate: boolean) => (
    <li
      key={`${isDuplicate ? 'dup' : 'main'}-${slot.id}`}
      aria-hidden={isDuplicate ? true : undefined}
      title={`${slot.label} (${slot.category})`}
      className="inline-flex items-center gap-2 shrink-0 h-[24px] px-1 bg-[var(--educentro-white)] text-[var(--educentro-slate)] whitespace-nowrap select-none"
    >
      <WordmarkGlyph index={index} />
      <span className={getWordmarkClass(slot.markStyle)}>{slot.label}</span>
    </li>
  );

  return (
    <div
      data-section="trust"
      data-box="hero-trust"
      aria-label="Placeholder institution showcase"
      className="relative z-10 w-full bg-[var(--educentro-white)] border-t border-[rgba(39,55,114,0.08)] h-[183.95px] max-[767.98px]:h-[137.05px] flex flex-col items-center justify-center"
    >
      <p
        data-box="trust-label"
        className="mt-0 mb-[28px] max-[767.98px]:mb-[18px] text-center text-[13.5px] font-medium leading-[19.84px] text-[var(--educentro-slate)] max-w-[540px] px-2 max-[767.98px]:max-w-[311.2px] max-[767.98px]:px-0 max-[767.98px]:text-[12.5px] max-[767.98px]:leading-[1.4]"
      >
        {label}
      </p>

      <div className="marquee-viewport educentro-inset relative h-[28.11px] overflow-hidden flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10"
          style={{
            background:
              'linear-gradient(90deg, var(--educentro-white) 0%, rgba(255,255,255,0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10"
          style={{
            background:
              'linear-gradient(270deg, var(--educentro-white) 0%, rgba(255,255,255,0) 100%)',
          }}
        />

        <ul className="educentro-marquee-track gap-[56px] m-0 p-0 list-none">
          {slots.map((slot, index) => renderSlot(slot, index, false))}
          {slots.map((slot, index) => renderSlot(slot, index, true))}
        </ul>
      </div>
    </div>
  );
}
