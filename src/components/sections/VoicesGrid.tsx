'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, X } from 'lucide-react';
import { siteContent, type VoiceStory } from '@/data/siteContent';

function EditorialPortraitBackdrop({ index }: { index: number }) {
  const glowX = [205, 72, 220, 88][index % 4];
  const glowY = [96, 118, 84, 110][index % 4];
  const accent = ['#4bb3e1', '#2971b7', '#4bb3e1', '#2971b7'][index % 4];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 275 470"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 w-full h-full"
      fill="none"
    >
      <defs>
        <radialGradient id={`voice-rim-${index}`} cx={`${(glowX / 275) * 100}%`} cy={`${(glowY / 470) * 100}%`} r="62%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.48" />
          <stop offset="55%" stopColor="#273772" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#0b1220" stopOpacity="1" />
        </radialGradient>
        <linearGradient id={`voice-scrim-${index}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1220" stopOpacity="0.2" />
          <stop offset="46%" stopColor="#0b1220" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#0b1220" stopOpacity="0.96" />
        </linearGradient>
      </defs>

      <rect width="275" height="470" fill={`url(#voice-rim-${index})`} />

      {/* Architectural studio window blinds / arch light geometry */}
      {index % 2 === 0 ? (
        <g opacity="0.16" fill="#eef5fb">
          <rect x="24" y="40" width="90" height="16" rx="2" transform="rotate(-8 24 40)" />
          <rect x="24" y="72" width="90" height="16" rx="2" transform="rotate(-8 24 72)" />
          <rect x="24" y="104" width="90" height="16" rx="2" transform="rotate(-8 24 104)" />
        </g>
      ) : (
        <circle cx="198" cy="126" r="84" stroke="#4bb3e1" strokeOpacity="0.2" strokeWidth="1.5" />
      )}

      {/* Natural Editorial Studio Portrait Silhouette (head, neck, tailored blazer & rim light) */}
      <g transform={`translate(${index % 2 === 0 ? 6 : -6}, 0)`}>
        {/* Blazer shoulders & lapels */}
        <path
          d="M34 360C38 286 76 254 138 254C200 254 238 286 242 360V470H34V360Z"
          fill="#131e3d"
        />
        <path
          d="M38 358C44 290 80 256 138 256C174 256 204 270 222 298"
          stroke="#4bb3e1"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Shirt V-collar */}
        <path d="M116 256L138 302L160 256" fill="#273772" fillOpacity="0.7" />
        {/* Neck */}
        <rect x="122" y="214" width="32" height="48" rx="12" fill="#1d2c59" />
        {/* Natural head & hair contour */}
        <ellipse cx="138" cy="166" rx="34" ry="42" fill="#273772" />
        <path
          d="M104 162C104 132 119 116 140 116C161 116 174 131 174 158C166 143 152 138 134 140C118 142 109 150 104 162Z"
          fill="#0b1220"
          fillOpacity="0.65"
        />
        <path
          d="M110 142C118 124 136 118 154 124C168 129 174 145 172 166"
          stroke="#4bb3e1"
          strokeOpacity="0.42"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Deep Ink bottom legibility scrim */}
      <rect width="275" height="470" fill={`url(#voice-scrim-${index})`} />
    </svg>
  );
}

