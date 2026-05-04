import { useState } from 'react';

interface FallbackAssetProps {
  src?: string;
  alt: string;
  emoji: string;
  className?: string;
}

export function FallbackAsset({ src, alt, emoji, className }: FallbackAssetProps) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return <span className={className ? `fallback-asset ${className}` : 'fallback-asset'} aria-label={alt}>{emoji}</span>;
  }
  return <img className={className} src={src} alt={alt} onError={() => setFailed(true)} />;
}
