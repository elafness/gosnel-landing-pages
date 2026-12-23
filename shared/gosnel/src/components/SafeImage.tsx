import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  alt,
  className = 'size-full object-cover',
  fallbackTitle = 'GoSnel local service',
  loading = 'lazy',
  fetchPriority,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E6F8F6] via-[#F2FBF9] to-[#D4F0EC] p-6 text-center text-[#0F2F2E] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="size-8 text-[#24A89F]" strokeWidth={1.6} />
        <p className="font-display text-sm font-semibold text-[#174341]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
