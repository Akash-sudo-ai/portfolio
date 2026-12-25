import { useState } from 'react';
import {
  ABOUT,
  CORE_STRENGTHS,
  EDUCATION,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { retroAudio } from '../utils/retroAudio';
import { StageReveal } from './StageReveal';

export function AboutSkillsSection() {
  const [selectedSkillGroup, setSelectedSkillGroup] = useState<string>('all');

  const visibleSkillGroups =
    selectedSkillGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedSkillGroup);

  return (
    <>
      {/* ABOUT ME */}
      <section
        id="about"
        className="stage-surface-about relative py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#d6ad6e]">Profile</p>
              <h2
                className="font-display mt-2 text-3xl font-bold tracking-tight text-[#f3eeea] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {ABOUT.name}
              </h2>
              <p className="mt-2.5 text-sm font-semibold text-[#e03c4e]">
                {ABOUT.professionalTitle}
              </p>

              {/* Quick Identity Card */}
              <div className="pixel-frame mt-7 bg-[#110f16]/90 p-5">
                <dl className="divide-y divide-[#231e2a] text-sm">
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
                <h3 className="font-display text-sm font-semibold text-[#f3eeea]">
                  Professional Summary
                </h3>
                <p className="mt-3 text-[15px] leading-[1.75] text-[#c4b9c0] sm:text-base">
                  {ABOUT.summary}
                </p>
              </div>

              <div className="border-t border-[#231e2a] pt-7">
                <h3 className="font-display text-sm font-semibold text-[#f3eeea]">
                  Development Philosophy
                </h3>
                <p className="mt-3 text-[15px] leading-[1.75] text-[#ded5d8] sm:text-base">
                  &ldquo;{ABOUT.philosophy}&rdquo;
                </p>
                <p className="mt-4 text-sm leading-[1.7] text-[#a99ea6]">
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
        className="pixel-grid-bg relative bg-[#09070f]/30 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs text-[#d6ad6e]">Skills</p>
              <h2
                className="font-display mt-2 text-3xl font-bold tracking-tight text-[#f3eeea] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Technical Skills
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter skill categories"
              className="flex flex-wrap gap-1 rounded-md border border-[#26202e] bg-[#110f16]/90 p-1"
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
                className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedSkillGroup === 'all'
                    ? 'bg-[#c82a3b] text-[#fff9f7]'
                    : 'text-[#a99ea6] hover:bg-[#1c1824] hover:text-[#f3eeea]'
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
                    className={`shrink-0 whitespace-nowrap rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#c82a3b] text-[#fff9f7]'
                        : 'text-[#a99ea6] hover:bg-[#1c1824] hover:text-[#f3eeea]'
                    }`}
                  >
                    {group.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleSkillGroups.map((group, idx) => (
              <StageReveal key={group.id} delayMs={idx * 45}>
                <div className="pixel-frame pixel-card-hover h-full bg-[#110f16]/90 p-5">
                  <p className="relative z-10 font-mono text-[11px] text-[#9f949d]">
                    {group.categoryLabel}
                  </p>
                  <h3 className="font-display relative z-10 mt-2 text-lg font-semibold tracking-tight text-[#d6ad6e]">
                    {group.title}
                  </h3>
                  <ul className="relative z-10 mt-5 space-y-2.5 border-t border-[#231e2a] pt-4 text-sm text-[#e4dce0]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#c82a3b]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StageReveal>
            ))}
          </div>

          {/* EDUCATION — PROGRESSION TIMELINE */}
          <div className="mt-24 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#d6ad6e]">Education</p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#f3eeea] sm:text-3xl">
                Timeline
              </h2>
              <div className="pixel-frame mt-6 bg-[#110f16]/90 p-5">
                <p className="font-mono text-[11px] text-[#d6ad6e]">
                  Academic Track
                </p>
                <p className="mt-2.5 text-base font-semibold text-[#f3eeea]">
                  {EDUCATION.degree}
                </p>
                <p className="mt-1 text-sm text-[#c4b9c0]">
                  {EDUCATION.institution}
                </p>
                <p className="mt-3 font-mono text-xs text-[#a99ea6]">
                  Expected graduation:{' '}
                  <span className="tabular-nums text-[#f3eeea]">
                    {EDUCATION.expectedGraduation}
                  </span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="relative space-y-7 before:absolute before:top-2 before:bottom-2 before:left-[6px] before:w-[1px] before:bg-[#2a2433]">
                {EDUCATION.timeline.map((step, idx) => (
                  <li key={idx} className="relative pl-8">
                    <span
                      aria-hidden="true"
                      className={`absolute top-1.5 left-0 h-3.5 w-3.5 rounded-full border ${
                        idx === 2
                          ? 'border-[#e03c4e] bg-[#c82a3b]'
                          : 'border-[#4a3e54] bg-[#110f16]'
                      }`}
                    />
                    <p className="font-mono text-xs text-[#d6ad6e]">{step.period}</p>
                    <h3 className="mt-1 text-base font-semibold text-[#f3eeea]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#b9aeb5]">{step.subtitle}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#9f949d]">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* CORE STRENGTHS */}
          <div className="mt-24">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#d6ad6e]">Capabilities</p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#f3eeea] sm:text-3xl">
                Core Strengths
              </h2>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CORE_STRENGTHS.map((strength, idx) => (
                <StageReveal key={strength.id} delayMs={idx * 40}>
                  <div className="pixel-frame pixel-card-hover h-full bg-[#110f16]/90 p-5">
                    <p className="relative z-10 font-mono text-xs text-[#d6ad6e] tabular-nums">
                      {strength.code}
                    </p>
                    <h3 className="font-display relative z-10 mt-2 text-base font-semibold tracking-tight text-[#f3eeea]">
                      {strength.title}
                    </h3>
                    <p className="relative z-10 mt-2 text-sm leading-relaxed text-[#a99ea6]">
                      {strength.description}
                    </p>
                  </div>
                </StageReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
