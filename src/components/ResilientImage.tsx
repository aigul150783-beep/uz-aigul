import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`w-full ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-lg bg-[#EFEAE0] border border-[#E5DEC9] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F3EFE6] to-[#E6DEC8]">
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
              className="mb-3 text-[#8C2D2D]/70"
            >
              <path
                d="M24 6C19.5 6 16 9.5 16 14C16 18.5 24 24 24 24C24 24 32 18.5 32 14C32 9.5 28.5 6 24 6Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M24 42C28.5 42 32 38.5 32 34C32 29.5 24 24 24 24C24 24 16 29.5 16 34C16 38.5 19.5 42 24 42Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M6 24C6 28.5 9.5 32 14 32C18.5 32 24 24 24 24C24 24 18.5 16 14 16C9.5 16 6 19.5 6 24Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M42 24C42 19.5 38.5 16 34 16C29.5 16 24 24 24 24C24 24 29.5 32 34 32C38.5 32 42 29.5 42 24Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
            <p className="font-serif text-lg text-[#1C1917]">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-[#57534E] font-serif italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
