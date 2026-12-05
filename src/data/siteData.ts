import heroSoftenerImg from '../assets/images/hero_softener_cinematic_1795847060665.jpg';
import hardWaterScaleImg from '../assets/images/problem_hard_water_scale_1795847060150.jpg';
import installationSystemImg from '../assets/images/service_installation_system_1795847061472.jpg';
import technicianMaintenanceImg from '../assets/images/service_technician_maintenance_1795847062110.jpg';
import resinMediaImg from '../assets/images/service_resin_media_closeup_1795847062330.jpg';
import valveRepairImg from '../assets/images/service_valve_repair_1795847063905.jpg';
import residentialBathImg from '../assets/images/residential_modern_bath_1795847062578.jpg';
import commercialPlantImg from '../assets/images/commercial_water_plant_1795847065083.jpg';

export const SITE_IMAGES = {
  heroSoftener: heroSoftenerImg,
  hardWaterScale: hardWaterScaleImg,
  installationSystem: installationSystemImg,
  technicianMaintenance: technicianMaintenanceImg,
  resinMedia: resinMediaImg,
  valveRepair: valveRepairImg,
  residentialBath: residentialBathImg,
  commercialPlant: commercialPlantImg,
} as const;

export type ServiceOption =
  | 'Installation'
  | 'Routine Maintenance'
  | 'Resin Media Replacement'
  | 'Valve or Tank Repairs';

export type PropertyTypeOption = 'Residential' | 'Commercial' | 'Industrial';

export interface EnquiryPrefill {
  service?: ServiceOption;
  propertyType?: PropertyTypeOption;
  area?: string;
  requirement?: string;
  triggerId: number;
}

export interface WaterProblemItem {
  id: string;
  symptom: string;
  shortLabel: string;
  possibleCauses: string;
  inspectionNote: string;
  recommendedService: ServiceOption;
  hotspotX: number; // percentage on problem image
  hotspotY: number;
}

export const WATER_PROBLEMS: WaterProblemItem[] = [
  {
    id: 'white-scaling',
    symptom: 'White scaling on bathroom fittings',
    shortLabel: 'Faucet & glass scaling',
    possibleCauses:
      'Hardness minerals (calcium and magnesium) passing past an exhausted resin bed, bypassed valve, or uncalibrated regeneration cycle.',
    inspectionNote:
      'Requires inlet and outlet hardness testing along with regeneration cycle review.',
    recommendedService: 'Routine Maintenance',
    hotspotX: 48,
    hotspotY: 48,
  },
  {
    id: 'soap-lather',
    symptom: 'Soap that does not lather easily',
    shortLabel: 'Poor soap lathering',
    possibleCauses:
      'Elevated outlet hardness caused by depleted salt levels, salt bridging in the brine tank, or resin saturation.',
    inspectionNote:
      'A technician tests softened output hardness and checks brine draw efficiency.',
    recommendedService: 'Routine Maintenance',
    hotspotX: 62,
    hotspotY: 66,
  },
  {
    id: 'mineral-deposits',
    symptom: 'Mineral deposits on taps and showerheads',
    shortLabel: 'Clogged showerhead nozzles',
    possibleCauses:
      'Prolonged hard-water carryover or aging ion-exchange resin that can no longer bind dissolved minerals effectively.',
    inspectionNote:
      'May point to resin bed exhaustion or a missing/malfunctioning softener setup.',
    recommendedService: 'Resin Media Replacement',
    hotspotX: 42,
    hotspotY: 22,
  },
  {
    id: 'reduced-performance',
    symptom: 'Reduced water softener performance',
    shortLabel: 'Inconsistent softness',
    possibleCauses:
      'Chlorine or iron fouling of resin beads, fouled injector screens, or changes in borewell and tanker water hardness.',
    inspectionNote:
      'Inspection evaluates resin condition, pre-filtration status, and valve timing.',
    recommendedService: 'Resin Media Replacement',
    hotspotX: 28,
    hotspotY: 36,
  },
  {
    id: 'salt-bridging',
    symptom: 'Salt bridging in the brine tank',
    shortLabel: 'Hardened salt crust',
    possibleCauses:
      'Humidity fluctuations or low-grade salt forming a solid arch above the water line, preventing brine solution from forming.',
    inspectionNote:
      'Brine tank cleaning, crust removal, and float assembly checks restore proper brine draw.',
    recommendedService: 'Routine Maintenance',
    hotspotX: 74,
    hotspotY: 54,
  },
  {
    id: 'water-leakage',
    symptom: 'Water leakage around fittings',
    shortLabel: 'Drips & weeping joints',
    possibleCauses:
      'Worn O-rings, hairline cracks in tank risers, loose bypass unions, or damaged valve seals under line pressure.',
    inspectionNote:
      'Requires targeted pressure inspection of control head seals, unions, and tank body.',
    recommendedService: 'Valve or Tank Repairs',
    hotspotX: 70,
    hotspotY: 45,
  },
  {
    id: 'incorrect-regeneration',
    symptom: 'Incorrect regeneration cycles',
    shortLabel: 'Stuck or frequent cycles',
    possibleCauses:
      'Faulty timer motor, incorrect hardness programming, jammed piston/spacer stack, or restricted drain flow.',
    inspectionNote:
      'Control valve diagnostics and injector servicing identify whether calibration or part repair is needed.',
    recommendedService: 'Valve or Tank Repairs',
    hotspotX: 34,
    hotspotY: 72,
  },
];

