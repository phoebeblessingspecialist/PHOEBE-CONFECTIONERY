import { useState } from 'react';

type ResilientImageProps = {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
};

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'PHOEBE CONFECTIONERY',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#FCEBF0] px-6 text-center text-[#6B4A57] ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#B83B6A]"
        >
          <rect x="6" y="21" width="24" height="9" rx="1" stroke="currentColor" strokeWidth="1.25" />
          <rect x="10" y="13" width="16" height="8" rx="1" stroke="currentColor" strokeWidth="1.25" />
          <rect x="14" y="7" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1.25" />
          <line x1="4" y1="30" x2="32" y2="30" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <span className="font-serif text-lg tracking-wide text-[#2C1620]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
