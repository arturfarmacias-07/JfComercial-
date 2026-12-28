import { SITE_CONFIG } from '../data/siteConfig';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Cruz principal atrás */}
        <path
          d="M11 5H17V11H23V17H17V23H11V17H5V11H11V5Z"
          fill={isDark ? '#FFFFFF' : '#13584C'}
        />
        {/* Cruz sobreposta frontal */}
        <path
          d="M19 14H24V19H29V24H24V29H19V24H14V19H19V14Z"
          fill={isDark ? '#7DD3B0' : '#3EA17B'}
        />
        {/* Fino contorno de separação entre as duas cruzes */}
        <path
          d="M19 14H24V19H29V24H24V29H19V24H14V19H19V14Z"
          stroke={isDark ? '#14584C' : '#FFFFFF'}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>

      <span className="flex flex-col leading-none text-left">
        <span
          className={`font-display text-[17px] sm:text-[18px] font-extrabold tracking-[-0.02em] ${
            isDark ? 'text-white' : 'text-[#125449]'
          }`}
        >
          {SITE_CONFIG.brandName}
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[11px] font-medium tracking-normal ${
              isDark ? 'text-[#CFE0DC]' : 'text-[#5A6D67]'
            }`}
          >
            Luanda, Angola
          </span>
        )}
      </span>
    </span>
  );
}
