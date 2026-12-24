interface BrandLogoProps {
  initials?: string;
  size?: 'sm' | 'md';
}

export function BrandLogo({ initials = 'DR', size = 'md' }: BrandLogoProps) {
  const dim = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const textSize = size === 'sm' ? '18' : '20';

  return (
    <svg
      viewBox="0 0 48 48"
      className={`${dim} shrink-0`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dr-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="12"
        className="fill-slate-900 dark:fill-[#090f1f]"
      />
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="12"
        fill="none"
        stroke="url(#dr-logo-grad)"
        strokeWidth="2"
      />
      <text
        x="50%"
        y="53%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontFamily="Bricolage Grotesque, system-ui, sans-serif"
        fontSize={textSize}
        fontWeight="700"
        letterSpacing="-0.5"
        fill="#F8FAFC"
      >
        {initials.slice(0, 2).toUpperCase()}
      </text>
    </svg>
  );
}
