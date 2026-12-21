'use client';

import { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Clock,
  FileCode2,
  FileText,
  Mic,
  MonitorUp,
  PhoneOff,
  Terminal,
  Video,
} from 'lucide-react';
import { siteContent } from '@/data/siteContent';

function AvatarSilhouette({ variant }: { variant: 'learner' | 'mentor' }) {
  const isMentor = variant === 'mentor';
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      className="w-full h-full block"
      fill="none"
    >
      <rect width="120" height="120" fill={isMentor ? '#273772' : '#0b1220'} />
      <circle
        cx={isMentor ? '92' : '28'}
        cy="24"
        r="44"
        fill="#4bb3e1"
        fillOpacity="0.18"
      />
      <rect
        x="14"
        y="18"
        width="36"
        height="46"
        rx="3"
        stroke="#4bb3e1"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      {/* Head & shoulders editorial studio silhouette */}
      <circle
        cx="60"
        cy="46"
        r="17"
        fill={isMentor ? '#eef5fb' : '#4bb3e1'}
        fillOpacity={isMentor ? '0.88' : '0.82'}
      />
      <path
        d="M28 112C28 89 41 75 60 75C79 75 92 89 92 112H28Z"
        fill={isMentor ? '#4bb3e1' : '#2971b7'}
        fillOpacity="0.88"
      />
    </svg>
  );
}

