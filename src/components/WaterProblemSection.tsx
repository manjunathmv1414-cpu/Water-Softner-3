import { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import {
  SITE_IMAGES,
  WATER_PROBLEMS,
  type ServiceOption,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

interface WaterProblemSectionProps {
  onSelectService: (service: ServiceOption, requirementNote: string) => void;
}

export function WaterProblemSection({ onSelectService }: WaterProblemSectionProps) {
  const [activeId, setActiveId] = useState<string>(WATER_PROBLEMS[0].id);

  const activeProblem =
    WATER_PROBLEMS.find((item) => item.id === activeId) ?? WATER_PROBLEMS[0];

  return (
    <section
      id="water-problem"
      className="py-20 lg:py-28 bg-white border-b border-[#0F4C5C]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <p className="text-sm font-medium text-[#E36414] mb-3">
            Start with your water problem
          </p>
          <h2
            className="font-bold tracking-tight text-[#0F4C5C] leading-tight"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            Is your water softener working as it should?
          </h2>
          <p className="mt-4 text-base text-[#4A6168] leading-relaxed max-w-2xl">
            Hard-water symptoms often return gradually. Select any symptom below
            or inspect the visual markers to understand common underlying causes
            and which inspection step usually comes first.
          </p>
        </div>

        {/* Asymmetric Split-Screen Diagnostic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: High-Contrast Photograph with Interactive Problem Hotspots */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative rounded-xl overflow-hidden bg-[#0B2830] min-h-[360px] lg:h-full border border-[#0F4C5C]/12">
              <SafeImage
                src={SITE_IMAGES.hardWaterScale}
                alt="Close-up of white hard-water calcium scaling around a brushed chrome bathroom faucet aerator and rain showerhead"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06222A]/85 via-[#06222A]/20 to-transparent" />

              {/* Interactive Problem Indicators on Photograph */}
              {WATER_PROBLEMS.map((problem, index) => {
                const isSelected = problem.id === activeProblem.id;
                return (
                  <button
                    key={problem.id}
                    type="button"
                    onClick={() => setActiveId(problem.id)}
                    aria-label={`Inspect symptom: ${problem.symptom}`}
                    aria-pressed={isSelected}
                    style={{
                      left: `${problem.hotspotX}%`,
                      top: `${problem.hotspotY}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full font-mono text-xs font-semibold tabular-nums flex items-center justify-center transition-transform duration-200 ${
                      isSelected
                        ? 'bg-[#9A031E] text-white scale-110 ring-4 ring-white/40 z-20'
                        : 'bg-[#0F4C5C]/90 text-white hover:bg-[#E36414] hover:scale-105 z-10 border border-white/40'
                    }`}
                  >
                    {index + 1}
                  </button>
                );
              })}

              {/* Measured Scrim Diagnostic Caption Bar */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                <p className="text-xs font-mono text-[#FB8B24]">
                  Symptom 0{WATER_PROBLEMS.findIndex((p) => p.id === activeProblem.id) + 1} · Visual Diagnostic Reference
                </p>
                <p className="text-lg font-semibold mt-1 leading-snug">
                  {activeProblem.symptom}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Symptom List & Educational Assessment */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div
              className="divide-y divide-[#0F4C5C]/10 border-t border-b border-[#0F4C5C]/10"
              role="radiogroup"
              aria-label="Common water softener problems"
            >
              {WATER_PROBLEMS.map((problem, idx) => {
                const isSelected = problem.id === activeProblem.id;
                return (
                  <button
                    key={problem.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setActiveId(problem.id)}
                    className={`w-full text-left py-3.5 px-3 flex items-center justify-between gap-4 transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#F1F7F8] text-[#0F4C5C]'
                        : 'bg-white text-[#2A4952] hover:bg-[#F8FAFB]'
                    }`}
                  >
                    <span className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isSelected ? 'text-[#9A031E] font-semibold' : 'text-[#6A838A]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`text-sm sm:text-base ${
                          isSelected ? 'font-semibold text-[#0F4C5C]' : 'font-medium'
                        }`}
                      >
                        {problem.symptom}
                      </span>
                    </span>
                    <span
                      className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                        isSelected ? 'text-[#9A031E]' : 'text-[#6A838A]'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Inspect'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Educational Diagnostic Note */}
            <div className="bg-[#F1F7F8] rounded-xl p-6 space-y-4 border border-[#0F4C5C]/10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#9A031E]">
                    Typical Root Causes · Inspection Advised
                  </p>
                  <h3 className="text-lg font-bold text-[#0F4C5C] mt-1">
                    {activeProblem.symptom}
                  </h3>
                </div>
                <span className="text-xs font-medium text-[#0F4C5C] whitespace-nowrap shrink-0">
                  Likely Path: {activeProblem.recommendedService}
                </span>
              </div>

              <p className="text-sm text-[#2A4952] leading-relaxed">
                {activeProblem.possibleCauses}
              </p>

              <p className="text-xs text-[#4A6168] flex items-start gap-2 pt-2 border-t border-[#0F4C5C]/10">
                <Info className="w-4 h-4 text-[#0F4C5C] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {activeProblem.inspectionNote} Visible symptoms can stem from more
                  than one cause, so an on-site hardness and equipment check confirms
                  the exact fix needed.
                </span>
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onSelectService(
                      activeProblem.recommendedService,
                      `Symptom noticed: ${activeProblem.symptom}. Requesting inspection.`
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E36414] hover:bg-[#C8530E] rounded-lg transition-colors duration-150 min-h-[44px]"
                >
                  Find the right service for your system
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
