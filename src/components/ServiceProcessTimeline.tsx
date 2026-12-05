import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteData';

interface ServiceProcessTimelineProps {
  onBookVisit: () => void;
}

export function ServiceProcessTimeline({ onBookVisit }: ServiceProcessTimelineProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  return (
    <section
      id="process"
      className="py-20 lg:py-28 bg-white border-b border-[#0F4C5C]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E36414] mb-3">
              How our service process works
            </p>
            <h2
              className="font-bold tracking-tight text-[#0F4C5C] leading-tight"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              From your first call to a better-performing system.
            </h2>
          </div>

          <button
            type="button"
            onClick={onBookVisit}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E36414] hover:bg-[#C8530E] rounded-lg transition-colors min-h-[44px] self-start lg:self-auto whitespace-nowrap shrink-0"
          >
            Book Your Service Visit
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Horizontal-to-Vertical Storytelling Conduit */}
        {/* Row 1 (Steps 01 – 04): Horizontal Flow with Animated Water Conduit */}
        <div className="relative">
          {/* Desktop Horizontal Connecting Water-Flow SVG Line */}
          <svg
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-0 w-full h-8 pointer-events-none"
            viewBox="0 0 1200 32"
            preserveAspectRatio="none"
          >
            <line
              x1="40"
              y1="16"
              x2="1160"
              y2="16"
              stroke="#D5E4E8"
              strokeWidth="2"
            />
            <line
              x1="40"
              y1="16"
              x2="1160"
              y2="16"
              stroke="#0F4C5C"
              strokeWidth="2"
              className="animate-water-dash-slow"
            />
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {PROCESS_STEPS.slice(0, 4).map((step, idx) => {
              const isActive = activeStepIndex === idx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  onMouseEnter={() => setActiveStepIndex(idx)}
                  className="text-left group focus-visible:outline-[#FB8B24] rounded-lg"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span
                      className={`w-12 h-12 rounded-full font-mono text-sm font-semibold tabular-nums flex items-center justify-center transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#E36414] text-white'
                          : 'bg-[#F1F7F8] text-[#0F4C5C] border border-[#0F4C5C]/20 group-hover:border-[#0F4C5C]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span className="text-xs font-medium text-[#5A757D]">
                      {step.phase}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0F4C5C] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4A6168] leading-relaxed">
                    {step.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Turnaround Water Conduit Divider from Step 04 -> Step 05 */}
        <div className="hidden lg:flex justify-end pr-24 my-4" aria-hidden="true">
          <svg width="260" height="44" viewBox="0 0 260 44">
            <path
              d="M 240 0 L 240 22 L 20 22 L 20 44"
              fill="none"
              stroke="#0F4C5C"
              strokeWidth="2"
              className="animate-water-dash"
            />
          </svg>
        </div>

        {/* Row 2 (Steps 05 – 07): Vertical-Feel Execution Progression on Soft Aqua Band */}
        <div className="mt-10 lg:mt-0 bg-[#F1F7F8] rounded-xl border border-[#0F4C5C]/12 p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-mono text-[#0F4C5C]">
                Stage 05 – 07 · On-Site Resolution
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0F4C5C] leading-snug">
                Clear recommendation before any work starts
              </h3>
              <p className="text-sm text-[#35535C] leading-relaxed">
                After inspecting your equipment, our technician walks you through
                findings and confirms the agreed scope before touching parts or
                media.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#0F4C5C]/12">
              {PROCESS_STEPS.slice(4).map((step, offset) => {
                const idx = offset + 4;
                const isActive = activeStepIndex === idx;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    onMouseEnter={() => setActiveStepIndex(idx)}
                    className={`w-full text-left py-5 first:pt-0 last:pb-0 flex items-start gap-5 transition-colors rounded-lg ${
                      isActive ? 'text-[#0F4C5C]' : 'text-[#2A4952]'
                    }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-full font-mono text-xs font-semibold tabular-nums flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isActive
                          ? 'bg-[#0F4C5C] text-white'
                          : 'bg-white text-[#0F4C5C] border border-[#0F4C5C]/20'
                      }`}
                    >
                      {step.number}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h4 className="text-base sm:text-lg font-bold text-[#0F4C5C]">
                          {step.title}
                        </h4>
                        <span className="text-xs text-[#5A757D]">
                          · {step.phase}
                        </span>
                      </div>
                      <p className="text-sm text-[#4A6168] mt-1.5 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