export function VoicesGrid() {
  const [activeStory, setActiveStory] = useState<VoiceStory | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openStoryModal = (story: VoiceStory, triggerEl: HTMLButtonElement) => {
    triggerRef.current = triggerEl;
    setActiveStory(story);
  };

  const closeModal = () => {
    setActiveStory(null);
    const trigger = triggerRef.current;
    triggerRef.current = null;
    if (trigger) {
      requestAnimationFrame(() => trigger.focus());
    }
  };

  useEffect(() => {
    if (!activeStory) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeStory]);

  return (
    <section
      data-section="voices"
      aria-labelledby="voices-heading"
      className="hr-band bg-[var(--educentro-white)] min-[1000px]:h-[780.4px] max-[999.98px]:h-[664px] max-[767.98px]:h-[702.43px] pt-[100px] pb-[100px] max-[999.98px]:py-[64px] max-[767.98px]:py-[48px]"
    >
      <div className="educentro-row flex flex-col items-center">
        <h2
          id="voices-heading"
          className="m-0 text-center font-semibold text-[var(--educentro-ink)] text-[44px] leading-[62.4px] min-[1000px]:h-[62.4px] max-[999.98px]:text-[38px] max-[999.98px]:leading-[52px] max-[767.98px]:text-[26px] max-[767.98px]:leading-[34.71px] max-[767.98px]:max-w-[311.2px] tracking-[-0.025em]"
        >
          {siteContent.voices.heading}
        </h2>

        <div
          data-box="voices-row"
          className="w-full mt-[48px] max-[999.98px]:mt-[36px] max-[767.98px]:mt-[32px] min-[1000px]:grid min-[1000px]:grid-cols-4 min-[1000px]:gap-[12px] min-[1000px]:h-[470px] max-[999.98px]:flex max-[999.98px]:gap-[12px] max-[999.98px]:overflow-x-auto max-[999.98px]:snap-x max-[999.98px]:snap-mandatory max-[999.98px]:pb-2"
        >
          {siteContent.voices.cards.map((story, i) => (
            <article
              key={story.id}
              data-box={`voices-card-${i}`}
              className="group relative overflow-hidden rounded-[14px] p-[31px] bg-[var(--educentro-ink)] flex flex-col justify-between min-[1000px]:h-[470px] max-[999.98px]:min-w-[260px] max-[999.98px]:h-[390px] max-[767.98px]:min-w-[274px] max-[767.98px]:h-[430px] max-[999.98px]:snap-start border border-[rgba(39,55,114,0.35)] hover:border-[var(--educentro-sky)] hover:-translate-y-1 shadow-[0_14px_34px_rgba(11,18,32,0.16)] transition-all duration-200 ease-out"
            >
              <EditorialPortraitBackdrop index={i} />

              {/* Top-left Clean White Monochrome Placeholder Org Mark */}
              <div className="relative z-10 flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-xs bg-[var(--educentro-sky)] shrink-0"
                />
                <span className="text-[12px] font-semibold tracking-[0.12em] text-[var(--educentro-white)]">
                  {story.orgMark}
                </span>
              </div>

              {/* Bottom Editorial Pull-Quote + Glass/Dark Pill Watch Trigger */}
              <div className="relative z-10 mt-auto pt-8 flex flex-col gap-4">
                <div>
                  <blockquote className="m-0 text-[var(--educentro-white)] text-[15.5px] max-[999.98px]:text-[14.5px] leading-[1.45] font-medium">
                    {story.quote}
                  </blockquote>
                  <p className="mt-2.5 mb-0 text-[var(--educentro-mist)] text-[12.5px] font-normal">
                    {story.roleTitle}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={(e) => openStoryModal(story, e.currentTarget)}
                    className="focus-ring-sky inline-flex items-center gap-2 rounded-full border border-[rgba(75,179,225,0.55)] bg-[var(--educentro-ink)] text-[var(--educentro-white)] hover:bg-[var(--educentro-blue)] hover:border-[var(--educentro-blue)] px-4 h-[36px] text-[13px] font-medium cursor-pointer transition-colors duration-200"
                  >
                    <Play size={13} aria-hidden="true" className="text-[var(--educentro-sky)] group-hover:text-[var(--educentro-white)]" />
                    <span>{siteContent.voices.watchLabel}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeStory && (
        <div
          data-box="voices-modal-backdrop"
          className="fixed inset-0 z-[70] bg-[rgba(11,18,32,0.75)] flex items-center justify-center p-4 transition-opacity duration-200 ease-out"
          onClick={closeModal}
        >
          <div
            data-box="voices-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="voices-modal-title"
            className="w-full max-w-[560px] rounded-[16px] bg-[var(--educentro-white)] p-7 max-[767.98px]:p-5 shadow-[0_24px_60px_rgba(11,18,32,0.32)]"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block text-[11px] font-medium uppercase tracking-wider text-[var(--educentro-blue)] bg-[var(--educentro-mist)] px-2.5 py-1 rounded-full">
                  {activeStory.orgMark}
                </span>
                <h3
                  id="voices-modal-title"
                  className="mt-2.5 mb-0 text-[20px] font-semibold text-[var(--educentro-navy)] leading-[1.3]"
                >
                  {activeStory.modalTitle}
                </h3>
                <p className="mt-1 mb-0 text-[13px] text-[var(--educentro-slate)]">
                  {activeStory.modalSubtitle}
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close story dialog"
                onClick={closeModal}
                className="focus-ring-blue shrink-0 w-9 h-9 rounded-full bg-[var(--educentro-mist)] text-[var(--educentro-navy)] hover:bg-[var(--educentro-blue)] hover:text-[var(--educentro-white)] flex items-center justify-center border-0 cursor-pointer transition-colors duration-200"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </header>

            <div className="mt-5 rounded-[12px] bg-[var(--educentro-ink)] text-[var(--educentro-white)] p-6 flex flex-col items-center justify-center text-center min-h-[168px] border border-[rgba(75,179,225,0.28)]">
              <div className="w-12 h-12 rounded-full bg-[var(--educentro-blue)] text-[var(--educentro-white)] flex items-center justify-center mb-3">
                <Play size={20} aria-hidden="true" />
              </div>
              <p className="m-0 text-[14px] font-medium text-[var(--educentro-white)]">
                Placeholder Story Media Stage
              </p>
              <p className="mt-1 mb-0 text-[12px] text-[var(--educentro-mist)]">
                No external video stream loaded
              </p>
            </div>

            <div className="mt-5 rounded-[10px] bg-[var(--educentro-mist)] p-4">
              <p className="m-0 text-[14px] leading-[1.5] text-[var(--educentro-ink)]">
                {activeStory.modalTranscript}
              </p>
              <p className="mt-3 mb-0 text-[12px] font-light text-[var(--educentro-slate)]">
                {activeStory.modalNote}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
