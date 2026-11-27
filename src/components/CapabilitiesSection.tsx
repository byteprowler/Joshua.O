import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { CAPABILITY_GROUPS } from '../data/portfolioData';

export function CapabilitiesSection() {
  const [expandedIndex, setExpandedIndex] = useState<string>('01');

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative bg-[#F0F2F8] text-[#08090D] py-20 sm:py-28 lg:py-32 border-t border-[#08090D]/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#08090D]/15 pb-8">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono-tech text-[#08090D]/65">
              <span>04</span>
              <span aria-hidden="true">/</span>
              <span>Capabilities</span>
              <span aria-hidden="true">·</span>
              <span>技術体系</span>
            </div>
            <h2
              id="capabilities-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#08090D] [text-wrap:balance]"
            >
              Technical Index &amp; Glossary
            </h2>
          </div>

          <p className="lg:col-span-5 text-sm sm:text-base text-[#08090D]/75 leading-relaxed">
            Structured disciplines focused on legibility, performance, and expressive interaction —
            without arbitrary percentages or progress bars.
          </p>
        </div>

        {/* Interactive Typographic Index */}
        <div className="border-t border-b border-[#08090D]/20 divide-y divide-[#08090D]/15">
          {CAPABILITY_GROUPS.map((group) => {
            const isOpen = expandedIndex === group.index;
            const panelId = `capability-panel-${group.index}`;
            return (
              <div key={group.index} className="py-2">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setExpandedIndex(isOpen ? '' : group.index)}
                    className="w-full py-5 sm:py-7 px-2 grid grid-cols-1 md:grid-cols-12 gap-4 items-center text-left hover:bg-[#08090D]/[0.03] transition-colors cursor-pointer"
                  >
                    <div className="md:col-span-1 font-mono-tech text-sm text-[#367BFF] tabular-nums">
                      {group.index}
                    </div>
                    <div className="md:col-span-5 flex items-baseline gap-4">
                      <span className="font-display text-2xl sm:text-3xl font-bold text-[#08090D]">
                        {group.title}
                      </span>
                      <span className="text-xs font-mono-tech text-[#08090D]/55 hidden sm:inline">
                        {group.japaneseSub}
                      </span>
                    </div>
                    <div className="md:col-span-5 text-xs font-mono-tech text-[#08090D]/70">
                      {group.stack.join(' · ')}
                    </div>
                    <div className="md:col-span-1 flex md:justify-end">
                      <span className="inline-flex items-center justify-center w-9 h-9 border border-[#08090D]/20 text-[#08090D]">
                        {isOpen ? (
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </div>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6 px-2 pb-8 pt-2"
                  >
                    <div className="md:col-start-2 md:col-span-5">
                      <p className="text-sm sm:text-base text-[#08090D]/80 leading-relaxed">
                        {group.summary}
                      </p>
                    </div>
                    <div className="md:col-span-6">
                      <ul className="space-y-2.5 text-sm text-[#08090D]/85">
                        {group.principles.map((principle) => (
                          <li
                            key={principle}
                            className="border-b border-[#08090D]/10 pb-2 last:border-b-0"
                          >
                            {principle}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