export interface MaintenanceCategory {
  code: 'A' | 'B' | 'C' | 'D';
  title: string;
  summary: string;
  items: string[];
  highlightParts: Array<'valve' | 'mineralTank' | 'resin' | 'brineTank' | 'plumbing' | 'drain'>;
}

export const MAINTENANCE_CATEGORIES: MaintenanceCategory[] = [
  {
    code: 'A',
    title: 'Hardness & Regeneration Checks',
    summary: 'Verifying that softened output matches your incoming water profile and system capacity.',
    items: [
      'Testing water hardness (raw inlet vs. treated outlet)',
      'Verifying regeneration cycles and timing',
      'Checking control settings and meter calibration',
      'Reviewing overall system operation under flow',
    ],
    highlightParts: ['valve', 'plumbing'],
  },
  {
    code: 'B',
    title: 'Brine Tank & Salt Care',
    summary: 'Keeping the brine chamber clean so salt dissolves evenly for every regeneration.',
    items: [
      'Inspecting for salt bridging or mushing',
      'Cleaning the brine tank interior and bottom sediment',
      'Checking salt levels and refill suitability',
      'Inspecting brine-related components and float valves',
    ],
    highlightParts: ['brineTank'],
  },
  {
    code: 'C',
    title: 'Media & Valves',
    summary: 'Assessing the ion-exchange core and fluid-routing pathways inside the control assembly.',
    items: [
      'Inspecting resin media condition and bed level',
      'Replacing resin media when required',
      'Cleaning pre-filters and sediment housings',
      'Servicing control valves and brine injectors',
      'Checking drain lines for flow restriction',
    ],
    highlightParts: ['mineralTank', 'resin', 'valve', 'drain'],
  },
  {
    code: 'D',
    title: 'Leak & Repair Work',
    summary: 'Addressing pressure losses, dripping joints, and worn mechanical hardware.',
    items: [
      'Inspecting fittings, bypass unions, and pipe connections',
      'Checking for water leakage around tank neck and seals',
      'Fixing faulty control valves, pistons, or O-rings',
      'Inspecting booster pumps and related components where applicable',
    ],
    highlightParts: ['plumbing', 'valve', 'mineralTank'],
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  detail: string;
  phase: 'Enquiry' | 'Diagnostics' | 'Execution';
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Submit Your Enquiry',
    detail: 'Share your property type, Bangalore locality, and service need via the online form, phone, or WhatsApp.',
    phase: 'Enquiry',
  },
  {
    number: '02',
    title: 'Explain Your Water Softener Issue',
    detail: 'Tell our service desk about scaling, valve errors, salt usage, leakage, or new installation plans.',
    phase: 'Enquiry',
  },
  {
    number: '03',
    title: 'Schedule a Technician Visit',
    detail: 'Confirm a convenient inspection window with a trained technician serving your Bangalore zone.',
    phase: 'Enquiry',
  },
  {
    number: '04',
    title: 'Inspect the System',
    detail: 'On-site hardness testing, valve and brine tank checks, resin evaluation, and plumbing line inspection.',
    phase: 'Diagnostics',
  },
  {
    number: '05',
    title: 'Recommend the Required Service',
    detail: 'Receive a clear explanation of findings, necessary parts or media work, and an upfront service estimate.',
    phase: 'Diagnostics',
  },
  {
    number: '06',
    title: 'Complete the Agreed Maintenance or Repair',
    detail: 'Technician performs installation, servicing, resin replacement, brine cleaning, or valve repair cleanly.',
    phase: 'Execution',
  },
  {
    number: '07',
    title: 'Perform Operational Checks',
    detail: 'Post-service regeneration verification, leak check, and softened water hardness confirmation before handover.',
    phase: 'Execution',
  },
];

