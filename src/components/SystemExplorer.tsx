import { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import {
  SYSTEM_COMPONENTS,
  type ServiceOption,
  type SystemComponentInfo,
} from '../data/siteData';

interface SystemExplorerProps {
  onEnquireComponent: (service: ServiceOption, requirementNote: string) => void;
}

type FlowMode = 'service' | 'regeneration';

export function SystemExplorer({ onEnquireComponent }: SystemExplorerProps) {
  const [selectedId, setSelectedId] =
    useState<SystemComponentInfo['id']>('control-valve');
  const [flowMode, setFlowMode] = useState<FlowMode>('service');

  const selected =
    SYSTEM_COMPONENTS.find((c) => c.id === selectedId) ?? SYSTEM_COMPONENTS[0];

  const getSuggestedService = (id: SystemComponentInfo['id']): ServiceOption => {
    if (id === 'resin-media') return 'Resin Media Replacement';
    if (id === 'control-valve' || id === 'mineral-tank' || id === 'drain-line') {
      return 'Valve or Tank Repairs';
    }
    return 'Routine Maintenance';
  };

  return (
    <section
      id="system-explorer"
      className="py-20 lg:py-28 bg-[#0A2E38] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Flow Mode Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#FB8B24] mb-3">
              Water softener system explorer
            </p>
            <h2
              className="font-bold tracking-tight text-white leading-tight"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Understand how your softener works inside.
            </h2>
            <p className="mt-4 text-base text-[#CCE3E8] leading-relaxed">
              Click any component in the diagram to see its role and what
              technicians look for during an inspection.
            </p>
          </div>

          {/* Interactive Operating Mode Segmented Control */}
          <div
            className="inline-flex items-center p-1 bg-[#072129] border border-white/15 rounded-lg self-start lg:self-auto"
            role="group"
            aria-label="Water softener operating cycle illustration"
          >
            <button
              type="button"
              onClick={() => setFlowMode('service')}
              aria-pressed={flowMode === 'service'}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap min-h-[38px] ${
                flowMode === 'service'
                  ? 'bg-[#E36414] text-white'
                  : 'text-[#CCE3E8] hover:text-white'
              }`}
            >
              Service Flow Mode
            </button>
            <button
              type="button"
              onClick={() => setFlowMode('regeneration')}
              aria-pressed={flowMode === 'regeneration'}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap min-h-[38px] ${
                flowMode === 'regeneration'
                  ? 'bg-[#E36414] text-white'
                  : 'text-[#CCE3E8] hover:text-white'
              }`}
            >
              Regeneration Mode
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Interactive Cross-Section SVG Diagram */}
          <div className="lg:col-span-7 bg-[#072129] rounded-xl border border-white/12 p-5 sm:p-8">
            <svg
              viewBox="0 0 640 460"
              role="img"
              aria-label="Interactive cross-section diagram of a typical two-tank residential water softener system"
              className="w-full h-auto"
            >
              <defs>
                <pattern
                  id="explorer-dots"
                  width="20"
                  height="20"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1" fill="#8FD3E0" fillOpacity="0.14" />
                </pattern>
              </defs>
              <rect width="640" height="460" rx="12" fill="url(#explorer-dots)" />

              {/* Flow Mode Status Line inside SVG */}
              <text
                x="24"
                y="30"
                fill="#FB8B24"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {flowMode === 'service'
                  ? 'CYCLE: NORMAL SOFTENING (INLET -> RESIN BED -> OUTLET)'
                  : 'CYCLE: REGENERATION (BRINE DRAW -> RESIN FLUSH -> DRAIN)'}
              </text>

              {/* 1. Inlet & Outlet Connections */}
              <g
                onClick={() => setSelectedId('inlet-outlet')}
                className="cursor-pointer"
              >
                <path
                  d="M 24 128 L 178 128"
                  stroke={selectedId === 'inlet-outlet' ? '#FB8B24' : '#7BC4D4'}
                  strokeWidth="10"
                  strokeLinecap="round"
                  fill="none"
                />
                {flowMode === 'service' && (
                  <path
                    d="M 24 128 L 178 128"
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                    fill="none"
                    className="animate-water-dash"
                  />
                )}
                <path
                  d="M 284 128 L 408 128 L 408 78 L 616 78"
                  stroke={selectedId === 'inlet-outlet' ? '#FB8B24' : '#4EA5B8'}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                {flowMode === 'service' && (
                  <path
                    d="M 284 128 L 408 128 L 408 78 L 616 78"
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                    fill="none"
                    className="animate-water-dash"
                  />
                )}
                <text x="26" y="112" fill="#E4F2F4" fontSize="11" fontFamily="DM Sans, sans-serif">
                  Hard Water Inlet
                </text>
                <text x="488" y="64" fill="#E4F2F4" fontSize="11" fontFamily="DM Sans, sans-serif">
                  Softened Water Outlet
                </text>
              </g>

              {/* 2. Drain Line */}
              <g
                onClick={() => setSelectedId('drain-line')}
                className="cursor-pointer"
              >
                <path
                  d="M 230 88 L 230 48 L 368 48 L 368 24"
                  stroke={
                    selectedId === 'drain-line'
                      ? '#FB8B24'
                      : flowMode === 'regeneration'
                      ? '#E36414'
                      : '#6A8F99'
                  }
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                {flowMode === 'regeneration' && (
                  <path
                    d="M 230 88 L 230 48 L 368 48 L 368 24"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    fill="none"
                    className="animate-water-dash"
                  />
                )}
                <text x="256" y="38" fill="#CCE3E8" fontSize="11" fontFamily="DM Sans, sans-serif">
                  Drain Line
                </text>
              </g>

              {/* 3. Control Valve */}
              <g
                onClick={() => setSelectedId('control-valve')}
                className="cursor-pointer"
              >
                <rect
                  x="176"
                  y="88"
                  width="110"
                  height="64"
                  rx="10"
                  fill={selectedId === 'control-valve' ? '#146275' : '#0F4C5C'}
                  stroke={selectedId === 'control-valve' ? '#FB8B24' : '#7BC4D4'}
                  strokeWidth={selectedId === 'control-valve' ? '3' : '1.5'}
                />
                <rect x="192" y="102" width="54" height="22" rx="4" fill="#072129" />
                <text
                  x="198"
                  y="117"
                  fill="#FB8B24"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {flowMode === 'service' ? 'SERV' : 'REGN'}
                </text>
                <circle cx="266" cy="113" r="7" fill="#E36414" />
              </g>

              {/* 4. Mineral Tank (FRP Vessel) */}
              <g
                onClick={() => setSelectedId('mineral-tank')}
                className="cursor-pointer"
              >
                <path
                  d="M 154 198 C 154 162, 308 162, 308 198 L 308 394 C 308 422, 154 422, 154 394 Z"
                  fill="#0D3C48"
                  stroke={selectedId === 'mineral-tank' ? '#FB8B24' : '#7BC4D4'}
                  strokeWidth={selectedId === 'mineral-tank' ? '3' : '2'}
                />
                {/* Water headroom */}
                <path
                  d="M 160 198 C 160 172, 302 172, 302 198 L 302 246 L 160 246 Z"
                  fill="#4EA5B8"
                  fillOpacity="0.22"
                />
              </g>

              {/* 5. Resin Media Bed */}
              <g
                onClick={() => setSelectedId('resin-media')}
                className="cursor-pointer"
              >
                <path
                  d="M 160 246 L 302 246 L 302 382 C 302 398, 160 398, 160 382 Z"
                  fill={selectedId === 'resin-media' ? '#FB8B24' : '#D98E32'}
                  fillOpacity={selectedId === 'resin-media' ? 0.58 : 0.35}
                  stroke={selectedId === 'resin-media' ? '#FB8B24' : 'none'}
                  strokeWidth="2"
                />
                {/* Resin Bead Texture Circles */}
                {[
                  [184, 272],
                  [206, 268],
                  [256, 270],
                  [280, 276],
                  [178, 304],
                  [204, 312],
                  [262, 306],
                  [286, 314],
                  [186, 344],
                  [210, 354],
                  [254, 348],
                  [278, 356],
                ].map(([cx, cy], i) => (
                  <circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r="5.5"
                    fill="#FB8B24"
                    fillOpacity="0.55"
                  />
                ))}
                {/* Central Riser Pipe */}
                <rect x="224" y="152" width="14" height="248" rx="4" fill="#072129" stroke="#7BC4D4" strokeWidth="1.5" />
                <path
                  d={flowMode === 'service' ? 'M 231 390 L 231 160' : 'M 231 160 L 231 390'}
                  stroke={flowMode === 'service' ? '#BEE9F0' : '#FB8B24'}
                  strokeWidth="2.5"
                  className="animate-water-dash"
                />
              </g>

              {/* Brine Suction Tubing */}
              <path
                d="M 286 138 C 350 138, 396 170, 434 205"
                stroke={flowMode === 'regeneration' ? '#FB8B24' : '#6A8F99'}
                strokeWidth="4"
                fill="none"
                className={flowMode === 'regeneration' ? 'animate-water-dash' : ''}
              />

              {/* 6. Brine Tank */}
              <g
                onClick={() => setSelectedId('brine-tank')}
                className="cursor-pointer"
              >
                <rect
                  x="410"
                  y="196"
                  width="182"
                  height="220"
                  rx="12"
                  fill="#0D3C48"
                  stroke={selectedId === 'brine-tank' ? '#FB8B24' : '#7BC4D4'}
                  strokeWidth={selectedId === 'brine-tank' ? '3' : '2'}
                />
                <rect x="402" y="182" width="198" height="16" rx="5" fill="#146275" />
                {/* Brine Well */}
                <rect x="426" y="204" width="26" height="196" rx="4" fill="#072129" stroke="#7BC4D4" strokeWidth="1.5" />
                {/* Brine Solution Water Line */}
                <rect x="456" y="290" width="128" height="118" rx="4" fill="#4EA5B8" fillOpacity="0.28" />
              </g>

              {/* 7. Salt Pellets */}
              <g
                onClick={() => setSelectedId('salt')}
                className="cursor-pointer"
              >
                <path
                  d="M 456 312 Q 492 298, 524 310 T 584 306 L 584 408 L 456 408 Z"
                  fill={selectedId === 'salt' ? '#FFFFFF' : '#DDE9EC'}
                  fillOpacity={selectedId === 'salt' ? 0.92 : 0.72}
                  stroke={selectedId === 'salt' ? '#FB8B24' : 'none'}
                  strokeWidth="2"
                />
                <text
                  x="478"
                  y="364"
                  fill="#0B2830"
                  fontSize="12"
                  fontFamily="DM Sans, sans-serif"
                  fontWeight="700"
                >
                  Softener Salt
                </text>
              </g>

              {/* Interactive Target Callout Badges on SVG */}
              {[
                { id: 'control-valve' as const, label: '1', x: 231, y: 152 },
                { id: 'mineral-tank' as const, label: '2', x: 154, y: 215 },
                { id: 'resin-media' as const, label: '3', x: 274, y: 328 },
                { id: 'brine-tank' as const, label: '4', x: 592, y: 232 },
                { id: 'salt' as const, label: '5', x: 520, y: 318 },
                { id: 'inlet-outlet' as const, label: '6', x: 100, y: 128 },
                { id: 'drain-line' as const, label: '7', x: 300, y: 48 },
              ].map((dot) => {
                const active = selectedId === dot.id;
                return (
                  <g
                    key={dot.id}
                    onClick={() => setSelectedId(dot.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${SYSTEM_COMPONENTS.find((c) => c.id === dot.id)?.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(dot.id);
                      }
                    }}
                  >
                    <circle
                      cx={dot.x}
                      cy={dot.y}
                      r={active ? 15 : 12}
                      fill={active ? '#E36414' : '#0F4C5C'}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={dot.x}
                      y={dot.y + 4}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontFamily="IBM Plex Mono, monospace"
                      fontWeight="600"
                    >
                      {dot.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Quick Component Selector Row */}
            <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-2">
              {SYSTEM_COMPONENTS.map((comp, idx) => {
                const isSelected = comp.id === selected.id;
                return (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => setSelectedId(comp.id)}
                    className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap min-h-[36px] ${
                      isSelected
                        ? 'bg-[#E36414] text-white'
                        : 'bg-white/6 text-[#D7EBEE] hover:bg-white/14'
                    }`}
                  >
                    <span className="font-mono mr-1.5 opacity-80">0{idx + 1}</span>
                    {comp.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Component Function & Maintenance Dossier */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="bg-[#0F4C5C]/45 border border-white/15 rounded-xl p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-mono text-[#FB8B24]">
                  Component Details · {selected.role}
                </p>
                <h3 className="text-2xl font-bold text-white mt-1.5">
                  {selected.name}
                </h3>
                <p className="text-sm sm:text-base text-[#D7EBEE] mt-3 leading-relaxed">
                  {selected.functionDesc}
                </p>
              </div>

              <div className="pt-5 border-t border-white/12 space-y-3">
                <p className="text-xs font-semibold text-[#FB8B24]">
                  Possible Maintenance Requirements
                </p>
                <ul className="space-y-2.5 text-sm text-white/90">
                  {selected.maintenanceNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5">
                      <span className="text-[#FB8B24]" aria-hidden="true">
                        ·
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-white/12">
                <p className="text-xs font-semibold text-[#CCE3E8]">
                  Common Warning Sign
                </p>
                <p className="text-sm text-white/95 mt-1">{selected.typicalIssue}</p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onEnquireComponent(
                      getSuggestedService(selected.id),
                      `Need inspection related to ${selected.name}.`
                    )
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E36414] hover:bg-[#C8530E] rounded-lg transition-colors min-h-[44px]"
                >
                  Schedule {selected.name} Inspection
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Honest Model-Variation Disclaimer */}
            <div className="flex items-start gap-2.5 text-xs text-[#A8C9D1] px-1">
              <Info className="w-4 h-4 text-[#FB8B24] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                Illustration depicts a standard two-tank ion-exchange water
                softener. Cabinet-style, manual multi-port, and twin-alternating
                commercial models have different internal layouts and component
                configurations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
