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
          <div className="flex h-14 w-14 items-center justify-center border-2 border-[#cf2a3c] bg-[#161018]/90 text-[#f2ebe8]">
            <Play className="ml-0.5 h-6 w-6" />
          </div>
          <p className="font-pixel mt-4 text-xs tracking-wider text-[#f2ebe8]">
            {media.label}
          </p>
          {!compact && (
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[#cbbec0]">
              {media.caption}
            </p>
          )}
          {onAddVideoClick && (
            <button
              type="button"
              onClick={onAddVideoClick}
              className="pixel-btn-primary mt-4 px-4 py-2 font-pixel text-[10px] tracking-wider"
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
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div className="flex h-full items-center justify-center bg-[#151017] text-sm text-[#a69a9d]">
      {media.label}
    </div>
  );
}
