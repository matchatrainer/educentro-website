'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { siteContent, type StubActionKind } from '@/data/siteContent';

export interface NavbarProps {
  onOpenStub?: (kind: StubActionKind) => void;
}

export function Navbar({ onOpenStub }: NavbarProps) {
  const [isDocked, setIsDocked] = useState(false);
  const [openMenuIndex, setOpenMenuIndex] = useState<number | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<number | null>(0);

  const navShellRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const wasDrawerOpenRef = useRef(false);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  useEffect(() => {
    const updateDocked = () => {
      setIsDocked(window.scrollY > 24);
    };

    updateDocked();
    window.addEventListener('scroll', updateDocked, { passive: true });
    return () => window.removeEventListener('scroll', updateDocked);
  }, []);

  useEffect(() => {
    if (openMenuIndex === null) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        navShellRef.current &&
        !navShellRef.current.contains(event.target as Node)
      ) {
        setOpenMenuIndex(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const idx = openMenuIndex;
        setOpenMenuIndex(null);
        triggerRefs.current[idx]?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenuIndex]);

  useEffect(() => {
    if (!drawerOpen) {
      if (wasDrawerOpenRef.current) {
        wasDrawerOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    const mediaQuery = window.matchMedia('(min-width: 1000px)');
    if (mediaQuery.matches) {
      setDrawerOpen(false);
      return;
    }

    wasDrawerOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = requestAnimationFrame(() => {
      drawerCloseRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };

    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setDrawerOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    mediaQuery.addEventListener('change', handleMediaChange);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', handleKeyDown);
      mediaQuery.removeEventListener('change', handleMediaChange);
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  const handleStubClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    kind: StubActionKind
  ) => {
    event.preventDefault();
    setOpenMenuIndex(null);
    setDrawerOpen(false);
    onOpenStub?.(kind);
  };

  const activeMegaMenu =
    openMenuIndex !== null ? siteContent.navbar.megaMenus[openMenuIndex] : null;

  return (
    <div
      ref={navShellRef}
      data-section="nav"
      className="sticky top-0 z-50 h-[72px] -mb-[72px] max-[999.98px]:h-[56px] max-[999.98px]:-mb-[56px]"
    >
      <nav
        data-box="hero-nav"
        aria-label="Primary navigation"
        className={`w-full py-0 transition-[height,background-color,border-color,box-shadow] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isDocked
            ? 'is-docked h-[72px] max-[999.98px]:h-[48px] bg-white/95 backdrop-blur-md border-b border-[rgba(39,55,114,0.14)] shadow-[0_6px_24px_rgba(11,18,32,0.06)]'
            : 'h-[72px] max-[999.98px]:h-[56px] bg-transparent border-b border-transparent'
        }`}
      >
        <div
          data-box="nav-inner"
          className="educentro-inset relative flex h-full items-center justify-between"
        >
          {/* Left: Logo + Desktop Click-Only MegaMenu Triggers + Direct Link */}
          <div className="flex items-center gap-[32px]">
            <a
              href="#"
              aria-label="EduCentro home"
              className="hidden min-[1000px]:inline-flex shrink-0 items-center focus-ring-blue rounded-[8px]"
            >
              <BrandLogo
                variant="horizontal-color"
                width={128}
                alt={siteContent.navbar.brandAlt}
              />
            </a>

            <a
              href="#"
              aria-label="EduCentro home"
              className="inline-flex min-[1000px]:hidden shrink-0 items-center focus-ring-blue rounded-[8px]"
            >
              <BrandLogo
                variant="symbol-color"
                width={28}
                alt={siteContent.navbar.brandAlt}
              />
            </a>

            <div className="hidden min-[1000px]:flex items-center gap-[26px]">
              {siteContent.navbar.megaMenus.map((group, index) => {
                const isOpen = openMenuIndex === index;
                return (
                  <button
                    key={group.id}
                    ref={(el) => {
                      triggerRefs.current[index] = el;
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`megamenu-panel-${group.id}`}
                    onClick={() =>
                      setOpenMenuIndex((prev) => (prev === index ? null : index))
                    }
                    className={`inline-flex items-center gap-1.5 h-[40px] px-1 text-[14px] font-medium leading-[1.4] focus-ring-blue rounded-[6px] transition-colors duration-150 cursor-pointer bg-transparent border-0 ${
                      isOpen
                        ? 'text-[var(--educentro-blue)]'
                        : 'text-[var(--educentro-ink)] hover:text-[var(--educentro-blue)]'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      size={14}
                      aria-hidden="true"
                      className={`transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                );
              })}

              <a
                href={siteContent.navbar.directLink.href}
                onClick={(e) => e.preventDefault()}
                className="inline-flex items-center h-[40px] px-1 text-[14px] font-medium leading-[1.4] text-[var(--educentro-ink)] hover:text-[var(--educentro-blue)] focus-ring-blue rounded-[6px] no-underline transition-colors duration-150"
              >
                {siteContent.navbar.directLink.label}
              </a>
            </div>
          </div>

          {/* Right: Desktop Stub Actions */}
          <div className="hidden min-[1000px]:flex items-center gap-[10px]">
            <a
              href={siteContent.navbar.actions.login.href}
              onClick={(e) =>
                handleStubClick(e, siteContent.navbar.actions.login.kind)
              }
              className="inline-flex items-center justify-center h-[38px] px-3.5 text-[14px] font-medium leading-[1.4] text-[var(--educentro-ink)] hover:text-[var(--educentro-blue)] focus-ring-blue rounded-[8px] whitespace-nowrap no-underline transition-colors duration-150"
            >
              {siteContent.navbar.actions.login.label}
            </a>
            <a
              href={siteContent.navbar.actions.demo.href}
              onClick={(e) =>
                handleStubClick(e, siteContent.navbar.actions.demo.kind)
              }
              className="inline-flex items-center justify-center h-[38px] px-4 rounded-full border border-[rgba(39,55,114,0.24)] bg-[var(--educentro-white)] text-[13.5px] font-medium leading-[1.4] text-[var(--educentro-navy)] hover:bg-[var(--educentro-mist)] focus-ring-blue whitespace-nowrap no-underline transition-colors duration-150 shadow-[0_1px_2px_rgba(11,18,32,0.04)]"
            >
              {siteContent.navbar.actions.demo.label}
            </a>
            <a
              href={siteContent.navbar.actions.trial.href}
              onClick={(e) =>
                handleStubClick(e, siteContent.navbar.actions.trial.kind)
              }
              className="group inline-flex items-center justify-center gap-1.5 h-[38px] px-4.5 rounded-full bg-[var(--educentro-blue)] text-[13.5px] font-medium leading-[1.4] text-[var(--educentro-white)] hover:bg-[var(--educentro-navy)] focus-ring-blue whitespace-nowrap no-underline transition-colors duration-150 shadow-[0_4px_12px_rgba(41,113,183,0.24)]"
            >
              <span>{siteContent.navbar.actions.trial.label}</span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* Tablet / Mobile: 24x24 Menu Button */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex min-[1000px]:hidden items-center justify-center w-[24px] h-[24px] text-[var(--educentro-ink)] hover:text-[var(--educentro-blue)] focus-ring-blue rounded-[4px] cursor-pointer bg-transparent border-0 p-0"
          >
            <Menu size={24} aria-hidden="true" />
          </button>

          {/* Desktop Click-Only MegaMenu Panel (650 x 414: 300px + 21px + 329px) */}
          {activeMegaMenu && (
            <div
              id={`megamenu-panel-${activeMegaMenu.id}`}
              role="region"
              aria-label={`${activeMegaMenu.label} menu`}
              className="hidden min-[1000px]:grid absolute top-[calc(100%+8px)] left-[144px] w-[650px] h-[414px] grid-cols-[300px_329px] gap-[21px] rounded-[16px] bg-[var(--educentro-white)] border border-[rgba(39,55,114,0.14)] shadow-[var(--shadow-popover)] overflow-hidden z-50"
            >
              <div className="relative bg-[var(--educentro-navy)] p-6 flex flex-col justify-between h-full overflow-hidden">
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -bottom-10 w-44 h-44 opacity-25"
                  viewBox="0 0 160 160"
                  fill="none"
                >
                  <circle cx="80" cy="80" r="68" stroke="#4bb3e1" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="80" cy="80" r="44" stroke="#4bb3e1" strokeWidth="1" />
                </svg>

                <div className="relative z-10">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[rgba(75,179,225,0.16)] border border-[rgba(75,179,225,0.35)] text-[11px] font-medium text-[var(--educentro-sky)]">
                    <Sparkles size={11} aria-hidden="true" />
                    <span>{activeMegaMenu.featured.badge}</span>
                  </span>
                  <p className="mt-4 mb-0 text-[19px] font-semibold leading-[1.3] text-[var(--educentro-white)]">
                    {activeMegaMenu.featured.title}
                  </p>
                  <p className="mt-3 mb-0 text-[13.5px] font-normal leading-[1.55] text-[var(--educentro-mist)]">
                    {activeMegaMenu.featured.description}
                  </p>
                </div>

                <a
                  href={activeMegaMenu.featured.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpenMenuIndex(null);
                  }}
                  className="relative z-10 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--educentro-sky)] hover:text-[var(--educentro-white)] focus-ring-sky rounded-[4px] w-fit no-underline"
                >
                  <span>{activeMegaMenu.featured.ctaLabel}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>

              <div className="py-6 pr-6 pl-2 flex flex-col justify-between h-full bg-[var(--educentro-white)]">
                <div>
                  <p className="m-0 text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--educentro-slate)] mb-3 px-3">
                    {activeMegaMenu.linksHeading}
                  </p>
                  <ul className="space-y-1 m-0 p-0 list-none">
                    {activeMegaMenu.links.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            setOpenMenuIndex(null);
                          }}
                          className="block rounded-[10px] px-3 py-2.5 hover:bg-[var(--educentro-mist)] focus-ring-blue no-underline transition-colors duration-150"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-[14px] font-medium text-[var(--educentro-ink)]">
                              {item.label}
                            </span>
                            {item.badge && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[var(--educentro-mist)] text-[10px] font-medium text-[var(--educentro-navy)]">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          {item.description && (
                            <p className="mt-0.5 mb-0 text-[12px] font-normal leading-[1.4] text-[var(--educentro-slate)]">
                              {item.description}
                            </p>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="px-3 pt-3 border-t border-[rgba(39,55,114,0.12)]">
                  <a
                    href="#"
                    onClick={(e) => handleStubClick(e, 'demo')}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--educentro-blue)] hover:text-[var(--educentro-navy)] focus-ring-blue rounded-[4px] no-underline"
                  >
                    <span>Request a live walkthrough</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Tablet / Mobile Full-Screen Accessible Drawer */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[60] bg-[var(--educentro-white)] flex flex-col justify-between overflow-y-auto min-[1000px]:hidden"
        >
          <div>
            <div className="h-[56px] px-5 flex items-center justify-between border-b border-[rgba(39,55,114,0.14)]">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  closeDrawer();
                }}
                aria-label="EduCentro home"
                className="inline-flex items-center focus-ring-blue rounded-[8px]"
              >
                <BrandLogo
                  variant="horizontal-color"
                  width={132}
                  alt={siteContent.navbar.brandAlt}
                />
              </a>
              <button
                ref={drawerCloseRef}
                type="button"
                aria-label="Close menu"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] text-[var(--educentro-ink)] hover:bg-[var(--educentro-mist)] focus-ring-blue cursor-pointer bg-transparent border-0"
              >
                <X size={24} aria-hidden="true" />
              </button>
            </div>

            <div className="px-5 py-6 space-y-3">
              {siteContent.navbar.megaMenus.map((group, idx) => {
                const isExpanded = openMobileGroup === idx;
                return (
                  <div
                    key={group.id}
                    className="border-b border-[rgba(39,55,114,0.14)] pb-3"
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setOpenMobileGroup((prev) => (prev === idx ? null : idx))
                      }
                      className="w-full flex items-center justify-between py-2.5 text-left text-[17px] font-medium text-[var(--educentro-navy)] focus-ring-blue rounded-[6px] cursor-pointer bg-transparent border-0"
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={`transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-2 space-y-2 pl-1">
                        <div className="rounded-[12px] bg-[var(--educentro-mist)] p-4">
                          <span className="inline-block text-[11px] font-medium text-[var(--educentro-blue)]">
                            {group.featured.badge}
                          </span>
                          <p className="mt-1 mb-0 text-[14px] font-semibold text-[var(--educentro-navy)]">
                            {group.featured.title}
                          </p>
                          <p className="mt-1 mb-0 text-[13px] font-normal leading-[1.5] text-[var(--educentro-slate)]">
                            {group.featured.description}
                          </p>
                        </div>
                        <ul className="space-y-1 m-0 p-0 list-none">
                          {group.links.map((item) => (
                            <li key={item.label}>
                              <a
                                href={item.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  closeDrawer();
                                }}
                                className="block rounded-[8px] px-3 py-2 text-[14px] font-medium text-[var(--educentro-ink)] hover:bg-[var(--educentro-mist)] focus-ring-blue no-underline"
                              >
                                {item.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-1">
                <a
                  href={siteContent.navbar.directLink.href}
                  onClick={(e) => {
                    e.preventDefault();
                    closeDrawer();
                  }}
                  className="block py-2.5 text-[17px] font-medium text-[var(--educentro-navy)] hover:text-[var(--educentro-blue)] no-underline"
                >
                  {siteContent.navbar.directLink.label}
                </a>
              </div>
            </div>
          </div>

          <div className="px-5 py-6 border-t border-[rgba(39,55,114,0.14)] bg-[var(--educentro-mist)] flex flex-col gap-3">
            <a
              href={siteContent.navbar.actions.trial.href}
              onClick={(e) =>
                handleStubClick(e, siteContent.navbar.actions.trial.kind)
              }
              className="inline-flex items-center justify-center gap-1.5 w-full h-[42px] rounded-full bg-[var(--educentro-blue)] text-[14px] font-medium text-[var(--educentro-white)] hover:bg-[var(--educentro-navy)] focus-ring-blue no-underline"
            >
              <span>{siteContent.navbar.actions.trial.label}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
            <a
              href={siteContent.navbar.actions.demo.href}
              onClick={(e) =>
                handleStubClick(e, siteContent.navbar.actions.demo.kind)
              }
              className="inline-flex items-center justify-center w-full h-[42px] rounded-full border border-[rgba(39,55,114,0.28)] bg-[var(--educentro-white)] text-[14px] font-medium text-[var(--educentro-navy)] hover:bg-[var(--educentro-mist)] focus-ring-blue no-underline"
            >
              {siteContent.navbar.actions.demo.label}
            </a>
            <a
              href={siteContent.navbar.actions.login.href}
              onClick={(e) =>
                handleStubClick(e, siteContent.navbar.actions.login.kind)
              }
              className="inline-flex items-center justify-center w-full h-[40px] text-[14px] font-medium text-[var(--educentro-ink)] hover:text-[var(--educentro-blue)] focus-ring-blue rounded-[8px] no-underline"
            >
              {siteContent.navbar.actions.login.label}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
