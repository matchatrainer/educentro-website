import { ArrowRight } from 'lucide-react';
import { siteContent } from '@/data/siteContent';

export function AnnouncementBanner() {
  const { badge, ctaLabel, href } = siteContent.announcement;

  return (
    <aside
      data-section="banner"
      aria-label="Announcement"
      className="w-full h-[42px] bg-[var(--educentro-ink)] border-b border-[rgba(238,245,251,0.14)] flex items-center justify-center px-4"
    >
      <div className="flex items-center justify-center gap-[10px] max-[767.98px]:gap-[8px] max-w-full min-w-0">
        <span
          data-box="banner-badge"
          className="inline-flex items-center justify-center shrink-0 min-w-[36.39px] h-[18px] px-[7px] rounded-full bg-[var(--educentro-sky)] text-[var(--educentro-ink)] text-[10px] font-medium uppercase tracking-[0.04em] leading-none"
        >
          {badge}
        </span>
        <a
          data-box="banner-cta"
          href={href}
          className="group inline-flex items-center gap-1.5 min-w-0 max-w-full text-[12px] font-medium leading-[16px] text-[var(--educentro-white)] hover:text-[var(--educentro-sky)] active:opacity-85 focus-ring-sky rounded-[4px] whitespace-nowrap overflow-hidden text-ellipsis transition-colors duration-200"
        >
          <span className="truncate">{ctaLabel}</span>
          <ArrowRight
            size={14}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-200 group-hover:translate-x-[2px]"
          />
        </a>
      </div>
    </aside>
  );
}
