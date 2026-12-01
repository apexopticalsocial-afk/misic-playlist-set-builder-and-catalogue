import { useState } from 'react';
import { AudioWaveform } from 'lucide-react';
import { ARTWORK_ASSETS } from '../data/catalog';
import type { ArtworkKey } from '../types/music';

interface ArtworkImageProps {
  artwork: ArtworkKey;
  alt: string;
  className?: string;
}

export function ArtworkImage({ artwork, alt, className = '' }: ArtworkImageProps) {
  const asset = ARTWORK_ASSETS[artwork];
  const [src, setSrc] = useState(asset.primarySrc);
  const [failedAll, setFailedAll] = useState(false);

  if (failedAll) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br ${asset.gradient} flex flex-col items-center justify-center p-2 text-center select-none ${className}`}
      >
        <AudioWaveform className="w-6 h-6 text-primary/90 mb-1" />
        <span className="text-[10px] font-medium text-ink/80 line-clamp-1">{asset.label}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => {
        if (src !== asset.fallbackSrc) {
          setSrc(asset.fallbackSrc);
        } else {
          setFailedAll(true);
        }
      }}
      className={className}
    />
  );
}
