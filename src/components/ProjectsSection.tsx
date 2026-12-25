import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Maximize2,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
  type ProjectMediaItem,
} from '../data/portfolioData';
import {
  deleteProjectMedia,
  getAllProjectMedia,
  type StoredProjectMedia,
} from '../utils/mediaStore';
import { retroAudio } from '../utils/retroAudio';
import { MediaModal } from './MediaModal';
import { MediaViewer } from './MediaViewer';

const HIDDEN_MEDIA_KEY = 'akash-portfolio-hidden-media';

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'completed', label: 'Completed' },
  { id: 'in-development', label: 'In Development' },
  { id: 'unity', label: 'Unity' },
  { id: 'browser', label: 'Browser' },
];

function loadHiddenIds(): string[] {
  try {
    const raw = window.localStorage.getItem(HIDDEN_MEDIA_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

function hydrateStoredItem(
  record: StoredProjectMedia,
  createdUrls: string[]
): ProjectMediaItem {
  const objectUrl = record.blob ? URL.createObjectURL(record.blob) : undefined;
  if (objectUrl) createdUrls.push(objectUrl);

  return {
    id: record.id,
    label: record.label,
    caption: record.caption,
    type: record.type,
    src: record.type === 'image' ? objectUrl : undefined,
    videoUrl: record.type === 'video' ? objectUrl ?? record.videoUrl : undefined,
    alt: record.caption || record.label,
    isCustom: true,
  };
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [selectedMediaIndex, setSelectedMediaIndex] = useState<Record<string, number>>({});
  const [expandedProject, setExpandedProject] = useState<Record<string, boolean>>({});
  const [customMediaByProject, setCustomMediaByProject] = useState<
    Record<string, ProjectMediaItem[]>
  >({});
  const [hiddenMediaIds, setHiddenMediaIds] = useState<string[]>(() =>
    loadHiddenIds()
  );
  const [managingProject, setManagingProject] = useState<ProjectItem | null>(null);
  const [lightbox, setLightbox] = useState<{
    project: ProjectItem;
    media: ProjectMediaItem;
  } | null>(null);
  const objectUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        HIDDEN_MEDIA_KEY,
        JSON.stringify(hiddenMediaIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [hiddenMediaIds]);

  useEffect(() => {
    let active = true;

    getAllProjectMedia().then((records) => {
      if (!active) return;
      const grouped: Record<string, ProjectMediaItem[]> = {};
      for (const rec of records) {
        const item = hydrateStoredItem(rec, objectUrlsRef.current);
        grouped[rec.projectId] = grouped[rec.projectId] ?? [];
        grouped[rec.projectId].push(item);
      }
      setCustomMediaByProject(grouped);
    });

    return () => {
      active = false;
      for (const url of objectUrlsRef.current) {
        URL.revokeObjectURL(url);
      }
      objectUrlsRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (!lightbox && !managingProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        retroAudio.play('close');
        setLightbox(null);
        setManagingProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox, managingProject]);

  const visibleProjects = PROJECTS.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'completed' || filter === 'in-development') {
      return project.statusKey === filter;
    }
    return project.platformKey === filter;
  });

  const handleFilterChange = (next: ProjectCategory) => {
    retroAudio.play('select');
    setFilter(next);
  };

  const openLightbox = (project: ProjectItem, media: ProjectMediaItem) => {
    retroAudio.play('open');
    setLightbox({ project, media });
  };

  const closeLightbox = () => {
    retroAudio.play('close');
    setLightbox(null);
  };

  const handleMediaAdded = (record: StoredProjectMedia) => {
    const newItem = hydrateStoredItem(record, objectUrlsRef.current);
    setCustomMediaByProject((prev) => {
      const existing = prev[record.projectId] ?? [];
      return {
        ...prev,
        [record.projectId]: [...existing, newItem],
      };
    });
    setSelectedMediaIndex((prev) => ({
      ...prev,
      [record.projectId]: 0,
    }));
  };

  const handleMediaRemoved = async (
    projectId: string,
    item: ProjectMediaItem
  ) => {
    retroAudio.play('close');

    if (item.isCustom) {
      await deleteProjectMedia(item.id);
      setCustomMediaByProject((prev) => {
        const existing = prev[projectId] ?? [];
        const removed = existing.find((m) => m.id === item.id);
        const urlToRevoke = removed?.src ?? removed?.videoUrl;
        if (urlToRevoke && urlToRevoke.startsWith('blob:')) {
          URL.revokeObjectURL(urlToRevoke);
        }
        return {
          ...prev,
          [projectId]: existing.filter((m) => m.id !== item.id),
        };
      });
    } else {
      setHiddenMediaIds((prev) =>
        prev.includes(item.id) ? prev : [...prev, item.id]
      );
    }

    if (lightbox?.media.id === item.id) {
      setLightbox(null);
    }

    setSelectedMediaIndex((prev) => ({ ...prev, [projectId]: 0 }));
  };

  const handleRestoreDefaults = (project: ProjectItem) => {
    const defaultIds = new Set(project.media.map((m) => m.id));
    setHiddenMediaIds((prev) => prev.filter((id) => !defaultIds.has(id)));
    setSelectedMediaIndex((prev) => ({ ...prev, [project.id]: 0 }));
  };

  const getProjectGallery = (project: ProjectItem) => {
    const customItems = customMediaByProject[project.id] ?? [];
    const defaultVisible = project.media.filter(
      (item) => !hiddenMediaIds.includes(item.id)
    );
    const hiddenDefaultCount = project.media.length - defaultVisible.length;
    return {
      galleryMedia: [...customItems].reverse().concat(defaultVisible),
      hiddenDefaultCount,
    };
  };

  return (
    <section
      id="projects"
      className="relative border-b-2 border-[#231b25] bg-[#0c090e] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#cf2a3c]">
              Selected Works
            </p>
            <h2
              className="font-pixel mt-2 text-2xl tracking-wide text-[#f2ebe8] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Worlds I&apos;ve Created
            </h2>
          </div>

          {/* Functional Project Filters */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-1.5 border-2 border-[#2b222d] bg-[#130f15] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onMouseEnter={() => retroAudio.play('hover')}
                  onClick={() => handleFilterChange(option.id)}
                  className={`shrink-0 whitespace-nowrap px-3 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                    active
                      ? 'bg-[#9e1b29] text-[#f7f1ef]'
                      : 'text-[#a69a9d] hover:bg-[#1e1721] hover:text-[#ede6e3]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Showcases */}
        <div className="mt-14 space-y-16">
          {visibleProjects.map((project, idx) => {
            const { galleryMedia, hiddenDefaultCount } =
              getProjectGallery(project);
            const mediaIdx = Math.min(
              selectedMediaIndex[project.id] ?? 0,
              Math.max(0, galleryMedia.length - 1)
            );
            const currentMedia = galleryMedia[mediaIdx] ?? null;
            const showFullDetails = expandedProject[project.id] ?? idx < 2;

            return (
              <article
                key={project.id}
                className="pixel-frame bg-[#120e14] p-5 sm:p-8"
              >
                {/* Project Header Meta */}
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#2a202c] pb-5">
                  <div>
                    <p className="font-mono text-xs tracking-wide text-[#a69a9d]">
                      <span>Project {project.number}</span>
                      <span className="mx-2 text-[#5e4d53]" aria-hidden="true">·</span>
                      <span
                        className={
                          project.statusKey === 'in-development'
                            ? 'text-[#d99a4a]'
                            : 'text-[#cf2a3c]'
                        }
                      >
                        {project.statusLabel}
                      </span>
                      <span className="mx-2 text-[#5e4d53]" aria-hidden="true">·</span>
                      <span>{project.engineOrPlatform}</span>
                    </p>
                    <h3 className="font-pixel mt-2 text-2xl tracking-wide text-[#f2ebe8] sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#cbbec0]">
                      {project.genre}
                      <span className="mx-2 text-[#5e4d53]" aria-hidden="true">·</span>
                      <span className="text-[#9a8e91]">{project.releaseNote}</span>
                    </p>
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => retroAudio.play('hover')}
                    onClick={() => retroAudio.play('confirm')}
                    className="pixel-btn-primary inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap px-5 py-2.5 font-pixel text-[11px] tracking-wider"
                  >
                    <span>{project.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                {/* Main Split Showcase */}
                <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-start">
                  {/* Visual Media Showcase */}
                  <div className="lg:col-span-7">
                    <div className="group relative aspect-video overflow-hidden border-2 border-[#352731] bg-[#0a080b]">
                      {currentMedia ? (
                        <>
                          <MediaViewer
                            media={currentMedia}
                            onAddVideoClick={() => {
                              retroAudio.play('open');
                              setManagingProject(project);
                            }}
                          />

                          <div className="absolute right-3 bottom-3 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                handleMediaRemoved(project.id, currentMedia)
                              }
                              aria-label={`Remove ${currentMedia.label}`}
                              className="inline-flex items-center gap-1.5 border border-[#5e3139] bg-[#160b0f]/92 px-2.5 py-1.5 text-[11px] font-medium text-[#f0d8dc] transition-colors hover:border-[#cf2a3c] hover:text-[#ffffff]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Remove</span>
                            </button>

                            {currentMedia.type !== 'video-placeholder' && (
                              <button
                                type="button"
                                onClick={() =>
                                  openLightbox(project, currentMedia)
                                }
                                aria-label={`Inspect ${project.title} — ${currentMedia.label}`}
                                className="inline-flex items-center gap-1.5 border border-[#46323d] bg-[#09070a]/90 px-2.5 py-1.5 text-[11px] font-medium text-[#ede6e3] transition-colors hover:border-[#cf2a3c]"
                              >
                                <Maximize2 className="h-3.5 w-3.5" />
                                <span>Expand</span>
                              </button>
                            )}
                          </div>
                        </>
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                          <p className="font-pixel text-xs tracking-wider text-[#ede6e3]">
                            No Media Added
                          </p>
                          <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#9a8e91]">
                            Add your own screenshots or gameplay footage for{' '}
                            {project.title}, or restore the default visuals.
                          </p>
                          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => {
                                retroAudio.play('open');
                                setManagingProject(project);
                              }}
                              className="pixel-btn-primary px-4 py-2 font-pixel text-[10px] tracking-wider"
                            >
                              Add Media
                            </button>
                            {hiddenDefaultCount > 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  retroAudio.play('confirm');
                                  handleRestoreDefaults(project);
                                }}
                                className="pixel-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium"
                              >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>Restore Defaults</span>
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {currentMedia && (
                      <p className="mt-3 text-xs leading-relaxed text-[#a69a9d]">
                        <span className="font-semibold text-[#ded5d2]">
                          {currentMedia.label}:
                        </span>{' '}
                        {currentMedia.caption}
                      </p>
                    )}

                    {/* Gallery Switcher + Manage Media Trigger */}
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {galleryMedia.map((item, mIdx) => {
                        const selected = mIdx === mediaIdx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => retroAudio.play('hover')}
                            onClick={() => {
                              retroAudio.play('select');
                              setSelectedMediaIndex((prev) => ({
                                ...prev,
                                [project.id]: mIdx,
                              }));
                            }}
                            className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                              selected
                                ? 'border-[#cf2a3c] bg-[#2a1318] text-[#f2ebe8]'
                                : 'border-[#33262f] bg-[#161118] text-[#a69a9d] hover:border-[#5e3844] hover:text-[#ede6e3]'
                            }`}
                          >
                            {item.type === 'video' ||
                            item.type === 'video-placeholder'
                              ? '▶ '
                              : ''}
                            {item.label}
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        onMouseEnter={() => retroAudio.play('hover')}
                        onClick={() => {
                          retroAudio.play('open');
                          setManagingProject(project);
                        }}
                        className="inline-flex items-center gap-1.5 border border-dashed border-[#6b4652] bg-[#161118] px-3 py-1.5 text-xs font-medium text-[#ede6e3] transition-colors hover:border-[#cf2a3c] hover:text-[#cf2a3c]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add / Manage Media</span>
                      </button>
                    </div>
                  </div>

                  {/* Description & Systems Column */}
                  <div className="lg:col-span-5">
                    <p className="text-[15px] leading-[1.7] text-[#ded5d2]">
                      {project.description}
                    </p>

                    {project.note && (
                      <p className="mt-4 border border-[#4a3221] bg-[#1b130e] px-4 py-3 text-xs leading-relaxed text-[#e6c499]">
                        {project.note}
                      </p>
                    )}

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#b9adaf]">
                      {project.summaryBullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#b52131]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {(project.implementedSystems?.length ||
                      project.systemGroups?.length) && (
                      <button
                        type="button"
                        onClick={() => {
                          retroAudio.play('toggle');
                          setExpandedProject((prev) => ({
                            ...prev,
                            [project.id]: !showFullDetails,
                          }));
                        }}
                        className="mt-6 inline-flex items-center gap-2 border-b border-[#9e1b29] pb-1 font-mono text-xs font-medium text-[#ede6e3] transition-colors hover:text-[#cf2a3c]"
                      >
                        {showFullDetails
                          ? 'Hide full systems breakdown'
                          : 'View full systems breakdown'}
                      </button>
                    )}
                  </div>
                </div>

                {/* Expandable Full Systems Breakdown */}
                {showFullDetails && project.implementedSystems && (
                  <div className="mt-8 border-t border-[#2a202c] pt-6">
                    <h4 className="font-pixel text-xs tracking-wider text-[#ded5d2]">
                      Implemented Systems
                    </h4>
                    <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {project.implementedSystems.map((sys, sIdx) => (
                        <li
                          key={sIdx}
                          className="flex items-start gap-2.5 text-sm text-[#c4b8ba]"
                        >
                          <span className="font-mono text-[11px] text-[#cf2a3c] tabular-nums">
                            {String(sIdx + 1).padStart(2, '0')}
                          </span>
                          <span>{sys}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {showFullDetails && project.systemGroups && (
                  <div className="mt-8 border-t border-[#2a202c] pt-6">
                    <h4 className="font-pixel text-xs tracking-wider text-[#ded5d2]">
                      Implemented Gameplay Systems (Active Development)
                    </h4>
                    <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {project.systemGroups.map((group) => (
                        <div
                          key={group.title}
                          className="border border-[#2b222d] bg-[#161118] p-4"
                        >
                          <h5 className="font-pixel text-[11px] tracking-wider text-[#cf2a3c]">
                            {group.title}
                          </h5>
                          <ul className="mt-3 space-y-1.5 text-sm text-[#c4b8ba]">
                            {group.items.map((item) => (
                              <li key={item} className="flex gap-2">
                                <span aria-hidden="true" className="text-[#7c5d64]">–</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Add / Manage Custom Game Media Modal */}
      {managingProject && (
        <MediaModal
          project={managingProject}
          galleryMedia={getProjectGallery(managingProject).galleryMedia}
          hiddenDefaultCount={
            getProjectGallery(managingProject).hiddenDefaultCount
          }
          onClose={() => setManagingProject(null)}
          onMediaAdded={handleMediaAdded}
          onMediaRemoved={(item) =>
            handleMediaRemoved(managingProject.id, item)
          }
          onRestoreDefaults={() => handleRestoreDefaults(managingProject)}
        />
      )}

      {/* Lightbox Media Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.project.title} media viewer`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060407]/92 p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="animate-modal-enter pixel-frame-crimson relative w-full max-w-4xl bg-[#110d13] p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#2b222d] pb-3">
              <p className="font-mono text-xs text-[#cf2a3c]">
                {lightbox.project.title} · {lightbox.media.label}
              </p>
              <button
                type="button"
                aria-label="Close viewer"
                onClick={closeLightbox}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#46323d] bg-[#1a131c] text-[#ede6e3] hover:border-[#cf2a3c]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 aspect-video overflow-hidden border border-[#2b222d] bg-[#09070a]">
              <MediaViewer media={lightbox.media} />
            </div>
            <p className="mt-3 text-sm text-[#c4b8ba]">{lightbox.media.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