export function NextGenSwitcher() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { kicker, tabs } = siteContent.nextGen;

  return (
    <section
      data-section="next-gen"
      aria-labelledby="nextgen-kicker"
      className="hr-band w-full bg-[var(--educentro-white)] min-[1000px]:h-[1148.4px] max-[999.98px]:min-[768px]:h-[1199.45px] max-[767.98px]:h-[1126.4px]"
    >
      <div className="educentro-row pt-[100px] max-[999.98px]:pt-[80px] max-[767.98px]:pt-[56px]">
        <div
          data-box="next-gen-head"
          className="w-full min-[1000px]:h-[321.6px]"
        >
          <h2
            id="nextgen-kicker"
            className="m-0 font-semibold text-[var(--educentro-slate)] text-[22px] leading-[31.2px] tracking-[-0.01em] max-[767.98px]:text-[19px] max-[767.98px]:leading-[26px] max-[767.98px]:text-center"
          >
            {kicker}
          </h2>

          <div className="mt-[40px] flex min-[1000px]:flex-row min-[1000px]:gap-[80px] max-[999.98px]:mt-[32px] max-[999.98px]:flex-col max-[999.98px]:items-center max-[999.98px]:gap-[16px] max-[767.98px]:mt-[24px] max-[767.98px]:gap-[12px]">
            {tabs.map((tab, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-box={`nextgen-card-${index}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`group relative text-left rounded-[16px] transition-all duration-200 focus-ring-blue cursor-pointer overflow-hidden min-[1000px]:w-[min(493px,calc(50%-40px))] min-[1000px]:h-[250px] min-[1000px]:p-7 min-[1000px]:flex min-[1000px]:flex-col min-[1000px]:justify-between max-[999.98px]:min-[768px]:w-[643.2px] max-[999.98px]:min-[768px]:max-w-full max-[999.98px]:min-[768px]:h-[82px] max-[999.98px]:min-[768px]:px-5 max-[999.98px]:min-[768px]:py-3 max-[767.98px]:w-[289.6px] max-[767.98px]:h-[64.7px] max-[767.98px]:px-4 max-[767.98px]:py-2 ${
                    isActive
                      ? 'bg-[var(--educentro-mist)] border border-[rgba(41,113,183,0.38)] shadow-[0_10px_28px_rgba(39,55,114,0.07)]'
                      : 'bg-[var(--educentro-white)] border border-[rgba(39,55,114,0.12)] hover:border-[rgba(41,113,183,0.32)] hover:bg-[var(--educentro-mist)]/45'
                  }`}
                >
                  <div>
                    <div className="hidden min-[1000px]:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--educentro-white)] border border-[rgba(39,55,114,0.14)] text-[11px] font-medium text-[var(--educentro-navy)] mb-3">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isActive
                            ? 'bg-[var(--educentro-blue)]'
                            : 'bg-[var(--educentro-slate)]'
                        }`}
                      />
                      <span>{tab.eyebrow}</span>
                    </div>

                    <h3
                      className={`m-0 font-medium transition-colors min-[1000px]:text-[30px] min-[1000px]:leading-[1.2] min-[1000px]:tracking-[-0.02em] max-[999.98px]:min-[768px]:text-[18px] max-[999.98px]:min-[768px]:leading-[1.3] max-[767.98px]:text-[15px] max-[767.98px]:leading-[1.25] ${
                        isActive
                          ? 'text-[var(--educentro-ink)]'
                          : 'text-[var(--educentro-slate)] group-hover:text-[var(--educentro-navy)]'
                      }`}
                    >
                      {tab.title}
                    </h3>
                    <p className="m-0 font-normal text-[var(--educentro-slate)] leading-[1.5] min-[1000px]:mt-3 min-[1000px]:text-[14.5px] max-[999.98px]:min-[768px]:mt-1 max-[999.98px]:min-[768px]:text-[13.5px] max-[999.98px]:min-[768px]:truncate max-[767.98px]:mt-0.5 max-[767.98px]:text-[12px] max-[767.98px]:truncate">
                      {tab.description}
                    </p>
                  </div>

                  <div className="hidden min-[1000px]:flex items-center justify-between pt-3 border-t border-[rgba(39,55,114,0.1)]">
                    <span
                      className={`inline-flex items-center gap-1 text-[13px] font-medium ${
                        isActive
                          ? 'text-[var(--educentro-blue)]'
                          : 'text-[var(--educentro-slate)]'
                      }`}
                    >
                      <span>{tab.linkLabel}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-[3px] rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-14 bg-[var(--educentro-blue)]'
                          : 'w-5 bg-[rgba(90,100,120,0.25)]'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 1135.2 x 578 Interactive Product Stage */}
        <div
          data-box="next-gen-stage"
          role="region"
          aria-live="polite"
          aria-label="Selected workspace preview"
          className="relative mt-[48px] max-[999.98px]:mt-[36px] max-[767.98px]:mt-[28px] w-full rounded-[16px] bg-[var(--educentro-mist)] border border-[rgba(39,55,114,0.14)] min-[1000px]:h-[578px] max-[999.98px]:min-[768px]:h-[560px] max-[767.98px]:h-[520px] overflow-hidden p-6 max-[767.98px]:p-3.5"
        >
          {/* Decorative Aurora & Monospace Crosshair Backdrop (SVG skipped by text contrast walker) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full"
            preserveAspectRatio="none"
            viewBox="0 0 1135 578"
            fill="none"
          >
            <defs>
              <radialGradient id="ng-glow-a" cx="52%" cy="8%" r="65%">
                <stop
                  offset="0%"
                  stopColor={activeIndex === 0 ? '#4bb3e1' : '#2971b7'}
                  stopOpacity="0.34"
                />
                <stop offset="60%" stopColor="#eef5fb" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#eef5fb" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="ng-glow-b" cx="15%" cy="88%" r="55%">
                <stop offset="0%" stopColor="#273772" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#eef5fb" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="1135" height="578" fill="url(#ng-glow-a)" />
            <rect width="1135" height="578" fill="url(#ng-glow-b)" />
            {/* Delicate arc of + crosshairs inspired by hr1-ascii */}
            <g fill="#273772" fillOpacity="0.16" fontFamily="monospace" fontSize="13">
              <text x="86" y="88">+   +   +   +   +   +</text>
              <text x="64" y="122">+   +   +   +   +   +   +</text>
              <text x="900" y="88">+   +   +   +   +</text>
              <text x="920" y="122">+   +   +   +</text>
            </g>
          </svg>

          {activeIndex === 0 ? (
            /* TAB 0: Cohort Studio — Dark IDE Workspace + Overlapping Floating Oral Check-in Card */
            <div className="relative z-10 w-full h-full flex items-center justify-end max-[767.98px]:flex-col max-[767.98px]:justify-between gap-3">
              {/* Back-Right Dark IDE Window */}
              <div className="w-full min-[1000px]:w-[860px] min-[1000px]:h-[504px] max-[999.98px]:h-[490px] max-[767.98px]:h-[320px] rounded-[14px] bg-[var(--educentro-ink)] border border-[rgba(75,179,225,0.28)] shadow-[var(--shadow-window)] flex flex-col overflow-hidden">
                {/* IDE Top Bar */}
                <div className="h-[46px] px-4 bg-[var(--educentro-navy)] border-b border-[rgba(238,245,251,0.12)] flex items-center justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--educentro-ink)] border border-[rgba(75,179,225,0.35)] text-[11px] font-medium text-[var(--educentro-sky)] whitespace-nowrap">
                      <Clock size={12} aria-hidden="true" />
                      <span>30 min</span>
                    </span>
                    <span className="hidden min-[768px]:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[rgba(11,18,32,0.55)] text-[12px] font-medium text-[var(--educentro-white)] truncate">
                      <FileCode2 size={13} aria-hidden="true" className="text-[var(--educentro-sky)]" />
                      <span>retry-worker.ts</span>
                    </span>
                    <span className="hidden min-[1000px]:inline text-[12px] text-[var(--educentro-mist)]">
                      Cohort Studio · Lab Sandbox
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden min-[768px]:inline-flex items-center px-2.5 py-1 rounded-full border border-[rgba(238,245,251,0.28)] text-[11px] font-medium text-[var(--educentro-mist)]">
                      End Lab
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--educentro-blue)] text-[11px] font-medium text-[var(--educentro-white)]">
                      Submit Lab
                    </span>
                  </div>
                </div>

                {/* IDE Code Body */}
                <div className="flex-1 grid min-[768px]:grid-cols-[180px_1fr] overflow-hidden">
                  <div className="hidden min-[768px]:flex flex-col justify-between border-r border-[rgba(238,245,251,0.1)] p-3.5 bg-[var(--educentro-ink)]">
                    <div className="space-y-1.5">
                      <p className="m-0 text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--educentro-sky)]">
                        Workspace Files
                      </p>
                      {[
                        { name: 'retry-worker.ts', active: true },
                        { name: 'backoff-policy.ts', active: false },
                        { name: 'worker.spec.ts', active: false },
                        { name: 'README.md', active: false },
                      ].map((f) => (
                        <div
                          key={f.name}
                          className={`px-2.5 py-1.5 rounded-[6px] text-[12px] font-normal flex items-center gap-2 ${
                            f.active
                              ? 'bg-[var(--educentro-navy)] text-[var(--educentro-white)] font-medium'
                              : 'text-[var(--educentro-mist)]'
                          }`}
                        >
                          <FileText size={12} aria-hidden="true" className="text-[var(--educentro-sky)] shrink-0" />
                          <span className="truncate">{f.name}</span>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-[8px] bg-[var(--educentro-navy)] p-2.5 border border-[rgba(75,179,225,0.22)]">
                      <p className="m-0 text-[10px] uppercase tracking-wider text-[var(--educentro-sky)] font-medium">
                        Placeholder Metric
                      </p>
                      <p className="mt-1 mb-0 text-[12px] font-medium text-[var(--educentro-white)]">
                        [6 / 6 Specs Passing]
                      </p>
                    </div>
                  </div>

                  <div className="p-4 max-[767.98px]:p-3 flex flex-col justify-between font-mono text-[12.5px] max-[767.98px]:text-[11px] leading-[1.65] bg-[var(--educentro-ink)] overflow-hidden">
                    <div className="space-y-0.5">
                      <div className="flex gap-3 text-[var(--educentro-mist)]">
                        <span className="text-[var(--educentro-sky)] select-none">01</span>
                        <span>
                          <span className="text-[var(--educentro-sky)]">export async function</span>{' '}
                          <span className="text-[var(--educentro-white)] font-semibold">dispatchCohortBatch</span>
                          (jobs: BatchJob[]) {'{'}
                        </span>
                      </div>
                      <div className="flex gap-3 text-[var(--educentro-mist)]">
                        <span className="text-[var(--educentro-sky)] select-none">02</span>
                        <span className="pl-4">
                          const queue = createBoundedQueue({'{'} concurrency: 4, jitterMs: 120 {'}'});
                        </span>
                      </div>
                      <div className="flex gap-3 bg-[var(--educentro-navy)] rounded-[4px] px-1 -mx-1 text-[var(--educentro-white)]">
                        <span className="text-[var(--educentro-sky)] select-none">03</span>
                        <span className="pl-4">
                          const results = await queue. settleWithCheckpoint(jobs);
                          <span className="educentro-caret" aria-hidden="true" />
                        </span>
                      </div>
                      <div className="flex gap-3 text-[var(--educentro-mist)] max-[767.98px]:hidden">
                        <span className="text-[var(--educentro-sky)] select-none">04</span>
                        <span className="pl-4">
                          return summarizeMasteryRubric(results, {'{'} strictIdempotency: true {'}'});
                        </span>
                      </div>
                      <div className="flex gap-3 text-[var(--educentro-mist)] max-[767.98px]:hidden">
                        <span className="text-[var(--educentro-sky)] select-none">05</span>
                        <span>{'}'}</span>
                      </div>
                    </div>

                    {/* Terminal Strip */}
                    <div className="mt-3 rounded-[8px] bg-[var(--educentro-navy)] border border-[rgba(75,179,225,0.22)] p-3 font-sans">
                      <div className="flex items-center justify-between text-[11px] text-[var(--educentro-sky)] font-medium mb-1">
                        <span className="inline-flex items-center gap-1.5">
                          <Terminal size={12} aria-hidden="true" />
                          <span>SANDBOX RUNNER (PLACEHOLDER)</span>
                        </span>
                        <span className="text-[var(--educentro-mist)]">142 ms</span>
                      </div>
                      <p className="m-0 text-[12px] text-[var(--educentro-white)] truncate">
                        ✓ Retry queue preserves ordering under simulated timeout burst
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Foreground-Left Floating Oral Check-in Card (Overlapping on Desktop/Tablet) */}
              <div className="min-[768px]:absolute min-[768px]:left-5 min-[768px]:bottom-6 min-[768px]:w-[292px] w-full rounded-[16px] bg-[var(--educentro-white)] border border-[rgba(39,55,114,0.16)] shadow-[var(--shadow-float)] p-4 max-[767.98px]:p-3 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--educentro-mist)] text-[11px] font-medium text-[var(--educentro-navy)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--educentro-blue)]" />
                    <span>Oral Checkpoint</span>
                  </span>
                  <span className="text-[11px] font-medium text-[var(--educentro-slate)]">
                    Step 2 / 3
                  </span>
                </div>

                <p className="m-0 text-[13px] max-[767.98px]:text-[12px] font-medium leading-[1.4] text-[var(--educentro-ink)]">
                  &ldquo;Why did you choose bounded jitter over fixed retry intervals here?&rdquo;
                </p>

                {/* Dual Square Media Tiles: Audio Waveform + Learner Camera */}
                <div className="max-[767.98px]:hidden grid grid-cols-2 gap-2.5">
                  <div className="h-[104px] rounded-[12px] bg-[var(--educentro-ink)] p-3 flex flex-col justify-between">
                    <span className="text-[10px] font-medium text-[var(--educentro-sky)]">
                      Mentor Voice
                    </span>
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-center gap-1 h-10"
                    >
                      {[35, 75, 55, 95, 65, 85, 45, 90, 60].map((pct, i) => (
                        <span
                          key={i}
                          className="educentro-wave-bar w-1.5 rounded-full bg-[var(--educentro-sky)]"
                          style={{
                            height: `${pct}%`,
                            animationDelay: `${i * 0.11}s`,
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="relative h-[104px] rounded-[12px] bg-[var(--educentro-navy)] overflow-hidden border border-[rgba(39,55,114,0.2)]">
                    <AvatarSilhouette variant="learner" />
                    <span className="absolute bottom-1.5 left-2 px-1.5 py-0.5 rounded bg-[var(--educentro-ink)] text-[10px] font-medium text-[var(--educentro-white)]">
                      Learner
                    </span>
                  </div>
                </div>

                {/* Voice Pill Status Bar */}
                <div className="h-[36px] px-3 rounded-full bg-[var(--educentro-mist)] border border-[rgba(39,55,114,0.12)] flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-[12px] font-medium text-[var(--educentro-navy)]">
                    <span className="w-2 h-2 rounded-full bg-[var(--educentro-blue)]" />
                    <span>Listening…</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-6 h-6 rounded-full bg-[var(--educentro-blue)] text-[var(--educentro-white)] inline-flex items-center justify-center">
                      <Mic size={12} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* TAB 1: Progress Review — Light Collaborative Lab Window + Shared Cursors + 2-Up Video PiP Dock */
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              <div className="w-full h-full rounded-[14px] bg-[var(--educentro-white)] border border-[rgba(39,55,114,0.16)] shadow-[var(--shadow-window)] flex flex-col overflow-hidden">
                {/* Collaborative Window Header */}
                <div className="h-[46px] px-4 bg-[var(--educentro-mist)] border-b border-[rgba(39,55,114,0.12)] flex items-center justify-between gap-3 shrink-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--educentro-blue)] shrink-0" />
                    <span className="text-[13px] font-semibold text-[var(--educentro-navy)] truncate">
                      Progress Review — Live Pair Walkthrough
                    </span>
                    <span className="hidden min-[768px]:inline-flex items-center px-2.5 py-0.5 rounded-full bg-[var(--educentro-white)] border border-[rgba(39,55,114,0.16)] text-[11px] font-medium text-[var(--educentro-ink)]">
                      MODULE: Distributed Queue
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--educentro-navy)] text-[var(--educentro-white)] text-[10px] font-semibold">
                      M
                    </span>
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--educentro-blue)] text-[var(--educentro-white)] text-[10px] font-semibold">
                      L
                    </span>
                  </div>
                </div>

                {/* Collaborative Body */}
                <div className="relative flex-1 grid min-[768px]:grid-cols-[210px_1fr] overflow-hidden">
                  {/* Left Sidebar */}
                  <div className="hidden min-[768px]:flex flex-col gap-4 border-r border-[rgba(39,55,114,0.1)] p-4 bg-[var(--educentro-mist)]/45">
                    <div>
                      <p className="m-0 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--educentro-slate)] mb-2">
                        Review Outline
                      </p>
                      <div className="space-y-1">
                        {[
                          { label: '1. Architecture Brief', active: true },
                          { label: '2. Edge-Case Replay', active: false },
                          { label: '3. Rubric Alignment', active: false },
                        ].map((s) => (
                          <div
                            key={s.label}
                            className={`px-2.5 py-1.5 rounded-[7px] text-[12.5px] ${
                              s.active
                                ? 'bg-[var(--educentro-white)] text-[var(--educentro-navy)] font-medium shadow-[0_1px_3px_rgba(11,18,32,0.06)]'
                                : 'text-[var(--educentro-slate)]'
                            }`}
                          >
                            {s.label}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Collaborative Brief & Prompt Composer */}
                  <div className="relative p-5 max-[767.98px]:p-3.5 flex flex-col justify-between bg-[var(--educentro-white)]">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[var(--educentro-mist)] text-[11px] font-medium text-[var(--educentro-blue)]">
                          README.md · Rubric Checkpoint
                        </span>
                        <span className="text-[11px] text-[var(--educentro-slate)]">
                          Synced live
                        </span>
                      </div>

                      <h4 className="mt-3 mb-1.5 text-[18px] max-[767.98px]:text-[15px] font-semibold text-[var(--educentro-navy)]">
                        Idempotent Batch Recovery Specification
                      </h4>
                      <p className="m-0 text-[13.5px] max-[767.98px]:text-[12px] leading-[1.55] text-[var(--educentro-slate)] max-w-[560px]">
                        Walk through how partial worker failures record checkpoint offsets without double-applying downstream ledger entries.
                      </p>

                      <div className="mt-4 grid min-[768px]:grid-cols-2 gap-2.5 max-w-[580px]">
                        {[
                          'Idempotency key scoped per batch item',
                          'Dead-letter threshold documented',
                        ].map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2 rounded-[8px] bg-[var(--educentro-mist)] px-3 py-2 text-[12px] font-medium text-[var(--educentro-ink)]"
                          >
                            <Check size={14} aria-hidden="true" className="text-[var(--educentro-blue)] shrink-0" />
                            <span className="truncate">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Collaborator Live Cursor Pills */}
                    <div
                      aria-hidden="true"
                      className="hidden min-[1000px]:inline-flex items-center gap-1 absolute top-[118px] right-[56px] px-2.5 py-1 rounded-full bg-[var(--educentro-blue)] text-[var(--educentro-white)] text-[11px] font-medium shadow-md"
                    >
                      <span>Mentor</span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="hidden min-[1000px]:inline-flex items-center gap-1 absolute top-[186px] right-[148px] px-2.5 py-1 rounded-full bg-[var(--educentro-navy)] text-[var(--educentro-white)] text-[11px] font-medium shadow-md"
                    >
                      <span>Learner</span>
                    </div>

                    {/* Bottom Ask / Plan Prompt Composer */}
                    <div className="ml-auto w-full min-[768px]:max-w-[440px] rounded-[12px] bg-[var(--educentro-mist)] border border-[rgba(39,55,114,0.16)] p-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="px-2 py-0.5 rounded-full bg-[var(--educentro-navy)] text-[var(--educentro-white)] text-[10.5px] font-medium shrink-0">
                          Plan
                        </span>
                        <span className="text-[12px] text-[var(--educentro-ink)] truncate">
                          Compare retry trace against rubric criterion 02…
                        </span>
                      </div>
                      <span className="w-7 h-7 rounded-full bg-[var(--educentro-blue)] text-[var(--educentro-white)] inline-flex items-center justify-center shrink-0">
                        <ArrowUp size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  {/* Floating Bottom-Left 2-Up Video PiP Dock */}
                  <div className="hidden min-[768px]:flex flex-col gap-2 absolute left-4 bottom-4 w-[238px] rounded-[14px] bg-[var(--educentro-white)] border border-[rgba(39,55,114,0.18)] shadow-[var(--shadow-float)] p-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="relative h-[86px] rounded-[9px] overflow-hidden bg-[var(--educentro-navy)]">
                        <AvatarSilhouette variant="mentor" />
                        <span className="absolute bottom-1 left-1.5 px-1.5 py-0.5 rounded bg-[var(--educentro-ink)] text-[9.5px] font-medium text-[var(--educentro-white)]">
                          Mentor
                        </span>
                      </div>
                      <div className="relative h-[86px] rounded-[9px] overflow-hidden bg-[var(--educentro-ink)]">
                        <AvatarSilhouette variant="learner" />
                        <span className="absolute bottom-1 left-1.5 px-1.5 py-0.5 rounded bg-[var(--educentro-ink)] text-[9.5px] font-medium text-[var(--educentro-white)]">
                          Learner
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-2 pt-0.5">
                      <span className="w-6 h-6 rounded-full bg-[var(--educentro-mist)] text-[var(--educentro-navy)] inline-flex items-center justify-center">
                        <Mic size={12} aria-hidden="true" />
                      </span>
                      <span className="w-6 h-6 rounded-full bg-[var(--educentro-mist)] text-[var(--educentro-navy)] inline-flex items-center justify-center">
                        <Video size={12} aria-hidden="true" />
                      </span>
                      <span className="w-6 h-6 rounded-full bg-[var(--educentro-mist)] text-[var(--educentro-navy)] inline-flex items-center justify-center">
                        <MonitorUp size={12} aria-hidden="true" />
                      </span>
                      <span className="w-6 h-6 rounded-full bg-[var(--educentro-navy)] text-[var(--educentro-white)] inline-flex items-center justify-center">
                        <PhoneOff size={11} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
