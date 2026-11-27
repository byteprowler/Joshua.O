import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types/portfolio';
import { ProjectPreviewMedia } from './ProjectPreviewMedia';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  reducedMotion: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CaseStudyDrawer({
  project,
  reducedMotion,
  onClose,
  onSelectProject,
}: CaseStudyDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [activePreviewSlug, setActivePreviewSlug] = useState<string | null>(null);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const currentIndex = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIndex >= 0
      ? PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length]
      : null;
  const nextProject =
    currentIndex >= 0 ? PROJECTS[(currentIndex + 1) % PROJECTS.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#08090D]/90 backdrop-blur-sm overflow-y-auto"
        >
          <motion.div
            key={project.id}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-5xl bg-[#08090D] text-[#F0F2F8] border-x border-white/10 min-h-screen"
          >
            {/* Top Sticky Reader Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-[#08090D]/95 backdrop-blur-md border-b border-white/10 px-5 sm:px-10 py-4">
              <div className="flex items-center gap-3 text-xs font-mono-tech text-[#C5CAD6] min-w-0">
                <span className="text-[#367BFF]">{project.indexNumber}</span>
                <span aria-hidden="true">/</span>
                <span className="truncate">{project.title}</span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-[#367BFF] px-3.5 py-2 text-xs font-mono-tech uppercase tracking-wider text-[#F0F2F8] transition-colors cursor-pointer min-h-[40px] shrink-0"
              >
                <span>Close</span>
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Case Study Body */}
            <div className="px-5 sm:px-10 py-10 sm:py-14 space-y-12">
              {/* Header Meta & Title */}
              <header className="space-y-5 border-b border-white/10 pb-8">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tech text-[#C5CAD6]">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.role}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.japaneseTag}</span>
                </div>

                <h2
                  id="case-study-title"
                  className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F0F2F8] [text-wrap:balance]"
                >
                  {project.title}
                </h2>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs font-mono-tech text-[#C5CAD6]/85">
                    {project.stack.join(' · ')}
                  </p>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#367BFF] hover:bg-[#2A66DB] text-[#F0F2F8] px-4 py-2.5 text-xs font-semibold tracking-wide transition-colors min-h-[42px]"
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </header>

              {/* Verified Project Visual Plate */}
              <div className="border border-white/15 bg-[#101827]">
                <ProjectPreviewMedia
                  slug={`${project.slug}-detail`}
                  title={project.title}
                  thumbnail={project.thumbnail}
                  thumbnailAlt={project.thumbnailAlt}
                  previewVideo={project.previewVideo}
                  reducedMotion={reducedMotion}
                  activePreviewSlug={activePreviewSlug}
                  onActivatePreview={setActivePreviewSlug}
                  aspectClass="aspect-[16/9]"
                />
              </div>

              {/* Overview & Objective */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-white/10 pb-10">
                <section className="space-y-3">
                  <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#367BFF]">
                    01. Overview
                  </h3>
                  <p className="text-sm sm:text-base text-[#C5CAD6] leading-relaxed">
                    {project.caseStudy.overview}
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#367BFF]">
                    02. Objective
                  </h3>
                  <p className="text-sm sm:text-base text-[#C5CAD6] leading-relaxed">
                    {project.caseStudy.objective}
                  </p>
                </section>
              </div>

              {/* Approach & Verified Highlights */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-white/10 pb-10">
                <section className="md:col-span-7 space-y-3">
                  <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#367BFF]">
                    03. Design & Engineering Approach
                  </h3>
                  <p className="text-sm sm:text-base text-[#C5CAD6] leading-relaxed">
                    {project.caseStudy.approach}
                  </p>
                </section>

                <section className="md:col-span-5 space-y-3">
                  <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#367BFF]">
                    Verified Notes
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#F0F2F8]/90">
                    {project.caseStudy.highlights.map((item) => (
                      <li key={item} className="border-b border-white/10 pb-2 last:border-b-0">
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Challenges & Solutions */}
              <section className="space-y-5">
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#367BFF]">
                  04. Challenges & Solutions
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.caseStudy.challengesAndSolutions.map((pair, idx) => (
                    <div
                      key={idx}
                      className="bg-[#101827]/70 border border-white/10 p-6 space-y-3"
                    >
                      <p className="text-sm font-semibold text-[#F0F2F8]">{pair.challenge}</p>
                      <p className="text-sm text-[#C5CAD6] leading-relaxed">{pair.solution}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Previous / Next Project Navigation */}
              <nav
                aria-label="Case study pagination"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/15 pt-8"
              >
                {prevProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    className="group flex items-center justify-between gap-4 border border-white/15 hover:border-[#367BFF] p-5 text-left transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="block font-mono-tech text-xs text-[#C5CAD6]/75">
                        Previous Exhibit
                      </span>
                      <span className="block font-display text-lg font-bold text-[#F0F2F8]">
                        {prevProject.title}
                      </span>
                    </div>
                    <ArrowLeft
                      className="w-5 h-5 text-[#C5CAD6] group-hover:text-[#367BFF] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                )}

                {nextProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="group flex items-center justify-between gap-4 border border-white/15 hover:border-[#367BFF] p-5 text-left transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="block font-mono-tech text-xs text-[#C5CAD6]/75">
                        Next Exhibit
                      </span>
                      <span className="block font-display text-lg font-bold text-[#F0F2F8]">
                        {nextProject.title}
                      </span>
                    </div>
                    <ArrowRight
                      className="w-5 h-5 text-[#C5CAD6] group-hover:text-[#367BFF] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                )}
              </nav>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
