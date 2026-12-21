'use client';

import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { siteContent } from '@/data/siteContent';

const DESKTOP_OFFSETS = [
  'min-[1000px]:translate-y-[44px]',
  'min-[1000px]:-translate-y-[46px]',
  'min-[1000px]:translate-y-[26px]',
  'min-[1000px]:translate-y-[38px]',
  'min-[1000px]:-translate-y-[42px]',
];

function PortraitNodeSvg({
  index,
  isAfter,
}: {
  index: number;
  isAfter: boolean;
}) {
  const bg = isAfter
    ? index % 2 === 0
      ? '#273772'
      : '#2971b7'
    : '#d8e1ec';
  const accent = isAfter ? '#4bb3e1' : '#8a95a8';
  const head = isAfter ? '#eef5fb' : '#5a6478';
  const coat = isAfter ? '#0b1220' : '#434c5e';

  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className="w-full h-full block" fill="none">
      <rect width="100" height="100" fill={bg} />
      <circle
        cx={24 + (index * 16) % 54}
        cy="24"
        r="34"
        fill={accent}
        fillOpacity={isAfter ? '0.32' : '0.25'}
      />
      <circle cx="50" cy="39" r="15.5" fill={head} />
      <path d="M21 98C21 75 33 63 50 63C67 63 79 75 79 98H21Z" fill={coat} />
    </svg>
  );
}

function LandscapeBackdropSvg({ isAfter }: { isAfter: boolean }) {
  if (!isAfter) {
    // Desaturated monochrome barren ridge landscape
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1135 536"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
        fill="none"
      >
        <rect width="1135" height="536" fill="#eef5fb" />
        <path
          d="M0 320L190 258L380 302L590 226L820 294L1010 242L1135 278V536H0V320Z"
          fill="#dce5f0"
        />
        <path
          d="M0 392C210 356 410 416 640 374C845 336 995 376 1135 358V536H0V392Z"
          fill="#cbd6e4"
        />
        <path
          d="M0 456C290 432 610 478 1135 438V536H0V456Z"
          fill="#b8c5d6"
        />
        {/* Disconnected dashed workflow lines */}
        <path
          d="M140 290L345 190M365 195L565 280M585 280L800 285M820 270L995 190"
          stroke="#5a6478"
          strokeOpacity="0.28"
          strokeWidth="1.5"
          strokeDasharray="5 6"
        />
      </svg>
    );
  }

  // Luminous EduCentro alpine valley & glowing horizon painting
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1135 536"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 w-full h-full"
      fill="none"
    >
      <defs>
        <linearGradient id="after-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1220" />
          <stop offset="56%" stopColor="#273772" />
          <stop offset="100%" stopColor="#2971b7" />
        </linearGradient>
        <radialGradient id="after-sun" cx="54%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#4bb3e1" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#4bb3e1" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1135" height="536" fill="url(#after-sky)" />
      <rect width="1135" height="536" fill="url(#after-sun)" />
      {/* Distant alpine peaks */}
      <path
        d="M0 314L175 216L340 286L558 178L768 276L955 196L1135 268V536H0V314Z"
        fill="#273772"
      />
      <path
        d="M0 378C230 326 440 398 670 344C880 296 1015 344 1135 328V536H0V378Z"
        fill="#1b2a59"
      />
      <path
        d="M0 444C280 408 620 462 1135 418V536H0V444Z"
        fill="#0b1220"
      />
      {/* Connected luminous studio network arc */}
      <path
        d="M140 290C240 215 290 195 355 195C440 195 495 275 570 275C655 275 725 285 805 280C885 275 940 220 995 190"
        stroke="#4bb3e1"
        strokeOpacity="0.55"
        strokeWidth="1.75"
      />
    </svg>
  );
}