export interface SystemComponentInfo {
  id:
    | 'control-valve'
    | 'mineral-tank'
    | 'resin-media'
    | 'brine-tank'
    | 'salt'
    | 'inlet-outlet'
    | 'drain-line';
  name: string;
  role: string;
  functionDesc: string;
  maintenanceNotes: string[];
  typicalIssue: string;
}

export const SYSTEM_COMPONENTS: SystemComponentInfo[] = [
  {
    id: 'control-valve',
    name: 'Control Valve',
    role: 'Flow Routing & Regeneration Brain',
    functionDesc:
      'Mounted atop the mineral vessel, the control valve directs incoming hard water through the resin bed and automates backwash, brine draw, rinse, and refill stages.',
    maintenanceNotes: [
      'Clean brine injector screens and throat periodically',
      'Verify hardness settings, clock, and flow-meter counts',
      'Inspect seals, spacers, and pistons if leaking or stuck in cycle',
    ],
    typicalIssue: 'Continuous drain flow, error codes, or missed regeneration cycles.',
  },
  {
    id: 'mineral-tank',
    name: 'Mineral Tank (FRP Vessel)',
    role: 'Pressurized Softening Chamber',
    functionDesc:
      'Houses the ion-exchange resin bed and internal riser tube under operating line pressure while incoming hard water flows downward through the media.',
    maintenanceNotes: [
      'Check tank neck threads and O-ring seal for moisture',
      'Inspect distributor basket and riser pipe during resin changeouts',
      'Ensure stable, level floor placement away from direct impact',
    ],
    typicalIssue: 'Weeping around the tank neck adapter or pressure drop across the vessel.',
  },
  {
    id: 'resin-media',
    name: 'Resin Media',
    role: 'Ion-Exchange Bed',
    functionDesc:
      'Thousands of negatively charged polymer beads attract hardness minerals (calcium and magnesium ions) from water in exchange for sodium ions.',
    maintenanceNotes: [
      'Assess bead integrity when outlet water stays hard after regeneration',
      'Flush iron or silt buildup; replace exhausted or chlorine-degraded media',
      'Maintain upstream sediment/carbon pre-filtration to extend resin life',
    ],
    typicalIssue: 'Gradual loss of softening capacity, resin beads in lines, or pressure loss.',
  },
  {
    id: 'brine-tank',
    name: 'Brine Tank',
    role: 'Salt Dissolution & Brine Storage',
    functionDesc:
      'Holds regeneration salt and a measured volume of water to create concentrated brine drawn into the mineral tank during regeneration.',
    maintenanceNotes: [
      'Clean accumulated insoluble salt sludge from the tank floor',
      'Check safety float valve and brine well tubing for obstructions',
      'Confirm proper refill water height after regeneration',
    ],
    typicalIssue: 'Excess standing water, sludge buildup, or clogged brine pickup screen.',
  },
  {
    id: 'salt',
    name: 'Regeneration Salt',
    role: 'Resin Recharging Agent',
    functionDesc:
      'Dissolves into brine solution to flush trapped hardness ions off the resin beads and recharge the bed for the next service cycle.',
    maintenanceNotes: [
      'Use clean, low-insoluble water-softener grade salt pellets or tablets',
      'Inspect periodically for salt bridging (crust) or mushing at the base',
      'Avoid overfilling above recommended tank levels in humid conditions',
    ],
    typicalIssue: 'Salt level never drops (signaling a salt bridge or faulty brine draw).',
  },
  {
    id: 'inlet-outlet',
    name: 'Inlet & Outlet Connections',
    role: 'Plumbing Integration & Bypass',
    functionDesc:
      'Connects the main raw water supply into the softener and returns softened water to household or commercial distribution lines, typically via a bypass manifold.',
    maintenanceNotes: [
      'Inspect union nuts, ball valves, and pressure gauges for drips',
      'Confirm bypass valve is fully open in service mode, not partially bypassed',
      'Check pre-filter cartridges installed ahead of the inlet line',
    ],
    typicalIssue: 'Hard water leaking past a partially open bypass valve or dripping unions.',
  },
  {
    id: 'drain-line',
    name: 'Drain Line',
    role: 'Backwash & Brine Discharge Path',
    functionDesc:
      'Carries flushed hardness minerals, sediment, and spent brine water safely away from the control valve to a floor drain or utility discharge point.',
    maintenanceNotes: [
      'Verify unobstructed routing with no kinks, pinches, or blockages',
      'Inspect drain line flow control (DLFC) button during valve servicing',
      'Ensure proper air gap at the discharge point to prevent back-siphonage',
    ],
    typicalIssue: 'Slow backwash, salty taste after regeneration, or tank overfilling.',
  },
];

