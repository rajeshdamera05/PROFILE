import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: React.ReactNode;
}

/**
 * Resilient image component following the Zero-Broken-Image Policy.
 * Renders a styled gradient container with icon & title if loading fails or src is empty.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackIcon,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-200 via-slate-100 to-blue-50 dark:from-[#0d152a] dark:via-[#091021] dark:to-[#171231] text-slate-500 dark:text-slate-400 p-6 text-center ${className}`}
      >
        <div className="h-11 w-11 rounded-xl flex items-center justify-center bg-white/80 dark:bg-white/5 border border-slate-300/60 dark:border-white/10">
          {fallbackIcon ?? <ImageOff className="h-5 w-5" />}
        </div>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200 max-w-[220px]">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
