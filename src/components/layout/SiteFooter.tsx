import { Code2, Globe, PlayCircle, Share2 } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { siteContent, type SocialLinkItem } from '@/data/siteContent';

function SocialIcon({ id }: { id: SocialLinkItem['id'] }) {
  switch (id) {
    case 'linkedin':
      return <Globe size={18} aria-hidden="true" />;
    case 'twitter':
      return <Share2 size={18} aria-hidden="true" />;
    case 'youtube':
      return <PlayCircle size={18} aria-hidden="true" />;
    case 'github':
      return <Code2 size={18} aria-hidden="true" />;
  }
}

export function SiteFooter() {
  const { groups, socialLinks, copyright, legalLinks } = siteContent.footer;

  return (
    <footer
      data-section="footer"
      aria-label="Site footer"
      className="relative overflow-hidden w-full bg-[var(--educentro-white)] min-[1000px]:h-[899.4px] max-[999.98px]:min-[768px]:h-[1000.4px] max-[767.98px]:h-[1398.13px] pt-[80px] max-[999.98px]:pt-[64px] max-[767.98px]:pt-[48px] flex flex-col justify-between"
    >
      {/* Full-Bleed Painterly Bottom Horizon & Meadow Illustration (dissolving cleanly from White upper zone) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[250px] max-[767.98px]:h-[210px] w-full z-0"
        fill="none"
      >
        <defs>
          <linearGradient id="footer-sky-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="32%" stopColor="#eef5fb" stopOpacity="1" />
            <stop offset="68%" stopColor="#4bb3e1" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#273772" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <rect width="1440" height="280" fill="url(#footer-sky-fade)" />
        <path
          d="M0 152C220 116 440 168 700 136C960 104 1200 148 1440 124V280H0V152Z"
          fill="#2971b7"
          fillOpacity="0.52"
        />
        <path
          d="M0 184C290 156 560 202 890 172C1120 151 1295 170 1440 162V280H0V184Z"
          fill="#273772"
        />
        <path
          d="M0 212C360 192 780 226 1440 198V280H0V212Z"
          fill="#0b1220"
        />
      </svg>

      {/* Upper Pure-White Brand + 3x2 Link Grid Zone (relY = 80, height = 617 desktop) */}
      <div
        data-box="footer-top"
        className="relative z-10 educentro-inset flex flex-col min-[1000px]:flex-row min-[1000px]:justify-between gap-12 max-[999.98px]:gap-10 min-[1000px]:h-[617px]"
      >
        <div data-box="footer-brand" className="min-[1000px]:w-[130px] shrink-0">
          <a
            href="#"
            aria-label="EduCentro home"
            className="focus-ring-blue inline-flex rounded-[6px]"
          >
            <BrandLogo variant="horizontal-color" width={120} />
          </a>

          <ul className="mt-6 p-0 list-none flex items-center gap-[16px]">
            {socialLinks.map((item) => (
              <li key={item.id} className="leading-none">
                <a
                  href={item.href}
                  aria-label={item.label}
                  className="focus-ring-blue inline-flex items-center justify-center w-[18px] h-[18px] text-[var(--educentro-slate)] hover:text-[var(--educentro-blue)] transition-[color,background-color] duration-[0.4s]"
                >
                  <SocialIcon id={item.id} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav
          data-box="footer-cols"
          aria-label="Footer links"
          className="w-full min-[1000px]:flex-1 min-[1000px]:max-w-[821.2px] min-w-0 grid grid-cols-[minmax(0,304.14fr)_minmax(0,273.74fr)_minmax(0,243.32fr)] max-[999.98px]:grid-cols-[minmax(0,249.2fr)_minmax(0,224.3fr)_minmax(0,199.3fr)] max-[767.98px]:grid-cols-2 gap-y-[64px] max-[999.98px]:gap-y-[44px] max-[767.98px]:gap-x-[12px] max-[767.98px]:gap-y-[28px]"
        >
          {groups.map((group) => (
            <div key={group.id}>
              <h3 className="m-0 mb-3.5 text-[13px] font-medium uppercase tracking-[0.06em] text-[var(--educentro-slate)] leading-[1.4]">
                {group.title}
              </h3>
              <ul className="m-0 p-0 list-none space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="focus-ring-blue text-[14px] font-normal text-[var(--educentro-ink)] hover:text-[var(--educentro-blue)] no-underline transition-[color,background-color] duration-[0.4s]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Legal Bar anchored over Opaque Deep Ink Meadow Strip (relY = 797 desktop) */}
      <div className="relative z-10 w-full bg-[var(--educentro-ink)] pb-[80px] max-[999.98px]:pb-[48px] max-[767.98px]:pb-[36px] pt-0">
        <div className="educentro-inset">
          <div
            data-box="footer-bottom"
            className="flex flex-col min-[768px]:flex-row min-[768px]:items-center min-[768px]:justify-between gap-3 min-[768px]:h-[22.4px]"
          >
            <p className="m-0 text-[12px] font-light text-[var(--educentro-mist)]">
              {copyright}
            </p>
            <div className="flex items-center gap-6">
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="focus-ring-sky text-[13px] font-normal text-[var(--educentro-mist)] hover:text-[var(--educentro-sky)] no-underline transition-[color,background-color] duration-[0.4s]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
