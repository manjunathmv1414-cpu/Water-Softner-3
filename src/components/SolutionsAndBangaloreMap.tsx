import { useState } from 'react';
import { ArrowRight, MapPin, ExternalLink, Info } from 'lucide-react';
import {
  BANGALORE_AREAS,
  BUSINESS_CONTACT,
  SITE_IMAGES,
  type BangaloreArea,
  type PropertyTypeOption,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

interface SolutionsAndBangaloreMapProps {
  onSelectPropertySolution: (
    propertyType: PropertyTypeOption,
    requirementNote: string
  ) => void;
  onSelectBangaloreArea: (areaName: string) => void;
}

type ZoneFilter = 'All' | BangaloreArea['zone'];

const ZONE_FILTERS: ZoneFilter[] = ['All', 'East', 'South', 'Central', 'North', 'West'];

export function SolutionsAndBangaloreMap({
  onSelectPropertySolution,
  onSelectBangaloreArea,
}: SolutionsAndBangaloreMapProps) {
  const [zoneFilter, setZoneFilter] = useState<ZoneFilter>('All');
  const [selectedAreaId, setSelectedAreaId] = useState<string>('whitefield');

  const filteredAreas =
    zoneFilter === 'All'
      ? BANGALORE_AREAS
      : BANGALORE_AREAS.filter((a) => a.zone === zoneFilter);

  const activeArea =
    BANGALORE_AREAS.find((a) => a.id === selectedAreaId) ?? BANGALORE_AREAS[0];

  return (
    <>
      {/* SECTION 07 — RESIDENTIAL & COMMERCIAL SOLUTIONS */}
      <section
        id="solutions"
        className="py-20 lg:py-28 bg-white border-b border-[#0F4C5C]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14 lg:mb-16">
            <p className="text-sm font-medium text-[#E36414] mb-3">
              Residential &amp; commercial solutions
            </p>
            <h2
              className="font-bold tracking-tight text-[#0F4C5C] leading-tight"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Tailored water softener care for homes and high-demand properties.
            </h2>
          </div>

          <div className="space-y-12 lg:space-y-16">
            {/* Editorial Experience 01: Residential Water Softener Services */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-7">
                <div className="rounded-xl overflow-hidden border border-[#0F4C5C]/12 min-h-[340px] lg:h-[460px] bg-[#F1F7F8]">
                  <SafeImage
                    src={SITE_IMAGES.residentialBath}
                    alt="Modern Bangalore villa bathroom with spotless frameless glass shower enclosure and clean flowing rain shower"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between py-2 space-y-8">
                <div className="space-y-4">
                  <p className="text-xs font-mono text-[#0F4C5C]">
                    Residential Sector · Household Softening Systems
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#0F4C5C] tracking-tight">
                    Residential Water Softener Services
                  </h3>
                  <p className="text-base text-[#35535C] leading-relaxed">
                    Clean, compact installations and attentive routine care for
                    everyday domestic water management—protecting bathroom
                    fittings, solar heaters, washing machines, and glass
                    enclosures from scale.
                  </p>
                </div>

                <div className="border-t border-[#0F4C5C]/12 pt-5">
                  <p className="text-xs font-semibold text-[#5A757D] mb-3">
                    Serving Residential Property Types
                  </p>
                  <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm font-medium text-[#0B2830]">
                    <span>Apartments</span>
                    <span>Villas</span>
                    <span>Independent houses</span>
                    <span>Residential buildings</span>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectPropertySolution(
                        'Residential',
                        'Residential water softener service enquiry (apartment / villa / independent house).'
                      )
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E36414] hover:bg-[#C8530E] rounded-lg transition-colors min-h-[44px]"
                  >
                    Residential Service Enquiry
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Editorial Experience 02: Commercial Water Softener Services */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-12 border-t border-[#0F4C5C]/12">
              <div className="lg:col-span-5 flex flex-col justify-between py-2 space-y-8 order-2 lg:order-1">
                <div className="space-y-4">
                  <p className="text-xs font-mono text-[#5F0F40]">
                    Commercial &amp; Institutional · High-Capacity Plants
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#0F4C5C] tracking-tight">
                    Commercial Water Softener Services
                  </h3>
                  <p className="text-base text-[#35535C] leading-relaxed">
                    Preventive maintenance, control valve repairs, and resin
                    bed replacements for continuous-duty softening plants—keeping
                    boilers, dishwashers, cooling loops, and hospitality lines
                    operating reliably.
                  </p>
                </div>

                <div className="border-t border-[#0F4C5C]/12 pt-5">
                  <p className="text-xs font-semibold text-[#5A757D] mb-3">
                    Serving Commercial &amp; Institutional Facilities
                  </p>
                  <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm font-medium text-[#0B2830]">
                    <span>Hotels &amp; hospitality</span>
                    <span>Restaurants &amp; kitchens</span>
                    <span>Offices &amp; campuses</span>
                    <span>Commercial buildings</span>
                    <span>Institutional facilities</span>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectPropertySolution(
                        'Commercial',
                        'Commercial water softener service enquiry (hotel / restaurant / office / building plant).'
                      )
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F4C5C] hover:bg-[#0A3540] rounded-lg transition-colors min-h-[44px]"
                  >
                    Commercial Service Enquiry
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2">
                <div className="rounded-xl overflow-hidden border border-[#0F4C5C]/12 min-h-[340px] lg:h-[460px] bg-[#0B2830]">
                  <SafeImage
                    src={SITE_IMAGES.commercialPlant}
                    alt="Commercial water softening plant room with twin FRP mineral vessels, stainless manifold piping, and pressure gauges"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — INTERACTIVE BANGALORE SERVICE COVERAGE MAP */}
      <section
        id="bangalore-coverage"
        className="py-20 lg:py-28 bg-[#F1F7F8] border-b border-[#0F4C5C]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#E36414] mb-3">
                Service coverage across Bangalore
              </p>
              <h2
                className="font-bold tracking-tight text-[#0F4C5C] leading-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                Local water softener service across Bangalore
              </h2>
              <p className="mt-3 text-base text-[#4A6168] leading-relaxed">
                Explore the Bangalore neighbourhoods our field technicians
                actively serve. Select any marker to view local service notes
                and pre-fill your area enquiry.
              </p>
            </div>

            {/* Interactive Zone Filter Buttons */}
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#0F4C5C]/12 rounded-lg self-start lg:self-auto"
              role="group"
              aria-label="Filter Bangalore coverage zones"
            >
              {ZONE_FILTERS.map((zone) => (
                <button
                  key={zone}
                  type="button"
                  onClick={() => {
                    setZoneFilter(zone);
                    if (zone !== 'All') {
                      const first = BANGALORE_AREAS.find((a) => a.zone === zone);
                      if (first) setSelectedAreaId(first.id);
                    }
                  }}
                  aria-pressed={zoneFilter === zone}
                  className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap min-h-[36px] ${
                    zoneFilter === zone
                      ? 'bg-[#0F4C5C] text-white'
                      : 'text-[#35535C] hover:text-[#0F4C5C] hover:bg-[#F1F7F8]'
                  }`}
                >
                  {zone}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Interactive SVG Bengaluru Coverage Map */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-[#0F4C5C]/12 p-4 sm:p-6 flex flex-col justify-between">
              <svg
                viewBox="0 0 600 540"
                role="img"
                aria-label="Interactive service coverage map of Bangalore neighbourhoods"
                className="w-full h-auto"
              >
                {/* Soft Bengaluru Ring Road & Arterial Corridor Geometry */}
                <rect width="600" height="540" rx="10" fill="#F8FBFC" />

                {/* Outer Ring Road & NICE Road schematic contours */}
                <ellipse
                  cx="312"
                  cy="274"
                  rx="215"
                  ry="200"
                  fill="none"
                  stroke="#0F4C5C"
                  strokeOpacity="0.1"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                <ellipse
                  cx="310"
                  cy="275"
                  rx="132"
                  ry="124"
                  fill="#0F4C5C"
                  fillOpacity="0.035"
                  stroke="#0F4C5C"
                  strokeOpacity="0.16"
                  strokeWidth="1.5"
                />

                {/* Key Arterial Corridors */}
                <path
                  d="M 282 32 L 296 270 L 385 505"
                  stroke="#0F4C5C"
                  strokeOpacity="0.12"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M 110 232 L 320 264 L 545 235"
                  stroke="#0F4C5C"
                  strokeOpacity="0.12"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M 155 415 L 330 306 L 490 398"
                  stroke="#0F4C5C"
                  strokeOpacity="0.12"
                  strokeWidth="2"
                  fill="none"
                />

                {/* Compass & Map Title */}
                <text
                  x="24"
                  y="32"
                  fill="#0F4C5C"
                  fontSize="11"
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight="500"
                >
                  BENGALURU SERVICE CORRIDORS (15 CONFIRMED ZONES)
                </text>

                {/* Interactive Location Markers */}
                {BANGALORE_AREAS.map((area) => {
                  const isActive = area.id === activeArea.id;
                  const isVisible =
                    zoneFilter === 'All' || area.zone === zoneFilter;
                  return (
                    <g
                      key={area.id}
                      onClick={() => setSelectedAreaId(area.id)}
                      className="cursor-pointer transition-opacity duration-200"
                      opacity={isVisible ? 1 : 0.25}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${area.name} service area`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedAreaId(area.id);
                        }
                      }}
                    >
                      {isActive && (
                        <circle
                          cx={area.x}
                          cy={area.y}
                          r="20"
                          fill="#E36414"
                          fillOpacity="0.18"
                        />
                      )}
                      <circle
                        cx={area.x}
                        cy={area.y}
                        r={isActive ? 9 : 6.5}
                        fill={isActive ? '#E36414' : '#0F4C5C'}
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                      />
                      <text
                        x={area.x}
                        y={area.y - 13}
                        textAnchor="middle"
                        fill={isActive ? '#9A031E' : '#0B2830'}
                        fontSize={isActive ? '12' : '10.5'}
                        fontFamily="DM Sans, sans-serif"
                        fontWeight={isActive ? '700' : '600'}
                      >
                        {area.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="mt-4 pt-4 border-t border-[#0F4C5C]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4A6168]">
                <span className="flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-[#0F4C5C] shrink-0" aria-hidden="true" />
                  Showing active Bangalore service zones. For outskirts, confirm availability on enquiry.
                </span>
                <a
                  href={BUSINESS_CONTACT.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0F4C5C] hover:text-[#E36414] transition-colors whitespace-nowrap"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right: Selected Locality Details + Quick Area Selector List */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              {/* Active Locality Spotlight */}
              <div className="bg-white rounded-xl border border-[#0F4C5C]/15 p-6 sm:p-7 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-mono text-[#E36414]">
                      {activeArea.zone} Bangalore · Active Service Area
                    </p>
                    <h3 className="text-2xl font-bold text-[#0F4C5C] mt-1 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-[#E36414] shrink-0" aria-hidden="true" />
                      {activeArea.name}
                    </h3>
                  </div>
                </div>

                <div className="space-y-3 text-sm border-t border-[#0F4C5C]/10 pt-4">
                  <div>
                    <p className="text-xs font-semibold text-[#5A757D]">
                      Common Property Mix
                    </p>
                    <p className="text-[#0B2830] mt-0.5">{activeArea.propertyMix}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#5A757D]">
                      Local Water &amp; Softener Context
                    </p>
                    <p className="text-[#35535C] mt-0.5 leading-relaxed">
                      {activeArea.waterContext}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectBangaloreArea(activeArea.name)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E36414] hover:bg-[#C8530E] rounded-lg transition-colors min-h-[44px]"
                >
                  Book Service in {activeArea.name}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Clean Area Directory Grid */}
              <div className="bg-white rounded-xl border border-[#0F4C5C]/12 p-6">
                <p className="text-xs font-semibold text-[#0F4C5C] mb-4">
                  Confirmed Service Localities ({filteredAreas.length})
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {filteredAreas.map((area) => {
                    const isSelected = area.id === activeArea.id;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => setSelectedAreaId(area.id)}
                        className={`text-left px-3 py-2 text-xs font-medium rounded-md transition-colors truncate min-h-[38px] ${
                          isSelected
                            ? 'bg-[#0F4C5C] text-white'
                            : 'bg-[#F7F9FA] text-[#23434C] hover:bg-[#E7F2F4] hover:text-[#0F4C5C]'
                        }`}
                      >
                        {area.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
