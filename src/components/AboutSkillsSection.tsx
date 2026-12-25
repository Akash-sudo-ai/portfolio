import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Camera, Trash2 } from 'lucide-react';
import {
  ABOUT,
  CORE_STRENGTHS,
  EDUCATION,
  PROFILE,
  SKILL_GROUPS,
} from '../data/portfolioData';
import {
  deleteProfilePhoto,
  getProfilePhoto,
  saveProfilePhoto,
} from '../utils/mediaStore';
import { retroAudio } from '../utils/retroAudio';

export function AboutSkillsSection() {
  const [selectedSkillGroup, setSelectedSkillGroup] = useState<string>('all');
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState('');
  const photoObjectUrlRef = useRef<string | null>(null);

  useEffect(() => {
    let active = true;

    getProfilePhoto().then((stored) => {
      if (!active || !stored) return;
      const url = URL.createObjectURL(stored.blob);
      photoObjectUrlRef.current = url;
      setCustomPhotoUrl(url);
    });

    return () => {
      active = false;
      if (photoObjectUrlRef.current) {
        URL.revokeObjectURL(photoObjectUrlRef.current);
        photoObjectUrlRef.current = null;
      }
    };
  }, []);

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    setPhotoError('');
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setPhotoError('Please choose a PNG, JPG, or WebP photo.');
      return;
    }

    try {
      await saveProfilePhoto(file);
      if (photoObjectUrlRef.current) {
        URL.revokeObjectURL(photoObjectUrlRef.current);
      }
      const nextUrl = URL.createObjectURL(file);
      photoObjectUrlRef.current = nextUrl;
      setCustomPhotoUrl(nextUrl);
      retroAudio.play('confirm');
    } catch {
      setPhotoError('Could not save photo in browser storage.');
    }
  };

  const handleRemovePhoto = async () => {
    try {
      await deleteProfilePhoto();
      if (photoObjectUrlRef.current) {
        URL.revokeObjectURL(photoObjectUrlRef.current);
        photoObjectUrlRef.current = null;
      }
      setCustomPhotoUrl(null);
      retroAudio.play('close');
    } catch {
      setPhotoError('Could not remove saved photo.');
    }
  };

  const displayPhoto = customPhotoUrl || PROFILE.profilePhoto || '';

  const visibleSkillGroups =
    selectedSkillGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedSkillGroup);

  return (
    <>
      {/* ABOUT ME */}
      <section
        id="about"
        className="relative border-b-2 border-[#231b25] bg-[#0c090e] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs tracking-wider text-[#cf2a3c]">
                Profile
              </p>
              <h2
                className="font-pixel mt-2 text-2xl tracking-wide text-[#f2ebe8] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {ABOUT.name}
              </h2>
              <p className="mt-3 text-sm font-semibold text-[#cf2a3c]">
                {ABOUT.professionalTitle}
              </p>

              {/* Editable Developer Photo Frame */}
              <div className="pixel-frame mt-7 bg-[#130f15] p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="relative h-28 w-28 shrink-0 overflow-hidden border-2 border-[#46323d] bg-[#0b080d]">
                    {displayPhoto ? (
                      <img
                        src={displayPhoto}
                        alt={`Portrait of ${ABOUT.name}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#18111a] text-center">
                        <span className="font-pixel text-2xl tracking-wider text-[#cf2a3c]">
                          AA
                        </span>
                        <span className="mt-1 font-mono text-[10px] text-[#8e8084]">
                          No photo
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-pixel text-[11px] tracking-wider text-[#ede6e3]">
                      Developer Photo
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#a69a9d]">
                      Upload your own portrait photo. Saved locally in this browser.
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <label className="pixel-btn-secondary inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-medium">
                        <Camera className="h-3.5 w-3.5 text-[#cf2a3c]" />
                        <span>{displayPhoto ? 'Change Photo' : 'Upload Photo'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="sr-only"
                        />
                      </label>
                      {customPhotoUrl && (
                        <button
                          type="button"
                          onClick={handleRemovePhoto}
                          aria-label="Remove uploaded photo"
                          className="inline-flex h-8 w-8 items-center justify-center border border-[#3e2930] bg-[#181014] text-[#cbbec0] transition-colors hover:border-[#cf2a3c] hover:text-[#cf2a3c]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                    {photoError && (
                      <p className="mt-2 text-xs text-[#f2b8bf]">{photoError}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Quick Identity Card */}
              <div className="pixel-frame mt-5 bg-[#130f15] p-5">
                <dl className="divide-y divide-[#251d27] text-sm">
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-[#9a8e91]">Primary Engine</dt>
                    <dd className="font-medium text-[#ede6e3]">Unity (C#)</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-[#9a8e91]">Level Design</dt>
                    <dd className="font-medium text-[#ede6e3]">LDtk &amp; 3D Layouts</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-[#9a8e91]">Degree</dt>
                    <dd className="text-right font-medium text-[#ede6e3]">
                      B.Tech CSE &amp; Design
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-[#9a8e91]">Graduation</dt>
                    <dd className="font-mono text-[#ede6e3] tabular-nums">
                      {EDUCATION.expectedGraduation}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-[#9a8e91]">Long-Term Goal</dt>
                    <dd className="text-right font-medium text-[#ede6e3]">
                      Independent Game Studio
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-7">
              <div>
                <h3 className="font-pixel text-xs tracking-wider text-[#ded5d2]">
                  Professional Summary
                </h3>
                <p className="mt-3 text-[15px] leading-[1.75] text-[#c4b8ba] sm:text-base">
                  {ABOUT.summary}
                </p>
              </div>

              <div className="border-t border-[#261e28] pt-7">
                <h3 className="font-pixel text-xs tracking-wider text-[#ded5d2]">
                  Development Philosophy
                </h3>
                <p className="mt-3 text-[15px] leading-[1.75] text-[#ded5d2] sm:text-base">
                  &ldquo;{ABOUT.philosophy}&rdquo;
                </p>
                <p className="mt-4 text-sm leading-[1.7] text-[#a69a9d]">
                  {ABOUT.ambition}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL SKILLS – PLAYER ATTRIBUTES (No fake percentages/ratings) */}
      <section
        id="skills"
        className="pixel-grid-bg relative border-b-2 border-[#231b25] bg-[#09070a] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#cf2a3c]">
                Player Attributes
              </p>
              <h2
                className="font-pixel mt-2 text-2xl tracking-wide text-[#f2ebe8] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Technical Skills
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter skill categories"
              className="flex flex-wrap gap-1.5 border-2 border-[#2b222d] bg-[#130f15] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedSkillGroup === 'all'}
                onMouseEnter={() => retroAudio.play('hover')}
                onClick={() => {
                  retroAudio.play('select');
                  setSelectedSkillGroup('all');
                }}
                className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedSkillGroup === 'all'
                    ? 'bg-[#9e1b29] text-[#f7f1ef]'
                    : 'text-[#a69a9d] hover:bg-[#1e1721] hover:text-[#ede6e3]'
                }`}
              >
                All
              </button>
              {SKILL_GROUPS.map((group) => {
                const active = selectedSkillGroup === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onMouseEnter={() => retroAudio.play('hover')}
                    onClick={() => {
                      retroAudio.play('select');
                      setSelectedSkillGroup(group.id);
                    }}
                    className={`shrink-0 whitespace-nowrap px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#9e1b29] text-[#f7f1ef]'
                        : 'text-[#a69a9d] hover:bg-[#1e1721] hover:text-[#ede6e3]'
                    }`}
                  >
                    {group.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleSkillGroups.map((group) => (
              <div
                key={group.id}
                className="pixel-frame bg-[#120e14] p-5"
              >
                <p className="font-mono text-[11px] text-[#9a8e91]">
                  {group.categoryLabel}
                </p>
                <h3 className="font-pixel mt-2 text-sm tracking-wider text-[#cf2a3c]">
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-2.5 border-t border-[#251d27] pt-4 text-sm text-[#ded5d2]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#cf2a3c]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* EDUCATION — RETRO PROGRESSION TIMELINE */}
          <div className="mt-24 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs tracking-wider text-[#cf2a3c]">
                Education &amp; Progression
              </p>
              <h2 className="font-pixel mt-2 text-2xl tracking-wide text-[#f2ebe8] sm:text-3xl">
                Timeline
              </h2>
              <div className="pixel-frame mt-6 bg-[#120e14] p-5">
                <p className="font-pixel text-xs tracking-wider text-[#cf2a3c]">
                  Academic Track
                </p>
                <p className="mt-3 text-base font-semibold text-[#f2ebe8]">
                  {EDUCATION.degree}
                </p>
                <p className="mt-1 text-sm text-[#c4b8ba]">
                  {EDUCATION.institution}
                </p>
                <p className="mt-3 font-mono text-xs text-[#a69a9d]">
                  Expected graduation:{' '}
                  <span className="tabular-nums text-[#ede6e3]">
                    {EDUCATION.expectedGraduation}
                  </span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-[2px] before:bg-[#2b222d]">
                {EDUCATION.timeline.map((step, idx) => (
                  <li key={idx} className="relative pl-8">
                    <span
                      aria-hidden="true"
                      className={`absolute top-1.5 left-0 h-4 w-4 border-2 ${
                        idx === 2
                          ? 'border-[#cf2a3c] bg-[#9e1b29]'
                          : 'border-[#5a424d] bg-[#141016]'
                      }`}
                    />
                    <p className="font-mono text-xs text-[#cf2a3c]">{step.period}</p>
                    <h3 className="mt-1 text-base font-semibold text-[#f2ebe8]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#b9adaf]">{step.subtitle}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#9f9396]">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* CORE STRENGTHS — UNLOCKED ACHIEVEMENTS */}
          <div className="mt-24">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-wider text-[#cf2a3c]">
                Unlocked Abilities
              </p>
              <h2 className="font-pixel mt-2 text-2xl tracking-wide text-[#f2ebe8] sm:text-3xl">
                Core Strengths
              </h2>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CORE_STRENGTHS.map((strength) => (
                <div
                  key={strength.id}
                  className="pixel-frame bg-[#120e14] p-5"
                >
                  <p className="font-mono text-xs text-[#cf2a3c] tabular-nums">
                    {strength.code}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-[#f2ebe8]">
                    {strength.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a69a9d]">
                    {strength.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
