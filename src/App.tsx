import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { EditorialNav } from './components/EditorialNav';
import { ExperimentsSection } from './components/ExperimentsSection';
import { HeroSection } from './components/HeroSection';
import { IdentitySection } from './components/IdentitySection';
import { OpeningSequence } from './components/OpeningSequence';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { PROJECTS } from './data/portfolioData';
import { useReducedMotionPreference } from './hooks/useReducedMotionPreference';
import { ExhibitionLens, ProjectItem } from './types/portfolio';

const SECTION_IDS = [
  'index',
  'selected-work',
  'identity',
  'capabilities',
  'experiments',
  'connect',
];

export default function App() {
  const { reducedMotion, toggleReducedMotion } = useReducedMotionPreference();
  const [activeSection, setActiveSection] = useState<string>('index');
  const [lens, setLens] = useState<ExhibitionLens>('midnight');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(() => {
    if (typeof window === 'undefined') return null;
    const hash = window.location.hash;
    if (hash.startsWith('#work/')) {
      const slug = hash.replace('#work/', '');
      return PROJECTS.find((p) => p.slug === slug) ?? null;
    }
    return null;
  });
  const [secretSignalActive, setSecretSignalActive] = useState<boolean>(false);
  const [forceReplayKey, setForceReplayKey] = useState<number>(0);

  // Sync active section indicator on native scroll
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          }
        },
        { rootMargin: '-35% 0px -45% 0px', threshold: 0.01 }
      );

      observer.observe(el);
      observers.push(observer);
    }

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  // Keep URL hash synced with open case study
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#work/')) {
        const slug = hash.replace('#work/', '');
        const match = PROJECTS.find((p) => p.slug === slug) ?? null;
        setSelectedProject(match);
      } else if (selectedProject) {
        setSelectedProject(null);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [selectedProject]);

  const openCaseStudy = (project: ProjectItem) => {
    setSelectedProject(project);
    window.history.pushState(null, '', `#work/${project.slug}`);
  };

  const closeCaseStudy = () => {
    setSelectedProject(null);
    if (window.location.hash.startsWith('#work/')) {
      window.history.pushState(null, '', '#selected-work');
    }
  };

  const triggerReplayIntro = () => {
    window.sessionStorage.removeItem('bp_v3_intro_seen');
    if (reducedMotion) {
      toggleReducedMotion();
    }
    setForceReplayKey((prev) => prev + 1);
  };

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className={`min-h-screen ${secretSignalActive ? 'bp-signal-inverted' : ''}`}>
        <OpeningSequence
          reducedMotion={reducedMotion}
          forceReplayKey={forceReplayKey}
        />

        <EditorialNav
          activeSection={activeSection}
          reducedMotion={reducedMotion}
          onToggleReducedMotion={toggleReducedMotion}
          onReplayIntro={triggerReplayIntro}
          secretSignalActive={secretSignalActive}
          onToggleSecretSignal={() => setSecretSignalActive((prev) => !prev)}
        />

        {/* Secret Chromatic Signal Banner (only visible when discovered) */}
        {secretSignalActive && (
          <div
            role="status"
            className="fixed bottom-4 right-4 z-40 max-w-sm bg-[#08090D]/95 border border-[#7547D8] px-4 py-3 text-xs text-[#F0F2F8] shadow-xl flex items-center justify-between gap-4"
          >
            <div>
              <span className="font-mono-tech text-[#7547D8] block">Signal Unlocked</span>
              <span className="text-[#C5CAD6]">Chromatic exhibition polarity active.</span>
            </div>
            <button
              type="button"
              onClick={() => setSecretSignalActive(false)}
              className="min-h-[36px] px-3 py-1 border border-white/20 hover:border-white/50 font-mono-tech cursor-pointer shrink-0"
            >
              Reset
            </button>
          </div>
        )}

        <main>
          <HeroSection
            reducedMotion={reducedMotion}
            lens={lens}
            onChangeLens={setLens}
            secretSignalActive={secretSignalActive}
            onTriggerSecretSignal={() => setSecretSignalActive((prev) => !prev)}
          />

          <SelectedWorkSection
            reducedMotion={reducedMotion}
            onSelectProject={openCaseStudy}
          />

          <IdentitySection />

          <CapabilitiesSection />

          <ExperimentsSection reducedMotion={reducedMotion} />
        </main>

        <ContactFooterSection
          reducedMotion={reducedMotion}
          secretSignalActive={secretSignalActive}
          onToggleSecretSignal={() => setSecretSignalActive((prev) => !prev)}
          onReplayIntro={triggerReplayIntro}
        />

        <CaseStudyDrawer
          project={selectedProject}
          reducedMotion={reducedMotion}
          onClose={closeCaseStudy}
          onSelectProject={openCaseStudy}
        />
      </div>
    </MotionConfig>
  );
}