export function BeforeAfterSlider() {
  const [value, setValue] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const roles = siteContent.beforeAfter.roles;

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.round(Math.min(90, Math.max(10, pct)));
    setValue(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const renderScene = (mode: 'before' | 'after') => {
    const isAfter = mode === 'after';

    return (
      <div className="relative h-full w-full flex flex-col justify-between p-6 max-[999.98px]:p-4 max-[767.98px]:p-3">
        <LandscapeBackdropSvg isAfter={isAfter} />

        {/* Top Scene Label Pill */}
        <div className={`relative z-10 flex ${isAfter ? 'justify-end' : 'justify-start'}`}>
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-[11.5px] font-medium tracking-wide ${
              isAfter
                ? 'bg-[var(--educentro-ink)] text-[var(--educentro-sky)] border border-[rgba(75,179,225,0.45)]'
                : 'bg-[var(--educentro-white)] text-[var(--educentro-slate)] border border-[rgba(90,100,120,0.28)]'
            }`}
          >
            {isAfter ? siteContent.beforeAfter.afterLabel : siteContent.beforeAfter.beforeLabel}
          </span>
        </div>

        {/* 5 Staggered Portrait Constellation Nodes */}
        <div className="relative z-10 grid grid-cols-5 max-[767.98px]:flex max-[767.98px]:flex-wrap max-[767.98px]:justify-center gap-3 max-[999.98px]:gap-2 max-[767.98px]:gap-1.5 items-center justify-items-center my-auto">
          {roles.map((role, index) => {
            const avatarDim = role.featured
              ? 'min-[1000px]:w-[108px] min-[1000px]:h-[108px] w-[52px] h-[52px] max-[767.98px]:w-[34px] max-[767.98px]:h-[34px]'
              : 'min-[1000px]:w-[96px] min-[1000px]:h-[96px] w-[46px] h-[46px] max-[767.98px]:w-[30px] max-[767.98px]:h-[30px]';

            return (
              <div
                key={`${mode}-${role.id}`}
                className={`${DESKTOP_OFFSETS[index]} w-full min-[1000px]:w-[183.41px] max-[767.98px]:w-[calc(50%-4px)] flex flex-col items-center text-center gap-2 max-[767.98px]:gap-1 overflow-hidden`}
              >
                {/* Circular Studio Portrait */}
                <div
                  className={`${avatarDim} rounded-full overflow-hidden shrink-0 border-[3px] shadow-[0_10px_26px_rgba(11,18,32,0.22)] ${
                    isAfter
                      ? 'border-[var(--educentro-sky)]'
                      : 'border-[var(--educentro-white)]'
                  }`}
                >
                  <PortraitNodeSvg index={index} isAfter={isAfter} />
                </div>

                {/* Role Pill / Featured Quote Card */}
                <div
                  className={`w-full rounded-[10px] px-2.5 py-2 max-[767.98px]:px-1.5 max-[767.98px]:py-1 overflow-hidden shadow-sm ${
                    isAfter
                      ? role.featured
                        ? 'bg-[var(--educentro-white)] text-[var(--educentro-ink)] border border-[rgba(75,179,225,0.5)]'
                        : 'bg-[var(--educentro-ink)] text-[var(--educentro-white)] border border-[rgba(75,179,225,0.35)]'
                      : role.featured
                        ? 'bg-[var(--educentro-ink)] text-[var(--educentro-white)]'
                        : 'bg-[var(--educentro-white)] text-[var(--educentro-ink)] border border-[rgba(90,100,120,0.25)]'
                  }`}
                >
                  <p
                    className={`m-0 text-[12px] max-[999.98px]:text-[11px] max-[767.98px]:text-[10px] font-semibold leading-tight truncate ${
                      isAfter
                        ? role.featured
                          ? 'text-[var(--educentro-navy)]'
                          : 'text-[var(--educentro-white)]'
                        : role.featured
                          ? 'text-[var(--educentro-white)]'
                          : 'text-[var(--educentro-ink)]'
                    }`}
                  >
                    {role.title}
                  </p>
                  <p
                    className={`mt-1 mb-0 text-[11px] max-[999.98px]:text-[10px] max-[767.98px]:hidden leading-[1.35] ${
                      isAfter
                        ? role.featured
                          ? 'text-[var(--educentro-slate)]'
                          : 'text-[var(--educentro-mist)]'
                        : role.featured
                          ? 'text-[var(--educentro-mist)]'
                          : 'text-[var(--educentro-slate)]'
                    }`}
                  >
                    {isAfter ? role.afterQuote : role.beforeQuote}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Caption Pill */}
        <div className="relative z-10 flex justify-center">
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-medium ${
              isAfter
                ? 'bg-[var(--educentro-ink)] text-[var(--educentro-mist)]'
                : 'bg-[var(--educentro-white)] text-[var(--educentro-slate)]'
            }`}
          >
            {isAfter
              ? 'Placeholder roles · Live competency studio'
              : 'Placeholder roles · Fragmented course files'}
          </span>
        </div>
      </div>
    );
  };

  return (
    <section
      data-section="before-after"
      aria-labelledby="ba-heading"
      className="hr-band bg-[var(--educentro-white)] min-[1000px]:h-[846.84px] max-[999.98px]:h-[561.13px] max-[767.98px]:h-[629.43px] pt-[100px] pb-[100px] max-[999.98px]:py-[64px] max-[767.98px]:py-[48px]"
    >
      <div className="educentro-row flex flex-col items-center">
        <h2
          id="ba-heading"
          className="m-0 text-center font-semibold text-[var(--educentro-ink)] text-[44px] leading-[62.4px] min-[1000px]:max-w-[900px] min-[1000px]:h-[62.4px] max-[999.98px]:text-[36px] max-[999.98px]:leading-[52px] max-[767.98px]:text-[26px] max-[767.98px]:leading-[34.71px] max-[767.98px]:max-w-[311.2px] tracking-[-0.025em]"
        >
          {siteContent.beforeAfter.heading}
        </h2>

        <div
          ref={stageRef}
          data-box="ba-stage"
          className="relative overflow-hidden w-full max-w-[1135px] min-[1000px]:h-[536.44px] max-[999.98px]:h-[340px] max-[767.98px]:h-[390px] mt-[48px] max-[999.98px]:mt-[36px] max-[767.98px]:mt-[32px] rounded-[16px] border border-[rgba(39,55,114,0.18)] shadow-[0_18px_46px_rgba(11,18,32,0.1)] select-none"
        >
          {/* Base Layer: After (Vibrant EduCentro Alpine Valley) */}
          <div
            data-box="ba-after"
            aria-hidden="true"
            className="isolate z-0 absolute inset-0 bg-[var(--educentro-navy)]"
          >
            {renderScene('after')}
          </div>

          {/* Clipped Layer: Before (Desaturated Monochrome Contour Hills) */}
          <div
            data-box="ba-before"
            aria-hidden="true"
            className={`isolate z-[5] absolute inset-0 bg-[var(--educentro-mist)] ${
              isDragging ? '' : 'transition-[clip-path] duration-150 ease-out'
            }`}
            style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
          >
            {renderScene('before')}
          </div>

          {/* Crisp White Vertical Divider Line + 33.3px White Circular Knob */}
          <div
            data-box="ba-divider"
            className="absolute top-0 bottom-0 z-10 pointer-events-none"
            style={{ left: `${value}%` }}
          >
            <div className="w-[2px] h-full -translate-x-1/2 bg-[var(--educentro-white)] shadow-[0_0_10px_rgba(11,18,32,0.35)]" />
            <div
              data-box="ba-handle"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`pointer-events-auto cursor-ew-resize absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-[33.3px] h-[33.3px] rounded-full bg-[var(--educentro-white)] hover:scale-[1.08] text-[var(--educentro-navy)] border border-[rgba(39,55,114,0.22)] shadow-[0_6px_20px_rgba(11,18,32,0.32)] flex items-center justify-center transition-transform duration-150 ${
                isFocused ? 'outline-2 outline-offset-2 outline-[var(--educentro-sky)]' : ''
              }`}
            >
              <MoveHorizontal size={16} aria-hidden="true" />
            </div>
          </div>

          {/* Accessible Range Input spanning stage */}
          <input
            type="range"
            min={10}
            max={90}
            step={2}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label={siteContent.beforeAfter.sliderAriaLabel}
            aria-valuemin={10}
            aria-valuemax={90}
            aria-valuenow={value}
            className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize m-0"
          />
        </div>
      </div>
    </section>
  );
}
