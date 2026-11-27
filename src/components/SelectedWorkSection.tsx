import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { MagneticControl } from './MagneticControl';
import { ProjectPreviewMedia } from './ProjectPreviewMedia';

interface SelectedWorkSectionProps {
  reducedMotion: boolean;
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: Array<'All' | ProjectCategory> = ['All', 'Industrial', 'Editorial', 'Commerce'];

export function SelectedWorkSection({
  reducedMotion,
  onSelectProject,
}: SelectedWorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [activeProjectId, setActiveProjectId] = useState<string>(PROJECTS[0].id);
  const [activePreviewSlug, setActivePreviewSlug] = useState<string | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const focusedProject =
    filteredProjects.find((p) => p.id === activeProjectId) ?? filteredProjects[0] ?? PROJECTS[0];

  const handleCategoryChange = (cat: 'All' | ProjectCategory) => {
    setActiveCategory(cat);
    const nextList = cat === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
    if (nextList[0]) {
      setActiveProjectId(nextList[0].id);
    }
  };

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="relative bg-[#F0F2F8] text-[#08090D] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-14">
        {/* Chapter Header + Filter Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#08090D]/15 pb-8">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono-tech text-[#08090D]/65">
              <span>02</span>
              <span aria-hidden="true">/</span>
              <span>Selected Work</span>
              <span aria-hidden="true">·</span>
              <span>厳選作品展示</span>
            </div>
            <h2
              id="selected-work-heading"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#08090D] [text-wrap:balance]"
            >
              Interactive Project Index
            </h2>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div
              role="group"
              aria-label="Filter projects by discipline"
              className="inline-flex flex-wrap items-center gap-1 bg-[#08090D]/[0.06] p-1"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    aria-pressed={isSelected}
                    className={`min-h-[40px] px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#08090D] text-[#F0F2F8]'
                        : 'text-[#08090D]/75 hover:text-[#08090D]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Desktop Split: Oversized Interactive Index + Sticky Clip-Path Exhibition Preview Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Oversized Typographic Project Index */}
          <div className="lg:col-span-6 border-t border-[#08090D]/20">
            {filteredProjects.map((project) => {
              const isFocused = focusedProject.id === project.id;
              return (
                <article
                  key={project.id}
                  onMouseEnter={() => setActiveProjectId(project.id)}
                  className="group relative border-b border-[#08090D]/15 py-7 sm:py-9 transition-colors"
                >
                  {/* Animated Expanding Accent Hairline */}
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: project.atmosphere.accent }}
                    className={`absolute bottom-0 left-0 h-[2px] w-full origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isFocused ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />

                  <div className="flex items-start gap-5 sm:gap-7">
                    <span
                      style={{ color: isFocused ? project.atmosphere.accent : undefined }}
                      className={`font-display text-4xl sm:text-5xl font-extrabold tabular-nums leading-none transition-colors duration-300 ${
                        isFocused ? '' : 'text-[#08090D]/25'
                      }`}
                    >
                      {project.indexNumber}
                    </span>

                    <div className="flex-1 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech text-[#08090D]/60">
                        <span>
                          {project.category} · {project.year}
                        </span>
                        <span>{project.japaneseTag}</span>
                      </div>

                      {/* Interactive Focus/Select Headline Button */}
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#08090D]">
                        <button
                          type="button"
                          onFocus={() => setActiveProjectId(project.id)}
                          onClick={() => {
                            setActiveProjectId(project.id);
                            onSelectProject(project);
                          }}
                          className="text-left hover:text-[#367BFF] transition-colors cursor-pointer inline-flex items-center gap-2"
                        >
                          <span>{project.title}</span>
                          <ArrowUpRight
                            className={`w-5 h-5 transition-transform duration-200 ${
                              isFocused ? 'translate-x-0.5 -translate-y-0.5 text-[#367BFF]' : 'opacity-40'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>

                      <p className="text-sm text-[#08090D]/75 leading-relaxed">
                        {project.description}
                      </p>

                      <p className="text-xs font-mono-tech text-[#08090D]/60">
                        {project.stack.join(' · ')}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-2 min-h-[42px] bg-[#08090D] hover:bg-[#367BFF] text-[#F0F2F8] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <span>Open Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>

                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[42px] px-2 text-xs font-medium text-[#08090D] hover:text-[#367BFF] underline underline-offset-4 transition-colors"
                        >
                          <span>Visit Live Site</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>

                      {/* Mobile Inline Preview Plate (touch-friendly without depending on hover) */}
                      <div className="lg:hidden pt-3">
                        <div className="border border-[#08090D]/15 bg-[#08090D]">
                          <ProjectPreviewMedia
                            slug={`${project.slug}-mobile`}
                            title={project.title}
                            thumbnail={project.thumbnail}
                            thumbnailAlt={project.thumbnailAlt}
                            previewVideo={project.previewVideo}
                            reducedMotion={reducedMotion}
                            activePreviewSlug={activePreviewSlug}
                            onActivatePreview={setActivePreviewSlug}
                            aspectClass="aspect-[16/10]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Column: Sticky Live Exhibition Preview Viewport with Clip-Path Shutter Wipe */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-24">
            <div
              style={{ backgroundColor: focusedProject.atmosphere.surface }}
              className="p-6 xl:p-8 text-[#F0F2F8] transition-colors duration-500 border border-[#08090D]/15"
            >
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/15 text-xs font-mono-tech">
                <span style={{ color: focusedProject.atmosphere.accent }}>
                  Exhibit {focusedProject.indexNumber} · {focusedProject.category}
                </span>
                <span className="text-[#C5CAD6]">{focusedProject.japaneseTag}</span>
              </div>

              <div className="mt-5 relative overflow-hidden border border-white/15 bg-[#08090D]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={focusedProject.id}
                    initial={
                      reducedMotion
                        ? { opacity: 1 }
                        : { clipPath: 'inset(0 0 100% 0)', scale: 1.04 }
                    }
                    animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
                    exit={
                      reducedMotion ? { opacity: 0 } : { clipPath: 'inset(100% 0 0 0)' }
                    }
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ProjectPreviewMedia
                      slug={focusedProject.slug}
                      title={focusedProject.title}
                      thumbnail={focusedProject.thumbnail}
                      thumbnailAlt={focusedProject.thumbnailAlt}
                      previewVideo={focusedProject.previewVideo}
                      reducedMotion={reducedMotion}
                      activePreviewSlug={activePreviewSlug}
                      onActivatePreview={setActivePreviewSlug}
                      aspectClass="aspect-[16/10]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-mono-tech text-[#C5CAD6]/80">
                    {focusedProject.role}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#F0F2F8]">
                    {focusedProject.title}
                  </h3>
                </div>

                <MagneticControl reducedMotion={reducedMotion} strength={0.18}>
                  <button
                    type="button"
                    onClick={() => onSelectProject(focusedProject)}
                    style={{ backgroundColor: focusedProject.atmosphere.accent }}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-semibold text-[#08090D] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                  >
                    <span>Inspect Case Study</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </MagneticControl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
