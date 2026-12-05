import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SITE_IMAGES, type ServiceOption } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface ServicesShowcaseProps {
  onBookServiceType: (service: ServiceOption, requirementNote: string) => void;
}

const VALVE_HOTSPOTS = [
  {
    id: 'head',
    label: 'Control Actuator & Timer',
    detail: 'Checked for cycle programming accuracy, motor gear wear, and regeneration triggers.',
    x: 33,
    y: 26,
  },
  {
    id: 'ports',
    label: 'Brass Port Manifold',
    detail: 'Inspected for weeping thread seals, corroded unions, and internal piston/spacer wear.',
    x: 52,
    y: 52,
  },
  {
    id: 'bypass',
    label: 'Bypass & Isolation Gauges',
    detail: 'Pressure drop verified across inlet and outlet valves to detect flow restrictions.',
    x: 72,
    y: 66,
  },
];

export function ServicesShowcase({ onBookServiceType }: ServicesShowcaseProps) {
  const [activeValveSpot, setActiveValveSpot] = useState(VALVE_HOTSPOTS[0]);

  return (
    <section id="services" className="bg-white">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 lg:pt-28 pb-12 lg:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E36414] mb-3">
              Our water softener services
            </p>
            <h2
              className="font-bold tracking-tight text-[#0F4C5C] leading-tight"
              style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)' }}
            >
              Complete water softener care under one roof
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A6168] max-w-md leading-relaxed">
            Four specialized technical disciplines—structured around how residential
            and commercial softeners actually operate over their lifespan.
          </p>
        </div>
      </div>

      {/* COMPOSITION 01: WATER SOFTENER INSTALLATION — Full-Width Architectural Annotated Feature */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch border-t border-[#0F4C5C]/12 pt-12">
          <div className="lg:col-span-7">
            <div className="relative rounded-xl overflow-hidden bg-[#F1F7F8] border border-[#0F4C5C]/10 min-h-[340px] lg:h-full">
              <SafeImage
                src={SITE_IMAGES.installationSystem}
                alt="Professionally installed residential water softener with neat UPVC inlet, outlet, bypass piping, pressure gauge, and brine tank"
                className="w-full h-full object-cover"
              />
              {/* Clean Technical Annotation Overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06222A]/90 via-[#06222A]/45 to-transparent p-5 sm:p-6">
                <div className="grid grid-cols-3 gap-4 text-white text-xs">
                  <div>
                    <p className="font-mono text-[#FB8B24]">01 / Line Pressure</p>
                    <p className="mt-0.5 text-white/90">Inlet gauge &amp; isolation valves</p>
                  </div>
                  <div>
                    <p className="font-mono text-[#FB8B24]">02 / Bypass Loop</p>
                    <p className="mt-0.5 text-white/90">Dedicated service bypass</p>
                  </div>
                  <div>
                    <p className="font-mono text-[#FB8B24]">03 / Commissioning</p>
                    <p className="mt-0.5 text-white/90">Initial flush &amp; hardness check</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="font-mono text-xs text-[#0F4C5C] tabular-nums">
                Service 01 · Residential &amp; Commercial Setup
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0F4C5C] tracking-tight">
                01. Water Softener Installation
              </h3>
              <p className="text-base text-[#35535C] leading-relaxed">
                Professional installation support for residential and commercial
                water softener systems—configured for clean plumbing geometry,
                accessible salt refilling, and dependable drainage.
              </p>
            </div>

            <ul className="space-y-3 border-t border-[#0F4C5C]/10 pt-6 text-sm text-[#23434C]">
              {[
                'Site and installation assessment',
                'System positioning and connection',
                'Inlet and outlet plumbing checks',
                'Drainage and electrical connection checks, where applicable',
                'Initial configuration and operational testing',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#E36414] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div>
              <button
                type="button"
                onClick={() =>
                  onBookServiceType(
                    'Installation',
                    'Requesting site assessment and water softener installation in Bangalore.'
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E36414] hover:bg-[#C8530E] rounded-lg transition-colors min-h-[44px]"
              >
                Book Installation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* COMPOSITION 02: ROUTINE MAINTENANCE — Soft Aqua Editorial Magazine Split */}
      <div className="bg-[#F1F7F8] border-y border-[#0F4C5C]/10 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8 order-2 lg:order-1">
              <div className="space-y-4">
                <p className="font-mono text-xs text-[#0F4C5C] tabular-nums">
                  Service 02 · Scheduled System Care
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0F4C5C] tracking-tight">
                  02. Routine Maintenance
                </h3>
                <p className="font-editorial italic text-xl text-[#0F4C5C]/90 leading-relaxed">
                  Regular servicing inspects system performance before scale quietly
                  returns to taps, geysers, and appliances.
                </p>
                <p className="text-base text-[#35535C] leading-relaxed">
                  Regular servicing to inspect system performance and identify
                  potential maintenance requirements across seasonal Bangalore
                  borewell and tanker hardness variations.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 border-t border-[#0F4C5C]/15 pt-6 text-sm text-[#23434C]">
                {[
                  'Water hardness checks',
                  'Regeneration cycle verification',
                  'Brine tank inspection',
                  'Salt level checks',
                  'Valve and drain line inspection',
                  'General system performance checks',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#0F4C5C] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    onBookServiceType(
                      'Routine Maintenance',
                      'Looking to schedule routine water softener maintenance and hardness testing.'
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F4C5C] hover:bg-[#0A3540] rounded-lg transition-colors min-h-[44px]"
                >
                  Schedule Maintenance
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="rounded-xl overflow-hidden border border-[#0F4C5C]/12 min-h-[340px] lg:h-full bg-white">
                <SafeImage
                  src={SITE_IMAGES.technicianMaintenance}
                  alt="Water softener service technician inspecting a residential control valve and testing water hardness with a digital meter"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COMPOSITION 03: RESIN MEDIA REPLACEMENT — Deep Burgundy Studio Showcase */}
      <div className="bg-[#5F0F40] text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-white/15 min-h-[340px] lg:h-full bg-[#3A0827]">
                <SafeImage
                  src={SITE_IMAGES.resinMedia}
                  alt="Macro studio photograph of amber-gold ion-exchange water softener resin beads in clear water inside a glass cylinder"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="font-mono text-xs text-[#FB8B24] tabular-nums">
                  Service 03 · Core Ion-Exchange Renewal
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  03. Resin Media Replacement
                </h3>
                <p className="text-base text-white/85 leading-relaxed max-w-2xl">
                  Inspection and replacement of exhausted or damaged resin media
                  when required. Over years of hard-water exchange, chlorine
                  exposure, or iron fouling, resin beads lose softening capacity—a
                  clean media changeout restores the vessel without replacing the
                  entire system.
                </p>
              </div>

              {/* Clean 5-Stage Process Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 border-t border-b border-white/15 py-6">
                {[
                  { step: '01', label: 'Resin condition assessment' },
                  { step: '02', label: 'Media replacement' },
                  { step: '03', label: 'Tank inspection' },
                  { step: '04', label: 'System flushing' },
                  { step: '05', label: 'Regeneration & performance checks' },
                ].map((stage) => (
                  <div key={stage.step} className="space-y-1.5">
                    <span className="font-mono text-xs text-[#FB8B24] tabular-nums">
                      {stage.step}
                    </span>
                    <p className="text-sm font-medium text-white/95 leading-snug">
                      {stage.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-white/75 max-w-md">
                  Recommended only after inspecting actual media condition and outlet
                  hardness—never replaced unnecessarily.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onBookServiceType(
                      'Resin Media Replacement',
                      'Enquiring about resin media condition assessment and replacement.'
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E36414] hover:bg-[#C8530E] rounded-lg transition-colors min-h-[44px] whitespace-nowrap shrink-0"
                >
                  Enquire About Resin Replacement
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COMPOSITION 04: VALVE & TANK REPAIRS — Interactive Technical Component Dossier */}
      <div className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="font-mono text-xs text-[#9A031E] tabular-nums">
                  Service 04 · Diagnostics &amp; Component Repair
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0F4C5C] tracking-tight">
                  04. Valve &amp; Tank Repairs
                </h3>
                <p className="text-base text-[#35535C] leading-relaxed">
                  Inspection and repair support for faulty control valves, tanks,
                  fittings and related components—targeting leaks, stuck cycles,
                  and pressure drops with precision parts.
                </p>
              </div>

              <ul className="space-y-3 border-t border-[#0F4C5C]/10 pt-6 text-sm text-[#23434C]">
                {[
                  'Control valve inspection',
                  'Injector and drain line servicing',
                  'Tank leakage checks',
                  'Fitting and connection repairs',
                  'Pump inspection, where applicable',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#E36414] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    onBookServiceType(
                      'Valve or Tank Repairs',
                      'Need technician inspection for control valve, tank, or fitting leakage repair.'
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E36414] hover:bg-[#C8530E] rounded-lg transition-colors min-h-[44px]"
                >
                  Request a Repair
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <div className="relative rounded-xl overflow-hidden border border-[#0F4C5C]/12 bg-[#0B2830] min-h-[340px] lg:h-full">
                <SafeImage
                  src={SITE_IMAGES.valveRepair}
                  alt="Technical close-up of an automatic water softener multi-port control valve assembly with brass fittings and pressure gauges"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06222A]/90 via-transparent to-transparent" />

                {/* Interactive Component Callout Markers */}
                {VALVE_HOTSPOTS.map((spot) => {
                  const isActive = spot.id === activeValveSpot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveValveSpot(spot)}
                      onMouseEnter={() => setActiveValveSpot(spot)}
                      aria-label={`Inspect ${spot.label}`}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-150 whitespace-nowrap ${
                        isActive
                          ? 'bg-[#E36414] text-white scale-105 shadow-lg z-20'
                          : 'bg-[#07262E]/85 text-white border border-white/30 hover:bg-[#0F4C5C] z-10'
                      }`}
                    >
                      {spot.label}
                    </button>
                  );
                })}

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                  <p className="text-xs font-mono text-[#FB8B24]">
                    Active Inspection Point · {activeValveSpot.label}
                  </p>
                  <p className="text-sm text-white/92 mt-1 max-w-xl">
                    {activeValveSpot.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