export interface BangaloreArea {
  id: string;
  name: string;
  zone: 'East' | 'South' | 'Central' | 'North' | 'West';
  x: number; // SVG map coordinates (viewBox 0 0 600 560)
  y: number;
  propertyMix: string;
  waterContext: string;
}

export const BANGALORE_AREAS: BangaloreArea[] = [
  {
    id: 'whitefield',
    name: 'Whitefield',
    zone: 'East',
    x: 495,
    y: 235,
    propertyMix: 'Gated communities, villas & tech parks',
    waterContext: 'High borewell and tanker dependency often requires routine hardness checks and resin care.',
  },
  {
    id: 'kr-puram',
    name: 'KR Puram',
    zone: 'East',
    x: 455,
    y: 175,
    propertyMix: 'Apartments & independent residences',
    waterContext: 'Mixed water supply setups benefit from pre-filter cleaning and periodic valve calibration.',
  },
  {
    id: 'marathahalli',
    name: 'Marathahalli',
    zone: 'East',
    x: 432,
    y: 268,
    propertyMix: 'Apartments, hostels & commercial kitchens',
    waterContext: 'Frequent high-demand operation makes regeneration timing and brine tank checks essential.',
  },
  {
    id: 'bellandur',
    name: 'Bellandur',
    zone: 'East',
    x: 410,
    y: 326,
    propertyMix: 'High-rise apartments & office campuses',
    waterContext: 'Multi-user apartment softeners require scheduled resin assessment and salt-bridge prevention.',
  },
  {
    id: 'sarjapur-road',
    name: 'Sarjapur Road',
    zone: 'South',
    x: 465,
    y: 382,
    propertyMix: 'Villas, gated enclaves & residential layouts',
    waterContext: 'Borewell-fed villas frequently schedule whole-home installations and resin replacements.',
  },
  {
    id: 'electronic-city',
    name: 'Electronic City',
    zone: 'South',
    x: 382,
    y: 468,
    propertyMix: 'Apartments, hotels & industrial units',
    waterContext: 'Residential and commercial plant inspections, valve servicing, and media changeouts.',
  },
  {
    id: 'hsr-layout',
    name: 'HSR Layout',
    zone: 'South',
    x: 356,
    y: 358,
    propertyMix: 'Independent homes, villas & boutique offices',
    waterContext: 'Popular corridor for compact whole-house installations and bi-annual routine servicing.',
  },
  {
    id: 'koramangala',
    name: 'Koramangala',
    zone: 'Central',
    x: 332,
    y: 306,
    propertyMix: 'Residences, restaurants & hospitality venues',
    waterContext: 'Commercial kitchen and residential utility systems serviced for scale control and valve upkeep.',
  },
  {
    id: 'indiranagar',
    name: 'Indiranagar',
    zone: 'Central',
    x: 368,
    y: 232,
    propertyMix: 'Independent houses, cafes & offices',
    waterContext: 'Precision space-saving utility installations, leak repairs, and hardness testing.',
  },
  {
    id: 'jayanagar',
    name: 'Jayanagar',
    zone: 'South',
    x: 258,
    y: 336,
    propertyMix: 'Independent homes & residential buildings',
    waterContext: 'Upgrading older manual softeners, resin media refresh, and control valve repairs.',
  },
  {
    id: 'jp-nagar',
    name: 'JP Nagar',
    zone: 'South',
    x: 266,
    y: 406,
    propertyMix: 'Villas, apartments & clinics',
    waterContext: 'Routine maintenance visits, brine tank cleaning, and hardness diagnostics.',
  },
  {
    id: 'banashankari',
    name: 'Banashankari',
    zone: 'West',
    x: 204,
    y: 374,
    propertyMix: 'Independent houses & mid-size apartments',
    waterContext: 'System servicing, pre-filter maintenance, and tank or union leakage repairs.',
  },
  {
    id: 'rajajinagar',
    name: 'Rajajinagar',
    zone: 'West',
    x: 185,
    y: 222,
    propertyMix: 'Homes, commercial buildings & workshops',
    waterContext: 'Residential softener troubleshooting and commercial vessel maintenance support.',
  },
  {
    id: 'hebbal',
    name: 'Hebbal',
    zone: 'North',
    x: 288,
    y: 132,
    propertyMix: 'Gated communities, business parks & hospitals',
    waterContext: 'High-capacity residential and institutional water softening maintenance and inspections.',
  },
  {
    id: 'yelahanka',
    name: 'Yelahanka',
    zone: 'North',
    x: 282,
    y: 66,
    propertyMix: 'Villas, residential townships & institutions',
    waterContext: 'Borewell water softener installations, resin media changeouts, and valve repairs.',
  },
];

