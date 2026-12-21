'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowUp,
  Award,
  FileCode2,
  FileText,
  FolderOpen,
  Paperclip,
  ShieldCheck,
} from 'lucide-react';
import { siteContent } from '@/data/siteContent';

export function BuildAccordion() {
  const [activeStep, setActiveStep] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const manualLockUntilRef = useRef<number>(0);
  const lockedScrollStepRef = useRef<number | null>(null);

  const steps = siteContent.build.steps;

  const computeScrollMetrics = () => {
    const el = sectionRef.current;
    if (!el) return { progress: 0, stepIndex: 0 };
    const rect = el.getBoundingClientRect();
    const runway = Math.max(1, el.offsetHeight - window.innerHeight * 0.75);
    const raw = (96 - rect.top) / runway;
    const progress = Math.min(1, Math.max(0, raw));
    const stepIndex = Math.min(steps.length - 1, Math.floor(progress * steps.length));
    return { progress, stepIndex };
  };

  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth < 1000) return;
      const { progress, stepIndex } = computeScrollMetrics();
      setScrollProgress(progress);

      if (stepIndex !== lockedScrollStepRef.current) {
        lockedScrollStepRef.current = null;
      }

      if (Date.now() < manualLockUntilRef.current && lockedScrollStepRef.current !== null) {
        return;
      }

      lockedScrollStepRef.current = null;
      setActiveStep((prev) => (prev === stepIndex ? prev : stepIndex));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [steps.length]);

  const handleSelectStep = (index: number) => {
    const { stepIndex } = computeScrollMetrics();
    manualLockUntilRef.current = Date.now() + 1000;
    lockedScrollStepRef.current = stepIndex;
    setActiveStep(index);
  };

  return (
    <section
      ref={sectionRef}
      data-section="build"
      aria-labelledby="build-heading"
      className="hr-band bg-[var(--educentro-white)] min-[1000px]:h-[2495.4px] max-[999.98px]:min-[768px]:h-[1215.54px] max-[767.98px]:h-[945.04px]"
    >
      <div
        data-box="build-pin"
        className="educentro-row min-[1000px]:sticky min-[1000px]:top-[96px] min-[1000px]:h-[655.4px] pt-[56px] pb-[56px] max-[999.98px]:py-[72px] max-[767.98px]:py-[48px] flex flex-col justify-between"
      >
        <h2
          id="build-heading"
          className="m-0 font-semibold text-[var(--educentro-ink)] text-[44px] leading-[62.4px] min-[1000px]:w-[844.33px] min-[1000px]:h-[62.4px] max-[999.98px]:text-[38px] max-[999.98px]:leading-[52px] max-[999.98px]:max-w-[440px] max-[767.98px]:text-[26px] max-[767.98px]:leading-[34.71px] max-[767.98px]:max-w-[311.2px] tracking-[-0.025em]"
        >
          {siteContent.build.heading}
        </h2>

        <div className="mt-[44px] max-[999.98px]:mt-[36px] max-[767.98px]:mt-[28px] grid grid-cols-1 min-[1000px]:grid-cols-[430px_1fr] gap-[48px] min-[1000px]:gap-[60px] items-start">
          {/* Left 4-Step Editorial Scrollytelling Accordion */}
          <div data-box="build-steps" className="w-full min-[1000px]:w-[430px] flex flex-col">
            {steps.map((step, i) => {
              const isActive = activeStep === i;
              const stepProgress = isActive
                ? Math.max(38, Math.round(((scrollProgress * 4 - i) || 0.68) * 100))
                : 0;
              const barWidth = isActive ? Math.min(100, Math.max(38, stepProgress)) : 0;

              return (
                <div
                  key={step.id}
                  data-box={`build-step-${i}`}
                  className={`border-b border-[rgba(39,55,114,0.14)] transition-[height,min-height] duration-[240ms] ease-out overflow-hidden ${
                    isActive
                      ? 'min-[1000px]:h-[121.75px] py-3'
                      : 'min-[1000px]:h-[54px] py-3'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-pressed={isActive}
                    onClick={() => handleSelectStep(i)}
                    className="focus-ring-blue group w-full text-left flex flex-col gap-2 cursor-pointer bg-transparent border-0 p-0 min-[1000px]:min-h-[29.75px]"
                  >
                    <span
                      className={`block text-[19px] max-[767.98px]:text-[16px] leading-[1.3] font-medium whitespace-nowrap overflow-hidden text-ellipsis transition-colors duration-200 ${
                        isActive
                          ? 'text-[var(--educentro-ink)]'
                          : 'text-[var(--educentro-slate)] group-hover:text-[var(--educentro-blue)]'
                      }`}
                    >
                      {step.title}
                    </span>
                    <span
                      className="block w-full h-[2px] rounded-full bg-[rgba(39,55,114,0.12)] overflow-hidden"
                      aria-hidden="true"
                    >
                      <span
                        className="block h-full rounded-full bg-[var(--educentro-blue)] transition-[width] duration-300 ease-linear"
                        style={{ width: `${barWidth}%` }}
                      />
                    </span>
                  </button>

                  {isActive && (
                    <p className="mt-2.5 mb-0 text-[14.5px] max-[767.98px]:text-[13.5px] leading-[1.48] text-[var(--educentro-slate)] font-normal">
                      {step.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Aurora-Textured Stage with 4 Distinct High-Craft UI Mockups */}
          <div
            data-box="build-stage"
            aria-live="polite"
            className="relative w-full min-[1000px]:h-[480px] max-[999.98px]:h-[380px] max-[767.98px]:h-[290px] rounded-[16px] bg-[var(--educentro-mist)] border border-[rgba(39,55,114,0.14)] overflow-hidden p-6 max-[767.98px]:p-3.5 flex items-center justify-center"
          >
            {/* Aurora Wash + Subtle Monospace Hex Matrix Texture inside SVG */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full"
              preserveAspectRatio="none"
              viewBox="0 0 645 480"
              fill="none"
            >
              <defs>
                <radialGradient id="build-aurora-1" cx="82%" cy="16%" r="64%">
                  <stop offset="0%" stopColor="#4bb3e1" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#eef5fb" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="build-aurora-2" cx="14%" cy="86%" r="58%">
                  <stop offset="0%" stopColor="#2971b7" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#eef5fb" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="645" height="480" fill="url(#build-aurora-1)" />
              <rect width="645" height="480" fill="url(#build-aurora-2)" />
              <g fill="#273772" fillOpacity="0.09" fontFamily="monospace" fontSize="10.5">
                <text x="20" y="28">0x4f9a  c2e1  88b0  19d4  7a3c  f012  e4b8</text>
                <text x="20" y="46">b71e  309d  a45f  62c8  0d91  55e3  91a0</text>
                <text x="410" y="446">c812  4e0a  99f1  3b7d  e024</text>
                <text x="410" y="464">71d3  08c4  5a2e  f910  14b6</text>
              </g>
            </svg>

            {activeStep === 0 && (
              /* STEP 0: Cropped Light-Mode Multi-Tab IDE anchored bottom-right */
              <div className="relative z-10 ml-auto mt-auto w-[96%] h-[92%] rounded-tl-[14px] rounded-br-[10px] bg-[var(--educentro-white)] border border-[rgba(39,55,114,0.18)] shadow-[var(--shadow-window)] flex flex-col overflow-hidden">
                <div className="h-[38px] px-3 bg-[var(--educentro-mist)] border-b border-[rgba(39,55,114,0.12)] flex items-center gap-1.5 text-[11.5px] shrink-0">
                  {[
                    { tab: 'Editor', active: true },
                    { tab: 'Diff', active: false },
                    { tab: 'Preview', active: false },
                    { tab: 'Terminal', active: false },
                  ].map((t) => (
                    <span
                      key={t.tab}
                      className={`px-2.5 py-1 rounded-[6px] font-medium ${
                        t.active
                          ? 'bg-[var(--educentro-white)] text-[var(--educentro-navy)] shadow-[0_1px_2px_rgba(11,18,32,0.06)]'
                          : 'text-[var(--educentro-slate)]'
                      }`}
                    >
                      {t.tab}
                    </span>
                  ))}
                </div>

                <div className="flex-1 grid min-[768px]:grid-cols-[168px_1fr] overflow-hidden">
                  <div className="hidden min-[768px]:flex flex-col gap-1 border-r border-[rgba(39,55,114,0.1)] p-3 bg-[var(--educentro-mist)]/35">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--educentro-slate)] mb-1">
                      EXPLORER
                    </span>
                    <div className="flex items-center gap-1.5 text-[12px] text-[var(--educentro-navy)] font-medium py-0.5">
                      <FolderOpen size={13} aria-hidden="true" className="text-[var(--educentro-blue)]" />
                      <span>curriculum/src</span>
                    </div>
                    <div className="pl-3 space-y-1 text-[11.5px]">
                      <div className="flex items-center gap-1.5 text-[var(--educentro-slate)] py-0.5">
                        <FileCode2 size={12} aria-hidden="true" />
                        <span className="truncate">module-runner.ts</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[var(--educentro-slate)] py-0.5">
                        <FileCode2 size={12} aria-hidden="true" />
                        <span className="truncate">lab.config.ts</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2 py-1 rounded-[5px] bg-[var(--educentro-mist)] text-[var(--educentro-navy)] font-medium">
                        <FileText size={12} aria-hidden="true" className="text-[var(--educentro-blue)]" />
                        <span>PLAN.md</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 max-[767.98px]:p-3 flex flex-col justify-between bg-[var(--educentro-white)] overflow-hidden">
                    <div>
                      <span className="inline-block text-[10.5px] font-mono text-[var(--educentro-blue)] bg-[var(--educentro-mist)] px-2 py-0.5 rounded">
                        PLAN.md · Architectural Brief
                      </span>
                      <p className="mt-2.5 mb-1.5 text-[15px] max-[767.98px]:text-[13.5px] font-semibold text-[var(--educentro-ink)]">
                        # Cohort Streaming Aggregator
                        <span className="educentro-caret" aria-hidden="true" />
                      </p>
                      <p className="m-0 text-[12.5px] max-[767.98px]:text-[11.5px] leading-[1.55] text-[var(--educentro-slate)]">
                        Partition incoming lab events by learner session ID and flush deterministic rubric snapshots every 500ms.
                      </p>
                    </div>

                    <div className="rounded-[8px] bg-[var(--educentro-mist)] p-2.5 text-[11.5px] font-mono text-[var(--educentro-navy)] truncate">
                      1. Partition stream → 2. Validate schema → 3. Commit snapshot
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeStep === 1 && (
              /* STEP 1: Centered Floating AI Prompt Composer Card (MUST contain "Active Lab Queue") */
              <div className="relative z-10 w-full max-w-[490px] rounded-[16px] bg-[var(--educentro-white)] border border-[rgba(39,55,114,0.16)] shadow-[var(--shadow-window)] overflow-hidden">
                <div className="px-4 py-2.5 bg-[var(--educentro-mist)] border-b border-[rgba(39,55,114,0.1)] flex items-center justify-between text-[11.5px]">
                  <span className="font-medium text-[var(--educentro-navy)]">
                    Sending to: <strong>Active Lab Queue</strong>
                  </span>
                  <span className="text-[var(--educentro-slate)]">3 files scoped</span>
                </div>

                <div className="p-5 max-[767.98px]:p-3.5 space-y-4">
                  <p className="m-0 text-[14px] max-[767.98px]:text-[12.5px] leading-[1.55] text-[var(--educentro-ink)]">
                    <span className="inline-block px-1.5 py-0.5 rounded bg-[var(--educentro-mist)] text-[var(--educentro-blue)] font-mono text-[12.5px] font-medium mr-1">
                      @retry-worker
                    </span>
                    Outline edge cases when two mentor checkpoints arrive out of order, then draft unit assertions before editing implementation.
                  </p>

                  <div className="pt-3 border-t border-[rgba(39,55,114,0.1)] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[var(--educentro-navy)] text-[var(--educentro-white)] text-[11px] font-medium">
                        Plan ▾
                      </span>
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--educentro-mist)] text-[var(--educentro-slate)]">
                        <Paperclip size={13} aria-hidden="true" />
                      </span>
                      <span className="hidden min-[768px]:inline text-[11.5px] font-medium text-[var(--educentro-slate)]">
                        Lab Assistant · Reasoning Trace On
                      </span>
                    </div>

                    <span className="w-8 h-8 rounded-full bg-[var(--educentro-blue)] text-[var(--educentro-white)] inline-flex items-center justify-center shadow-sm">
                      <ArrowUp size={15} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeStep === 2 && (
              /* STEP 2: Two-Plane Browser Window + Overlapping Dark Webcam Card */
              <div className="relative z-10 w-full h-full flex items-center justify-end">
                {/* Back-Right Browser Window */}
                <div className="w-[90%] max-[767.98px]:w-full h-[86%] max-[767.98px]:h-full rounded-[13px] bg-[var(--educentro-white)] border border-[rgba(39,55,114,0.18)] shadow-[var(--shadow-window)] flex flex-col overflow-hidden">
                  <div className="h-[36px] px-3 bg-[var(--educentro-mist)] border-b border-[rgba(39,55,114,0.12)] flex items-center gap-2 shrink-0">
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-[rgba(90,100,120,0.35)]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[rgba(90,100,120,0.35)]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[rgba(90,100,120,0.35)]" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[var(--educentro-white)] text-[11px] font-medium text-[var(--educentro-navy)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--educentro-blue)]" />
                      <span>Cohort Lab Session</span>
                    </span>
                    <span className="hidden min-[768px]:inline text-[11px] text-[var(--educentro-slate)] truncate">
                      External Paste Monitor
                    </span>
                  </div>

                  <div className="p-4 max-[767.98px]:p-3 flex-1 flex flex-col justify-between">
                    <div className="rounded-[10px] bg-[var(--educentro-navy)] text-[var(--educentro-white)] px-3.5 py-2.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-[12px] font-medium">
                        <AlertTriangle size={14} aria-hidden="true" className="text-[var(--educentro-sky)] shrink-0" />
                        <span>Unverified external overlay detected (Placeholder)</span>
                      </span>
                      <span className="hidden min-[768px]:inline px-2 py-0.5 rounded-full bg-[var(--educentro-ink)] text-[10px] text-[var(--educentro-sky)]">
                        Logged
                      </span>
                    </div>

                    <div className="ml-auto w-full min-[768px]:w-[68%] space-y-2">
                      <div className="rounded-[8px] bg-[var(--educentro-mist)] p-2.5 text-[12px] text-[var(--educentro-ink)]">
                        <strong className="text-[var(--educentro-navy)]">14:08:22</strong> · 42-line block pasted without prior edit history
                      </div>
                      <div className="rounded-[8px] bg-[var(--educentro-mist)] p-2.5 text-[12px] text-[var(--educentro-slate)] max-[767.98px]:hidden">
                        Follow-up oral verification prompt queued automatically
                      </div>
                    </div>
                  </div>
                </div>

                {/* Front-Left Overlapping Webcam Frame */}
                <div className="hidden min-[768px]:flex flex-col justify-between absolute left-1 bottom-2 w-[176px] h-[142px] rounded-[14px] bg-[var(--educentro-ink)] border-2 border-[var(--educentro-white)] shadow-[var(--shadow-float)] overflow-hidden p-2.5">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 160 120"
                    className="absolute inset-0 w-full h-full"
                    fill="none"
                  >
                    <circle cx="80" cy="46" r="18" fill="#4bb3e1" fillOpacity="0.82" />
                    <path d="M42 118C42 92 58 78 80 78C102 78 118 92 118 118H42Z" fill="#2971b7" />
                  </svg>
                  <span className="relative z-10 self-start px-2 py-0.5 rounded-full bg-[var(--educentro-navy)] text-[10px] font-medium text-[var(--educentro-sky)]">
                    LIVE VERIFY
                  </span>
                  <span className="relative z-10 self-start px-2 py-0.5 rounded bg-[var(--educentro-ink)] text-[10.5px] font-medium text-[var(--educentro-white)]">
                    Session Replay
                  </span>
                </div>
              </div>
            )}

            {activeStep === 3 && (
              /* STEP 3: Top Circular Standards Badges + Weighted Competency Scorecard */
              <div className="relative z-10 w-full max-w-[510px] flex flex-col gap-3">
                <div className="hidden min-[768px]:flex items-center justify-center gap-3">
                  {['RUBRIC STD', 'PRIVACY GUARD', 'AUDIT READY'].map((seal) => (
                    <div
                      key={seal}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--educentro-white)] border border-[rgba(39,55,114,0.16)] shadow-sm text-[10.5px] font-semibold tracking-wider text-[var(--educentro-navy)]"
                    >
                      <ShieldCheck size={13} aria-hidden="true" className="text-[var(--educentro-blue)]" />
                      <span>{seal}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-[14px] bg-[var(--educentro-white)] border border-[rgba(39,55,114,0.16)] shadow-[var(--shadow-window)] p-5 max-[767.98px]:p-3.5">
                  <div className="flex items-start justify-between gap-3 pb-3 border-b border-[rgba(39,55,114,0.1)]">
                    <div>
                      <p className="m-0 text-[15px] font-semibold text-[var(--educentro-navy)]">
                        Overall Rubric Summary
                      </p>
                      <p className="mt-0.5 mb-0 text-[12px] text-[var(--educentro-slate)]">
                        Placeholder weighting across 4 core competencies
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--educentro-navy)] text-[var(--educentro-white)] text-[12px] font-semibold shrink-0">
                      <Award size={13} aria-hidden="true" className="text-[var(--educentro-sky)]" />
                      <span>[Score / 5]</span>
                    </span>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    {[
                      { label: 'Problem Decomposition', filled: 4 },
                      { label: 'System & Code Quality', filled: 5 },
                      { label: 'Edge-Case Verification', filled: 4 },
                      { label: 'Tool & Prompt Fluency', filled: 4 },
                    ].map((row) => (
                      <div key={row.label} className="flex items-center justify-between gap-3">
                        <span className="text-[12.5px] max-[767.98px]:text-[11.5px] font-medium text-[var(--educentro-ink)] truncate">
                          {row.label}
                        </span>
                        <div
                          aria-hidden="true"
                          className="flex items-center gap-1 shrink-0"
                        >
                          {[1, 2, 3, 4, 5].map((seg) => (
                            <span
                              key={seg}
                              className={`w-6 max-[767.98px]:w-4 h-2 rounded-full ${
                                seg <= row.filled
                                  ? 'bg-[var(--educentro-blue)]'
                                  : 'bg-[var(--educentro-mist)]'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
