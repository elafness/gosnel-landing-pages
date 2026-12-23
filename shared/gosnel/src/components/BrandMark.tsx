interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'size-10' }: BrandMarkProps) {
  return (
    <img
      src="/assets/gosnel-logo-rebrand.png"
      alt="GoSnel Logo"
      className={`object-contain rounded-xl ${className}`}
      width={40}
      height={40}
    />
  );
}
