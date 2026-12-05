import { useState } from 'react';
import { Info } from 'lucide-react';
import { MAINTENANCE_CATEGORIES, type MaintenanceCategory } from '../data/siteData';

export function ServiceCoverageBreakdown() {
  const [activeCode, setActiveCode] = useState<MaintenanceCategory['code']>('A');

  const activeCategory =
    MAINTENANCE_CATEGORIES.find((cat) => cat.code === activeCode) ??
    MAINTENANCE_CATEGORIES[0];

  const isHighlighted = (
    part: MaintenanceCategory['highlightParts'][number]
  ) => activeCategory.highlightParts.includes(part);

  return (
    <section
      id="service-scope"
      className="py-20 lg:py-28 bg-[#F7F9FA] border-y border-[#0F4C5C]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 lg:mb-16">
          <p className="text-sm font-medium text-[#E36414] mb-3">
            What a standard water softener service covers
          </p>
          <h2
            className="font-bold tracking-tight text-[#0F4C5C] leading-tight"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            Every important component deserves attention.
          </h2>
          <p className="mt-4 text-base text-[#4A6168] leading-relaxed max-w-2xl">
            Hover or select any maintenance category to inspect which subsystem
            of a water softener receives attention during servicing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Interactive Technical Equipment Illustration */}
          <div className="lg:col-span-6 bg-white rounded-xl border border-[#0F4C5C]/12 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[#0F4C5C]/10">
              <div>
                <p className="text-xs font-mono text-[#0F4C5C]">
                  Active Inspection Group · Category {activeCategory.code}
                </p>
                <p className="text-base font-bold text-[#0F4C5C] mt-0.5">
                  {activeCategory.title}
                </p>
              </div>
              <span className="text-xs font-mono text-[#E36414] tabular-nums">
                {activeCategory.items.length} checkpoints
              </span>
            </div>

            <svg
              viewBox="0 0 540 400"
              role="img"
              aria-label={`Interactive water softener maintenance schematic highlighting ${activeCategory.title}`}
              className="w-full h-auto"
            >
              <defs>
                <pattern
                  id="scope-grid"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    stroke="#0F4C5C"
                    strokeOpacity="0.06"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="540" height="400" rx="10" fill="url(#scope-grid)" />

              {/* Plumbing Inlet / Outlet / Bypass Loop */}
              <g
                className="transition-opacity duration-200"
                opacity={isHighlighted('plumbing') ? 1 : 0.35}
              >
                <path
                  d="M 24 102 L 154 102"
                  stroke={isHighlighted('plumbing') ? '#E36414' : '#0F4C5C'}
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 24 102 L 154 102"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  fill="none"
                  className={isHighlighted('plumbing') ? 'animate-water-dash' : ''}
                />
                <path
                  d="M 242 102 L 328 102 L 328 58 L 516 58"
                  stroke={isHighlighted('plumbing') ? '#0F4C5C' : '#64838B'}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <path
                  d="M 242 102 L 328 102 L 328 58 L 516 58"
                  stroke="#BEE9F0"
                  strokeWidth="2"
                  fill="none"
                  className={isHighlighted('plumbing') ? 'animate-water-dash' : ''}
                />
                {/* Pressure Gauge */}
                <circle
                  cx="88"
                  cy="74"
                  r="14"
                  fill="#FFFFFF"
                  stroke={isHighlighted('plumbing') ? '#E36414' : '#0F4C5C'}
                  strokeWidth="2"
                />
                <line x1="88" y1="88" x2="88" y2="100" stroke="#0F4C5C" strokeWidth="2.5" />
                <line x1="88" y1="74" x2="96" y2="68" stroke="#9A031E" strokeWidth="2" />
                <text x="26" y="126" fill="#0F4C5C" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="600">
                  Raw Inlet &amp; Pre-Filter
                </text>
                <text x="394" y="45" fill="#0F4C5C" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="600">
                  Softened Outlet
                </text>
              </g>

              {/* Drain Line */}
              <g
                className="transition-opacity duration-200"
                opacity={isHighlighted('drain') ? 1 : 0.35}
              >
                <path
                  d="M 198 66 L 198 32 L 70 32 L 70 16"
                  stroke={isHighlighted('drain') ? '#9A031E' : '#546F77'}
                  strokeWidth="4"
                  strokeDasharray="6 5"
                  fill="none"
                  className={isHighlighted('drain') ? 'animate-water-dash' : ''}
                />
                <text x="114" y="25" fill="#9A031E" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="600">
                  Drain Discharge Line
                </text>
              </g>

              {/* Control Valve Head */}
              <g
                className="transition-all duration-200"
                opacity={isHighlighted('valve') ? 1 : 0.4}
              >
                <rect
                  x="152"
                  y="66"
                  width="92"
                  height="52"
                  rx="8"
                  fill={isHighlighted('valve') ? '#0F4C5C' : '#335963'}
                  stroke={isHighlighted('valve') ? '#FB8B24' : '#0F4C5C'}
                  strokeWidth={isHighlighted('valve') ? '2.5' : '1.5'}
                />
                <rect x="166" y="77" width="44" height="18" rx="3" fill="#DDF1F5" />
                <text x="171" y="90" fill="#0B2830" fontSize="9" fontFamily="IBM Plex Mono, monospace" fontWeight="500">
                  AUTO
                </text>
                <circle cx="226" cy="86" r="6" fill="#FB8B24" />
                <text x="155" y="135" fill="#0F4C5C" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="600">
                  Control Valve &amp; Injector
                </text>
              </g>

              {/* Mineral Vessel (FRP Tank) */}
              <g
                className="transition-all duration-200"
                opacity={isHighlighted('mineralTank') || isHighlighted('resin') ? 1 : 0.4}
              >
                <path
                  d="M 140 166 C 140 140, 256 140, 256 166 L 256 346 C 256 362, 140 362, 140 346 Z"
                  fill="#EAF4F6"
                  stroke={isHighlighted('mineralTank') ? '#E36414' : '#0F4C5C'}
                  strokeWidth={isHighlighted('mineralTank') ? '3' : '2'}
                />
                {/* Resin Media Layer */}
                <path
                  d="M 145 215 L 251 215 L 251 334 C 251 345, 145 345, 145 334 Z"
                  fill={isHighlighted('resin') ? '#FB8B24' : '#D9A76A'}
                  fillOpacity={isHighlighted('resin') ? 0.65 : 0.35}
                />
                {/* Riser Tube */}
                <rect x="193" y="122" width="10" height="222" rx="3" fill="#0F4C5C" />
                {/* Gravel Underbed */}
                <path
                  d="M 147 334 L 249 334 L 249 348 C 249 356, 147 356, 147 348 Z"
                  fill="#0F4C5C"
                  fillOpacity="0.25"
                />
                <text x="156" y="276" fill="#0B2830" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="700">
                  Resin Media Bed
                </text>
                <text x="148" y="380" fill="#0F4C5C" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="600">
                  Mineral Pressure Tank
                </text>
              </g>

              {/* Brine Line Connecting Valve & Brine Tank */}
              <path
                d="M 244 108 C 300 108, 326 150, 358 176"
                stroke={isHighlighted('brineTank') ? '#E36414' : '#6A838A'}
                strokeWidth="3.5"
                fill="none"
                className={isHighlighted('brineTank') ? 'animate-water-dash' : ''}
              />

              {/* Brine Tank & Salt Chamber */}
              <g
                className="transition-all duration-200"
                opacity={isHighlighted('brineTank') ? 1 : 0.4}
              >
                <rect
                  x="336"
                  y="168"
                  width="150"
                  height="190"
                  rx="10"
                  fill="#FFFFFF"
                  stroke={isHighlighted('brineTank') ? '#E36414' : '#0F4C5C'}
                  strokeWidth={isHighlighted('brineTank') ? '3' : '2'}
                />
                {/* Tank Lid */}
                <rect x="330" y="156" width="162" height="14" rx="4" fill="#0F4C5C" />
                {/* Brine Water Level */}
                <rect
                  x="342"
                  y="245"
                  width="138"
                  height="107"
                  rx="4"
                  fill="#8FD3E0"
                  fillOpacity="0.35"
                />
                {/* Salt Bed */}
                <path
                  d="M 342 268 Q 375 256, 412 266 T 480 264 L 480 352 L 342 352 Z"
                  fill={isHighlighted('brineTank') ? '#F4E3D7' : '#EAEFEF'}
                  stroke="#0F4C5C"
                  strokeOpacity="0.2"
                />
                {/* Brine Well Float Tube */}
                <rect x="354" y="176" width="22" height="168" rx="4" fill="#D5E4E8" stroke="#0F4C5C" strokeWidth="1.5" />
                <text x="390" y="302" fill="#0B2830" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="700">
                  Salt &amp; Brine
                </text>
                <text x="372" y="380" fill="#0F4C5C" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="600">
                  Brine Tank Assembly
                </text>
              </g>
            </svg>

            <div className="mt-6 pt-4 border-t border-[#0F4C5C]/10 flex items-start gap-2.5 text-xs text-[#4A6168]">
              <Info className="w-4 h-4 text-[#0F4C5C] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                The actual scope of work depends on your system condition,
                equipment type, and specific service requirement confirmed during
                on-site inspection.
              </p>
            </div>
          </div>

          {/* Right: Four Interactive Maintenance Categories (A–D) */}
          <div className="lg:col-span-6 space-y-3">
            {MAINTENANCE_CATEGORIES.map((category) => {
              const isSelected = category.code === activeCategory.code;
              return (
                <button
                  key={category.code}
                  type="button"
                  onClick={() => setActiveCode(category.code)}
                  onMouseEnter={() => setActiveCode(category.code)}
                  aria-expanded={isSelected}
                  className={`w-full text-left rounded-xl p-5 sm:p-6 border transition-all duration-150 ${
                    isSelected
                      ? 'bg-white border-[#0F4C5C] shadow-sm'
                      : 'bg-white/60 border-[#0F4C5C]/12 hover:bg-white hover:border-[#0F4C5C]/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-mono text-sm font-semibold tabular-nums ${
                          isSelected ? 'text-[#E36414]' : 'text-[#5A757D]'
                        }`}
                      >
                        {category.code}.
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[#0F4C5C]">
                        {category.title}
                      </h3>
                    </div>
                    <span
                      className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                        isSelected ? 'text-[#E36414]' : 'text-[#6A838A]'
                      }`}
                    >
                      {isSelected ? 'Highlighted' : 'View'}
                    </span>
                  </div>

                  <p className="text-sm text-[#4A6168] mt-2 leading-relaxed">
                    {category.summary}
                  </p>

                  {isSelected && (
                    <ul className="mt-4 pt-4 border-t border-[#0F4C5C]/10 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#23434C]">
                      {category.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-[#E36414] font-semibold" aria-hidden="true">
                            ·
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
