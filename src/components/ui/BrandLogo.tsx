export type BrandLogoVariant =
  | 'horizontal-color'
  | 'horizontal-white'
  | 'horizontal-black'
  | 'symbol-color'
  | 'symbol-white';

interface BrandLogoAsset {
  src: string;
  naturalWidth: number;
  naturalHeight: number;
  minWidth: number;
  defaultWidth: number;
}

const BRAND_LOGO_ASSETS: Record<BrandLogoVariant, BrandLogoAsset> = {
  'horizontal-color': {
    src: '/brand/logos/EduCentro_logo_horizontal_color.svg',
    naturalWidth: 814,
    naturalHeight: 369,
    minWidth: 120,
    defaultWidth: 124,
  },
  'horizontal-white': {
    src: '/brand/logos/EduCentro_logo_horizontal_white.svg',
    naturalWidth: 814,
    naturalHeight: 369,
    minWidth: 120,
    defaultWidth: 120,
  },
  'horizontal-black': {
    src: '/brand/logos/EduCentro_logo_horizontal_black.svg',
    naturalWidth: 814,
    naturalHeight: 369,
    minWidth: 120,
    defaultWidth: 124,
  },
  'symbol-color': {
    src: '/brand/logos/EduCentro_symbol_color.svg',
    naturalWidth: 303,
    naturalHeight: 369,
    minWidth: 24,
    defaultWidth: 28,
  },
  'symbol-white': {
    src: '/brand/logos/EduCentro_symbol_white.svg',
    naturalWidth: 303,
    naturalHeight: 369,
    minWidth: 24,
    defaultWidth: 28,
  },
};

export interface BrandLogoProps {
  variant?: BrandLogoVariant;
  width?: number;
  className?: string;
  alt?: string;
  decorative?: boolean;
}

export function BrandLogo({
  variant = 'horizontal-color',
  width,
  className = '',
  alt = 'EduCentro',
  decorative = false,
}: BrandLogoProps) {
  const asset = BRAND_LOGO_ASSETS[variant];
  const requestedWidth = width ?? asset.defaultWidth;
  const enforcedWidth = Math.max(requestedWidth, asset.minWidth);
  const proportionalHeight = Number(
    ((enforcedWidth * asset.naturalHeight) / asset.naturalWidth).toFixed(2)
  );

  return (
    <span
      data-box={`brand-logo-${variant}`}
      className={`inline-flex shrink-0 items-center justify-center ${className}`.trim()}
      style={{ padding: '5px' }}
    >
      <img
        src={asset.src}
        alt={decorative ? '' : alt}
        aria-hidden={decorative ? true : undefined}
        width={enforcedWidth}
        height={proportionalHeight}
        decoding="async"
        style={{
          width: `${enforcedWidth}px`,
          height: 'auto',
          display: 'block',
          maxWidth: 'none',
          filter: 'none',
          boxShadow: 'none',
          transform: 'none',
        }}
      />
    </span>
  );
}