export interface ServiceFieldLog {
  id: string;
  segment: 'Residential' | 'Commercial';
  propertyContext: string;
  locality: string;
  reportedSymptom: string;
  servicePerformed: string;
  technicalOutcome: string;
}

export const SERVICE_FIELD_LOGS: ServiceFieldLog[] = [
  {
    id: 'log-1',
    segment: 'Residential',
    propertyContext: 'Independent Villa Utility System',
    locality: 'Whitefield, Bangalore',
    reportedSymptom:
      'Persistent white scale returning on bathroom glass and rain showerheads despite salt being topped up regularly.',
    servicePerformed:
      'Brine tank inspection revealed severe salt bridging. Cleared hardened salt arch, cleaned brine well and injector screen, and recalibrated regeneration interval.',
    technicalOutcome:
      'Restored normal brine draw and verified softened water hardness at outlet taps during handover checks.',
  },
  {
    id: 'log-2',
    segment: 'Residential',
    propertyContext: 'Apartment Utility Softener',
    locality: 'Sarjapur Road, Bangalore',
    reportedSymptom:
      'Five-year-old softener stopped softening borewell water even after manual regeneration cycles.',
    servicePerformed:
      'Inspected mineral vessel and sampled exhausted resin media. Completed full resin media replacement, riser tube check, vessel flush, and cycle verification.',
    technicalOutcome:
      'System returned to expected softening capacity with clean inlet-to-outlet differential pressure.',
  },
  {
    id: 'log-3',
    segment: 'Commercial',
    propertyContext: 'Hospitality & Commercial Kitchen Setup',
    locality: 'Indiranagar, Bangalore',
    reportedSymptom:
      'Continuous slow water discharge from drain line and minor weeping near the bypass manifold union.',
    servicePerformed:
      'Disassembled multi-port control valve head, replaced worn seal/spacer assembly and union O-rings, then pressure-tested all fittings.',
    technicalOutcome:
      'Eliminated drain line water loss and stabilized regeneration schedule for peak kitchen shifts.',
  },
  {
    id: 'log-4',
    segment: 'Commercial',
    propertyContext: 'Office & Commercial Facility',
    locality: 'Bellandur, Bangalore',
    reportedSymptom:
      'Scheduled preventive inspection requested ahead of peak summer tanker water usage.',
    servicePerformed:
      'Conducted raw and treated water hardness testing, pre-filter cleaning, brine tank desludging, and automatic valve timing audit.',
    technicalOutcome:
      'Documented baseline hardness readings and adjusted regeneration frequency to match higher seasonal water hardness.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How often should a water softener be serviced?',
    answer:
      'For most Bangalore homes using borewell or tanker water, a routine inspection every 6 to 12 months helps keep hardness levels consistent, prevent salt bridging, and catch valve wear early. Commercial systems with high daily water usage typically benefit from quarterly or bi-annual checkups.',
  },
  {
    question: 'What are the signs that resin media needs replacement?',
    answer:
      'Common signs include hard water returning quickly after regeneration, persistent scaling on fixtures despite proper salt consumption, reduced water pressure across the softener vessel, or visible resin beads appearing in aerators. An on-site hardness test and media inspection confirm whether regeneration tuning or resin replacement is needed.',
  },
  {
    question: 'Why is my water softener not regenerating properly?',
    answer:
      'Regeneration issues can stem from salt bridging in the brine tank, a clogged brine injector, incorrect timer or meter programming, low water pressure, a blocked drain line, or worn internal valve seals. A technician checks each stage to pinpoint the exact cause before recommending repairs.',
  },
  {
    question: 'What causes salt bridging in a brine tank?',
    answer:
      'Salt bridging occurs when moisture, humidity changes, or fine salt impurities fuse salt granules into a hard crust above the water level in the brine tank. Because water cannot reach the salt above the bridge, brine is not formed properly during regeneration.',
  },
  {
    question: 'What happens during routine water softener maintenance?',
    answer:
      'A standard maintenance visit typically includes testing inlet and outlet water hardness, verifying regeneration settings, inspecting and cleaning the brine tank if needed, checking salt levels, inspecting the control valve, injectors, pre-filters, and drain line, and checking plumbing joints for leaks. Exact tasks depend on your equipment type and condition.',
  },
  {
    question: 'Can a faulty control valve be repaired?',
    answer:
      'In many cases, yes. Issues such as clogged injectors, worn O-rings, sticking pistons, or misconfigured timers can often be resolved through targeted valve servicing and part replacement. If the valve body is cracked or obsolete, a full control valve replacement may be recommended after inspection.',
  },
  {
    question: 'Do you provide water softener installation in Bangalore?',
    answer:
      'Yes. We provide residential and commercial water softener installation support across our served Bangalore localities, including site assessment, system positioning, inlet/outlet and bypass plumbing checks, drainage and electrical checks where applicable, and initial commissioning.',
  },
  {
    question: 'Do you provide residential and commercial services?',
    answer:
      'Yes. Our technicians service compact whole-house softeners in apartments, villas, and independent homes as well as higher-capacity single and twin-vessel softening plants in hotels, restaurants, offices, commercial buildings, and institutional facilities.',
  },
  {
    question: 'How can I book a technician visit?',
    answer:
      'You can submit the enquiry form at the top of this page, request a callback, or connect with our Bangalore service desk via phone or WhatsApp. Share your locality, property type, and issue so we can confirm technician availability and schedule a convenient visit.',
  },
  {
    question: 'How do I know whether my water softener needs repair or replacement?',
    answer:
      'Most performance drops can be resolved through routine servicing, valve repair, or resin media replacement rather than replacing the entire unit. Full replacement is generally only considered when the pressure tank itself is structurally damaged, replacement parts are unavailable, or your property water demand has outgrown the system capacity.',
  },
];

export const BUSINESS_CONTACT = {
  brandName: 'Deccan HydroTech',
  phoneDisplay: '+91 80 4128 7400',
  phoneHref: 'tel:+918041287400',
  whatsappNumber: '918041287400',
  email: 'service@deccanhydrotech.in',
  officeAddress: 'Service Dispatch Desk, Indiranagar & Outer Ring Road Corridor, Bengaluru, Karnataka',
  operatingHours: 'Mon – Sat: 8:30 AM – 7:30 PM · Sun: Scheduled Visits Only',
  mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Bengaluru+Karnataka+India',
};
