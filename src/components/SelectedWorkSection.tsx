import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, LayoutGrid, List } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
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
  const [viewMode, setViewMode] = useState<'exhibition' | 'ledger'>('exhibition');
  const [activePreviewSlug, setActivePreviewSlug] = useState<string | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="relative bg-[#F0F2F8] text-[#08090D] py-20 sm:py-28 lg:py-32 border-t border-[#08090D]/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Editorial Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#08090D]/15 pb-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3 text-xs font-mono-tech text-[#08090D]/65">
              <span>02</span>
              <span aria-hidden="true">/</span>
              <span>Selected Work</span>
              <span aria-hidden="true">·</span>
              <span>厳選作品</span>
            </div>
            <h2
              id="selected-work-heading"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#08090D] [text-wrap:balance]"
            >
              Digital Exhibition
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-end justify-between gap-4">
            {/* Functional Category Filter Tabs */}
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
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isSelected}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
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

            {/* Exhibition vs Compact Ledger Mode Switch */}
            <div
              role="group"
              aria-label="Choose presentation layout"
              className="inline-flex items-center gap-1 border border-[#08090D]/15 p-1 shrink-0"
            >
              <button
                type="button"
                onClick={() => setViewMode('exhibition')}
                aria-pressed={viewMode === 'exhibition'}
                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'exhibition'
                    ? 'bg-[#367BFF] text-[#F0F2F8]'
                    : 'text-[#08090D]/75 hover:text-[#08090D]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Exhibition</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('ledger')}
                aria-pressed={viewMode === 'ledger'}
                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'ledger'
                    ? 'bg-[#367BFF] text-[#F0F2F8]'
                    : 'text-[#08090D]/75 hover:text-[#08090D]'
                }`}
              >
                <List className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ledger</span>
              </button>
            </div>
          </div>
        </div>

        {/* Exhibition Composition Mode (3 Distinct Project Layouts) */}
        {viewMode === 'exhibition' ? (
          <div className="mt-12 sm:mt-16 space-y-16 sm:space-y-24">
            {filteredProjects.map((project) => {
              if (project.layoutVariant === 'monolith') {
                return (
                  <motion.article
                    key={project.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="group bg-[#120E08] text-[#F0F2F8] border border-[#08090D]/15 overflow-hidden"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                      <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                        <div className="space-y-5">
                          <div className="flex items-baseline justify-between gap-4">
                            <span className="font-display text-5xl sm:text-6xl font-extrabold text-[#D99B26] tabular-nums leading-none">
                              {project.indexNumber}
                            </span>
                            <span className="font-mono-tech text-xs text-[#C5CAD6]">
                              {project.category} · {project.year}
                            </span>
                          </div>

                          <div className="space-y-2">
                            <p className="text-xs font-mono-tech text-[#C5CAD6]/80">
                              {project.japaneseTag}
                            </p>
                            <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F0F2F8]">
                              {project.title}
                            </h3>
                          </div>

                          <p className="text-sm sm:text-base text-[#C5CAD6] leading-relaxed">
                            {project.description}
                          </p>
                        </div>

                        <div className="space-y-6 pt-4 border-t border-white/10">
                          <p className="text-xs font-mono-tech text-[#C5CAD6]/85">
                            {project.stack.join(' · ')}
                          </p>

                          <div className="flex flex-wrap items-center gap-4">
                            <button
                              type="button"
                              onClick={() => onSelectProject(project)}
                              className="inline-flex items-center gap-2 min-h-[44px] bg-[#D99B26] hover:bg-[#C3881C] text-[#08090D] px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
                            >
                              <span>Open Case Study</span>
                              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </button>

                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-sm text-[#F0F2F8] hover:text-[#D99B26] underline underline-offset-4 transition-colors"
                            >
                              <span>Visit Live Site</span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-7 bg-[#08090D] border-t lg:border-t-0 lg:border-l border-white/10 flex items-center">
                        <ProjectPreviewMedia
                          slug={project.slug}
                          title={project.title}
                          thumbnail={project.thumbnail}
                          thumbnailAlt={project.thumbnailAlt}
                          previewVideo={project.previewVideo}
                          reducedMotion={reducedMotion}
                          activePreviewSlug={activePreviewSlug}
                          onActivatePreview={setActivePreviewSlug}
                          aspectClass="aspect-[16/10] lg:h-full"
                        />
                      </div>
                    </div>
                  </motion.article>
                );
              }

              if (project.layoutVariant === 'split-midnight') {
                return (
                  <motion.article
                    key={project.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="group bg-[#101827] text-[#F0F2F8] p-6 sm:p-10 lg:p-12"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                      <div className="lg:col-span-7 order-2 lg:order-1">
                        <div className="border border-white/15 bg-[#08090D]">
                          <ProjectPreviewMedia
                            slug={project.slug}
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

                      <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-between gap-6">
                        <div className="flex items-center justify-between border-b border-white/15 pb-4">
                          <span className="font-mono-tech text-xs text-[#367BFF]">
                            Exhibit {project.indexNumber} · {project.category}
                          </span>
                          <span className="font-mono-tech text-xs text-[#C5CAD6]">
                            {project.year}
                          </span>
                        </div>

                        <div className="space-y-3">
                          <p className="text-xs font-mono-tech text-[#C5CAD6]/80">
                            {project.japaneseTag}
                          </p>
                          <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F0F2F8]">
                            {project.title}
                          </h3>
                          <p className="text-sm sm:text-base text-[#C5CAD6] leading-relaxed">
                            {project.description}
                          </p>
                        </div>

                        <p className="text-xs font-mono-tech text-[#C5CAD6]/80">
                          {project.stack.join(' · ')}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 pt-2">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex items-center gap-2 min-h-[44px] bg-[#367BFF] hover:bg-[#2A66DB] text-[#F0F2F8] px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
                          >
                            <span>Open Case Study</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </button>

                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-sm text-[#F0F2F8] hover:text-[#367BFF] underline underline-offset-4 transition-colors"
                          >
                            <span>Visit Live Site</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              }

              // Broadsheet Editorial Column Layout (Project 03)
              return (
                <motion.article
                  key={project.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="group border-t border-b border-[#08090D]/20 py-10 sm:py-14"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <div className="lg:col-span-2 flex lg:flex-col justify-between gap-2">
                      <span className="font-display text-5xl sm:text-6xl font-extrabold text-[#08090D] tabular-nums leading-none">
                        {project.indexNumber}
                      </span>
                      <span className="text-xs font-mono-tech text-[#08090D]/65">
                        {project.japaneseTag}
                      </span>
                    </div>

                    <div className="lg:col-span-6">
                      <div className="border border-[#08090D]/15 bg-[#08090D]">
                        <ProjectPreviewMedia
                          slug={project.slug}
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

                    <div className="lg:col-span-4 flex flex-col justify-between gap-6">
                      <div className="space-y-3">
                        <div className="text-xs font-mono-tech text-[#08090D]/65">
                          {project.category} · {project.year}
                        </div>
                        <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#08090D]">
                          {project.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#08090D]/80 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <p className="text-xs font-mono-tech text-[#08090D]/65 border-t border-[#08090D]/10 pt-4">
                        {project.stack.join(' · ')}
                      </p>

                      <div className="flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-2 min-h-[44px] bg-[#08090D] hover:bg-[#367BFF] text-[#F0F2F8] px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <span>Open Case Study</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-sm text-[#08090D] hover:text-[#367BFF] underline underline-offset-4 transition-colors"
                        >
                          <span>Visit Live Site</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          /* Compact Exhibition Ledger Mode */
          <div className="mt-10 border-t border-b border-[#08090D]/20 divide-y divide-[#08090D]/12">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 items-center hover:bg-[#08090D]/[0.03] px-2 transition-colors"
              >
                <div className="md:col-span-1 font-mono-tech text-sm text-[#367BFF] tabular-nums">
                  {project.indexNumber}
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl font-bold text-[#08090D]">{project.title}</h3>
                  <p className="text-xs font-mono-tech text-[#08090D]/60 mt-0.5">
                    {project.role}
                  </p>
                </div>
                <div className="md:col-span-4 text-xs font-mono-tech text-[#08090D]/75">
                  {project.stack.join(' · ')}
                </div>
                <div className="md:col-span-3 flex items-center md:justify-end gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] bg-[#08090D] hover:bg-[#367BFF] text-[#F0F2F8] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit live website for ${project.title}`}
                    className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] border border-[#08090D]/20 hover:border-[#08090D] text-[#08090D] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
