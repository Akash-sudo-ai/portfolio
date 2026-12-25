import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Film,
  Image as ImageIcon,
  Link2,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { ProjectItem, ProjectMediaItem } from '../data/portfolioData';
import {
  getVideoEmbedUrl,
  saveProjectMedia,
  type StoredProjectMedia,
} from '../utils/mediaStore';
import { retroAudio } from '../utils/retroAudio';

interface MediaModalProps {
  project: ProjectItem;
  galleryMedia: ProjectMediaItem[];
  hiddenDefaultCount: number;
  onClose: () => void;
  onMediaAdded: (item: StoredProjectMedia) => void;
  onMediaRemoved: (item: ProjectMediaItem) => void;
  onRestoreDefaults: () => void;
}

type UploadMode = 'image' | 'video-file' | 'video-url';

export function MediaModal({
  project,
  galleryMedia,
  hiddenDefaultCount,
  onClose,
  onMediaAdded,
  onMediaRemoved,
  onRestoreDefaults,
}: MediaModalProps) {
  const [mode, setMode] = useState<UploadMode>('image');
  const [label, setLabel] = useState('');
  const [caption, setCaption] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setError('');
    const picked = e.target.files?.[0] ?? null;
    if (!picked) {
      setFile(null);
      return;
    }

    if (mode === 'image' && !picked.type.startsWith('image/')) {
      setError('Please select a valid image file (PNG, JPG, WebP, or GIF).');
      return;
    }
    if (mode === 'video-file' && !picked.type.startsWith('video/')) {
      setError('Please select a valid video file (MP4, WebM, or MOV).');
      return;
    }

    setFile(picked);
    if (!label.trim()) {
      const cleanName = picked.name
        .replace(/\.[^.]+$/, '')
        .replace(/[_-]+/g, ' ');
      setLabel(cleanName.slice(0, 36));
    }
  };

  const handleModeSwitch = (next: UploadMode) => {
    retroAudio.play('select');
    setMode(next);
    setFile(null);
    setVideoUrl('');
    setError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanLabel =
      label.trim() ||
      (mode === 'image' ? 'Game Screenshot' : 'Gameplay Footage');
    const cleanCaption =
      caption.trim() || `Custom media added for ${project.title}.`;

    if (mode === 'image' || mode === 'video-file') {
      if (!file) {
        setError(
          mode === 'image'
            ? 'Choose a screenshot file from your device first.'
            : 'Choose a gameplay video file from your device first.'
        );
        return;
      }
    } else {
      const trimmed = videoUrl.trim();
      if (!trimmed || !/^https?:\/\//i.test(trimmed)) {
        setError(
          'Enter a valid http:// or https:// video link (YouTube, Vimeo, or direct MP4).'
        );
        return;
      }
    }

    setSaving(true);
    try {
      const record: StoredProjectMedia = {
        id: `${project.id}-${Date.now()}`,
        projectId: project.id,
        type: mode === 'image' ? 'image' : 'video',
        label: cleanLabel,
        caption: cleanCaption,
        blob: file ?? undefined,
        videoUrl: mode === 'video-url' ? videoUrl.trim() : undefined,
        mimeType: file?.type,
        createdAt: Date.now(),
      };

      await saveProjectMedia(record);
      retroAudio.play('confirm');
      onMediaAdded(record);
      setLabel('');
      setCaption('');
      setVideoUrl('');
      setFile(null);
    } catch {
      setError(
        'Could not save this file in your browser storage. Try a smaller file or a video link.'
      );
    } finally {
      setSaving(false);
    }
  };

  const embedPreview = mode === 'video-url' ? getVideoEmbedUrl(videoUrl) : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Manage media for ${project.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060407]/92 p-4 sm:p-6"
      onClick={() => {
        retroAudio.play('close');
        onClose();
      }}
    >
      <div
        className="animate-modal-enter pixel-frame-crimson max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-[#120e14]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b-2 border-[#2b222d] bg-[#0e0a10] px-5 py-4">
          <div>
            <p className="font-mono text-xs text-[#cf2a3c]">{project.title}</p>
            <h3 className="font-pixel mt-0.5 text-base tracking-wide text-[#f2ebe8]">
              Manage Game Media
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close media manager"
            onClick={() => {
              retroAudio.play('close');
              onClose();
            }}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#46323d] bg-[#1a131c] text-[#ede6e3] hover:border-[#cf2a3c]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-xs leading-relaxed text-[#a69a9d]">
            Add your own screenshots, local gameplay videos, or YouTube/Vimeo
            links, and remove any images or placeholders you don&apos;t need.
            Changes are saved locally in this browser.
          </p>

          {/* Mode Tabs */}
          <div className="mt-5 flex flex-wrap gap-1.5 border border-[#2b222d] bg-[#0b080d] p-1">
            <button
              type="button"
              onClick={() => handleModeSwitch('image')}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap px-3 py-2 text-xs font-medium transition-colors ${
                mode === 'image'
                  ? 'bg-[#9e1b29] text-[#f7f1ef]'
                  : 'text-[#a69a9d] hover:text-[#ede6e3]'
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              <span>Screenshot</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('video-file')}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap px-3 py-2 text-xs font-medium transition-colors ${
                mode === 'video-file'
                  ? 'bg-[#9e1b29] text-[#f7f1ef]'
                  : 'text-[#a69a9d] hover:text-[#ede6e3]'
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              <span>Video File</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('video-url')}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap px-3 py-2 text-xs font-medium transition-colors ${
                mode === 'video-url'
                  ? 'bg-[#9e1b29] text-[#f7f1ef]'
                  : 'text-[#a69a9d] hover:text-[#ede6e3]'
              }`}
            >
              <Link2 className="h-3.5 w-3.5" />
              <span>Video Link</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {mode !== 'video-url' ? (
              <div>
                <label className="block font-mono text-xs text-[#cbbec0]">
                  {mode === 'image'
                    ? 'Select Image (PNG, JPG, WebP, GIF)'
                    : 'Select Video (MP4, WebM, MOV)'}
                </label>
                <label className="mt-2 flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-[#46323d] bg-[#0a080b] px-4 py-7 text-center transition-colors hover:border-[#cf2a3c]">
                  <Upload className="h-5 w-5 text-[#cf2a3c]" />
                  <span className="mt-2 text-sm font-medium text-[#ede6e3]">
                    {file ? file.name : 'Click to choose a file'}
                  </span>
                  <span className="mt-1 text-xs text-[#8e8084]">
                    {file
                      ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
                      : mode === 'image'
                        ? 'Recommended: 16:9 game screenshot'
                        : 'Saved locally in your browser'}
                  </span>
                  <input
                    type="file"
                    accept={mode === 'image' ? 'image/*' : 'video/*'}
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              </div>
            ) : (
              <div>
                <label
                  htmlFor="media-video-url"
                  className="block font-mono text-xs text-[#cbbec0]"
                >
                  YouTube, Vimeo, or direct MP4 URL
                </label>
                <input
                  id="media-video-url"
                  type="url"
                  value={videoUrl}
                  onChange={(e) => {
                    setError('');
                    setVideoUrl(e.target.value);
                  }}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="mt-1.5 w-full border-2 border-[#352731] bg-[#0a080b] px-3 py-2.5 text-sm text-[#ede6e3] placeholder-[#685b60] focus:border-[#cf2a3c] focus:outline-none"
                />
                {embedPreview && (
                  <p className="mt-1.5 text-xs text-[#c4b8ba]">
                    Recognized as embeddable player link.
                  </p>
                )}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="media-label"
                  className="block font-mono text-xs text-[#cbbec0]"
                >
                  Tab Label
                </label>
                <input
                  id="media-label"
                  type="text"
                  maxLength={40}
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder={mode === 'image' ? 'Boss Arena' : 'Combat Clip'}
                  className="mt-1.5 w-full border-2 border-[#352731] bg-[#0a080b] px-3 py-2 text-sm text-[#ede6e3] placeholder-[#685b60] focus:border-[#cf2a3c] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="media-caption"
                  className="block font-mono text-xs text-[#cbbec0]"
                >
                  Caption
                </label>
                <input
                  id="media-caption"
                  type="text"
                  maxLength={140}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Short description of this scene"
                  className="mt-1.5 w-full border-2 border-[#352731] bg-[#0a080b] px-3 py-2 text-sm text-[#ede6e3] placeholder-[#685b60] focus:border-[#cf2a3c] focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <p className="border border-[#7a232e] bg-[#241014] px-3 py-2 text-xs text-[#f2b8bf]">
                {error}
              </p>
            )}

            <div className="flex justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  retroAudio.play('close');
                  onClose();
                }}
                className="pixel-btn-secondary px-4 py-2 text-xs font-medium"
              >
                Done
              </button>
              <button
                type="submit"
                disabled={saving}
                className="pixel-btn-primary px-5 py-2 font-pixel text-xs tracking-wider disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Add to Gallery'}
              </button>
            </div>
          </form>

          {/* All Current Gallery Media (Uploaded + Default) with Remove Controls */}
          <div className="mt-7 border-t border-[#2b222d] pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-pixel text-[11px] tracking-wider text-[#cbbec0]">
                Current Gallery Media ({galleryMedia.length})
              </h4>

              {hiddenDefaultCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    retroAudio.play('confirm');
                    onRestoreDefaults();
                  }}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#ded5d2] underline decoration-[#6b343d] underline-offset-4 transition-colors hover:text-[#cf2a3c]"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Restore defaults ({hiddenDefaultCount})</span>
                </button>
              )}
            </div>

            {galleryMedia.length === 0 ? (
              <p className="mt-3 border border-dashed border-[#3b2c36] bg-[#0d0a0f] px-4 py-5 text-center text-xs text-[#9a8e91]">
                No media items in this project gallery yet. Upload a screenshot
                or video above, or restore the default artwork.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-[#231b25] border border-[#2b222d] bg-[#0e0a10]">
                {galleryMedia.map((item) => {
                  const thumbSrc = item.type === 'video' ? undefined : item.src;
                  return (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="h-10 w-16 shrink-0 overflow-hidden border border-[#352731] bg-[#161118]">
                          {thumbSrc ? (
                            <img
                              src={thumbSrc}
                              alt=""
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-[#cf2a3c]">
                              <Film className="h-4 w-4" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-[#ede6e3]">
                            {item.label}
                          </p>
                          <p className="font-mono text-[11px] text-[#9a8e91]">
                            {item.type === 'video'
                              ? 'Gameplay Video'
                              : item.type === 'video-placeholder'
                                ? 'Video Placeholder'
                                : 'Screenshot'}
                            {' · '}
                            {item.isCustom ? 'Uploaded' : 'Default'}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          retroAudio.play('close');
                          onMediaRemoved(item);
                        }}
                        aria-label={`Remove ${item.label}`}
                        className="inline-flex h-8 shrink-0 items-center gap-1.5 border border-[#3e2930] bg-[#181014] px-2.5 text-xs font-medium text-[#cbbec0] transition-colors hover:border-[#cf2a3c] hover:text-[#cf2a3c]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Remove</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
