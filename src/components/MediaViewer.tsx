import { Play } from 'lucide-react';
import type { ProjectMediaItem } from '../data/portfolioData';
import { getVideoEmbedUrl } from '../utils/mediaStore';

interface MediaViewerProps {
  media: ProjectMediaItem;
  className?: string;
  compact?: boolean;
  onAddVideoClick?: () => void;
}

export function MediaViewer({
  media,
  className = '',
  compact = false,
  onAddVideoClick,
}: MediaViewerProps) {
  if (media.type === 'video' && media.videoUrl) {
    const embedUrl = getVideoEmbedUrl(media.videoUrl);
    if (embedUrl) {
      return (
        <iframe
          src={embedUrl}
          title={media.alt}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className={`h-full w-full border-0 bg-[#09070a] ${className}`}
        />
      );
    }

    return (
      <video
        src={media.videoUrl}
        controls
        playsInline
        preload="metadata"
        className={`h-full w-full bg-[#09070a] object-contain ${className}`}
      />
    );
  }

  if (media.type === 'video-placeholder') {
    return (
      <div className="relative h-full w-full bg-[#0a080b]">
        {media.src && (
          <img
            src={media.src}
            alt={media.alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-35"
          />
        )}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#09070a]/50 px-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d6ad6e]/60 bg-[#110f16]/90 text-[#f3eeea]">
            <Play className="ml-0.5 h-5 w-5" />
          </div>
          <p className="font-display mt-4 text-sm font-semibold text-[#f3eeea]">
            {media.label}
          </p>
          {!compact && (
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[#c4b9c0]">
              {media.caption}
            </p>
          )}
          {onAddVideoClick && (
            <button
              type="button"
              onClick={onAddVideoClick}
              className="pixel-btn-primary mt-4 px-4 py-2 text-xs font-semibold"
            >
              Add Gameplay Footage
            </button>
          )}
        </div>
      </div>
    );
  }

  if (media.src) {
    return (
      <img
        src={media.src}
        alt={media.alt}
        referrerPolicy="no-referrer"
        className={`h-full w-full ${
          media.fit === 'contain' ? 'bg-[#09080c] object-contain' : 'object-cover'
        } ${className}`}
      />
    );
  }

  return (
    <div className="flex h-full items-center justify-center bg-[#151017] text-sm text-[#a69a9d]">
      {media.label}
    </div>
  );
}
