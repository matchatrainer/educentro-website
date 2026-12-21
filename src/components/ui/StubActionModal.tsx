'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, X } from 'lucide-react';
import { siteContent, type StubActionKind } from '@/data/siteContent';

export interface StubActionModalProps {
  kind: StubActionKind | null;
  onClose: () => void;
}

type StubStatus = 'idle' | 'empty' | 'loading' | 'error' | 'submitted';

export function StubActionModal({ kind, onClose }: StubActionModalProps) {
  const [email, setEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [status, setStatus] = useState<StubStatus>('idle');

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isOpen = kind !== null;

  const resetAndClose = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setEmail('');
    setInstitution('');
    setStatus('idle');
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusFrame = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        resetAndClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      const prevEl = previousFocusRef.current;
      previousFocusRef.current = null;
      if (prevEl && typeof prevEl.focus === 'function') {
        requestAnimationFrame(() => prevEl.focus());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (!kind) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'loading') return;

    if (!email.trim()) {
      setStatus('empty');
      return;
    }

    setStatus('loading');
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      if (kind === 'login') {
        setStatus('error');
      } else {
        setStatus('submitted');
      }
    }, 350);
  };

  const handleTriggerSimulatedError = () => {
    if (status === 'loading') return;
    setStatus('error');
  };

  const submitLabel =
    kind === 'login'
      ? 'Sign in (Stub)'
      : kind === 'demo'
        ? 'Request demo (Stub)'
        : 'Start trial (Stub)';

  return (
    <div
      data-box="stub-modal-backdrop"
      className="fixed inset-0 z-[70] bg-[rgba(11,18,32,0.65)] flex items-center justify-center p-4 transition-opacity duration-[180ms] ease-out"
      onClick={resetAndClose}
    >
      <div
        data-box="stub-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="stub-modal-title"
        className="w-[calc(100%-32px)] max-w-[460px] rounded-[16px] bg-[var(--educentro-white)] p-[28px] max-[767.98px]:p-[20px] shadow-[0_20px_50px_rgba(11,18,32,0.24)]"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-4">
          <h2
            id="stub-modal-title"
            className="m-0 text-[22px] font-semibold text-[var(--educentro-navy)] leading-[1.3]"
          >
            {siteContent.stubModal.titles[kind]}
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            aria-label="Close dialog"
            onClick={resetAndClose}
            className="focus-ring-blue shrink-0 w-9 h-9 rounded-full bg-[var(--educentro-mist)] text-[var(--educentro-navy)] hover:bg-[var(--educentro-blue)] hover:text-[var(--educentro-white)] flex items-center justify-center border-0 cursor-pointer transition-colors duration-200"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <p className="mt-3 mb-0 rounded-[8px] bg-[var(--educentro-mist)] px-3.5 py-2.5 text-[13px] leading-[1.45] text-[var(--educentro-slate)]">
          {siteContent.stubModal.notice}
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="stub-email"
              className="block text-[13px] font-medium text-[var(--educentro-ink)] mb-1.5"
            >
              Sample educator email
            </label>
            <input
              id="stub-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder={siteContent.stubModal.emailPlaceholder}
              autoComplete="off"
              className="w-full h-[42px] rounded-[8px] px-3 text-[14px] text-[var(--educentro-ink)] bg-[var(--educentro-white)] border border-[rgba(90,100,120,0.35)] focus:outline-2 focus:outline-offset-0 focus:outline-[var(--educentro-blue)]"
            />
          </div>

          {kind !== 'login' && (
            <div>
              <label
                htmlFor="stub-org"
                className="block text-[13px] font-medium text-[var(--educentro-ink)] mb-1.5"
              >
                Sample institution (optional)
              </label>
              <input
                id="stub-org"
                type="text"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                placeholder={siteContent.stubModal.orgPlaceholder}
                autoComplete="off"
                className="w-full h-[42px] rounded-[8px] px-3 text-[14px] text-[var(--educentro-ink)] bg-[var(--educentro-white)] border border-[rgba(90,100,120,0.35)] focus:outline-2 focus:outline-offset-0 focus:outline-[var(--educentro-blue)]"
              />
            </div>
          )}

          {status === 'empty' && (
            <p
              role="alert"
              className="m-0 flex items-center gap-2 rounded-[8px] bg-[var(--educentro-mist)] border border-[rgba(39,55,114,0.28)] px-3 py-2.5 text-[13px] font-medium text-[var(--educentro-navy)]"
            >
              <AlertCircle size={16} aria-hidden="true" className="shrink-0" />
              <span>{siteContent.stubModal.emptyError}</span>
            </p>
          )}

          {status === 'error' && (
            <p
              role="alert"
              className="m-0 flex items-center gap-2 rounded-[8px] bg-[var(--educentro-mist)] border border-[rgba(39,55,114,0.28)] px-3 py-2.5 text-[13px] font-medium text-[var(--educentro-navy)]"
            >
              <AlertCircle size={16} aria-hidden="true" className="shrink-0" />
              <span>{siteContent.stubModal.simulatedError}</span>
            </p>
          )}

          {status === 'submitted' && (
            <div
              role="status"
              className="flex items-start gap-2 rounded-[8px] bg-[var(--educentro-mist)] border border-[rgba(41,113,183,0.35)] px-3 py-2.5 text-[13px] text-[var(--educentro-ink)]"
            >
              <CheckCircle2
                size={16}
                aria-hidden="true"
                className="shrink-0 mt-0.5 text-[var(--educentro-blue)]"
              />
              <div>
                <strong className="font-semibold text-[var(--educentro-navy)]">
                  {siteContent.stubModal.submittedHeading}
                </strong>{' '}
                <span>{siteContent.stubModal.submittedBody}</span>
              </div>
            </div>
          )}

          <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              disabled={status === 'loading'}
              aria-busy={status === 'loading'}
              className="focus-ring-blue inline-flex items-center justify-center gap-2 h-[40px] max-[767.98px]:w-full px-5 rounded-full bg-[var(--educentro-blue)] hover:bg-[var(--educentro-navy)] disabled:opacity-75 text-[var(--educentro-white)] text-[14px] font-medium border-0 cursor-pointer transition-colors duration-200"
            >
              {status === 'loading' && (
                <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              )}
              <span>{status === 'loading' ? 'Simulating...' : submitLabel}</span>
            </button>

            {kind !== 'login' && (
              <button
                type="button"
                onClick={handleTriggerSimulatedError}
                className="focus-ring-blue text-[12px] font-medium text-[var(--educentro-blue)] hover:text-[var(--educentro-navy)] bg-transparent border-0 p-1 cursor-pointer underline"
              >
                Simulate notice
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
