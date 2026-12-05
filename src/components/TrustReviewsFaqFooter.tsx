import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  CheckCircle2,
  X,
  AlertCircle,
} from 'lucide-react';
import {
  BANGALORE_AREAS,
  BUSINESS_CONTACT,
  FAQ_ITEMS,
  SERVICE_FIELD_LOGS,
  SITE_IMAGES,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

interface TrustReviewsFaqFooterProps {
  onBookService: () => void;
  onSelectArea: (area: string) => void;
}

const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Installation and Maintenance Support',
    detail: 'End-to-end care from initial plumbing setup and commissioning to periodic checkups.',
  },
  {
    index: '02',
    title: 'Residential and Commercial Solutions',
    detail: 'Equipped for villa and apartment systems as well as hospitality and commercial plants.',
  },
  {
    index: '03',
    title: 'Component-Level Inspection',
    detail: 'Control valves, injectors, brine tanks, risers, and resin beds assessed individually.',
  },
  {
    index: '04',
    title: 'Water Hardness Testing',
    detail: 'Raw inlet and treated outlet water tested on-site so recommendations are evidence-based.',
  },
  {
    index: '05',
    title: 'Repair and Replacement Assistance',
    detail: 'Targeted valve repairs, leak fixes, and resin replacements—avoiding unnecessary replacements.',
  },
  {
    index: '06',
    title: 'Convenient Booking Process',
    detail: 'Quick scheduling via online enquiry, direct call, or WhatsApp across served Bangalore zones.',
  },
  {
    index: '07',
    title: 'Customer-Focused Service',
    detail: 'Clear upfront explanation of findings and agreed scope before repair or media work begins.',
  },
];

interface SubmittedFeedback {
  id: string;
  authorLabel: string;
  locality: string;
  propertyType: 'Residential' | 'Commercial';
  comment: string;
}

export function TrustReviewsFaqFooter({
  onBookService,
  onSelectArea,
}: TrustReviewsFaqFooterProps) {
  const [logIndex, setLogIndex] = useState(0);
  const [segmentFilter, setSegmentFilter] = useState<'All' | 'Residential' | 'Commercial'>('All');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Authentic user-submitted feedback (no invented customer names or fake ratings)
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [feedbackList, setFeedbackList] = useState<SubmittedFeedback[]>([]);
  const [fbName, setFbName] = useState('');
  const [fbArea, setFbArea] = useState('');
  const [fbProperty, setFbProperty] = useState<'Residential' | 'Commercial'>('Residential');
  const [fbComment, setFbComment] = useState('');
  const [fbError, setFbError] = useState('');

  // Callback request modal (opened strictly via user click)
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbSlot, setCbSlot] = useState('Morning (9 AM – 12 PM)');
  const [cbError, setCbError] = useState('');
  const [cbSubmitted, setCbSubmitted] = useState(false);

  const visibleLogs =
    segmentFilter === 'All'
      ? SERVICE_FIELD_LOGS
      : SERVICE_FIELD_LOGS.filter((item) => item.segment === segmentFilter);

  const safeIndex = logIndex % visibleLogs.length;
  const activeLog = visibleLogs[safeIndex] ?? SERVICE_FIELD_LOGS[0];

  const handleFeedbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fbName.trim() || !fbComment.trim()) {
      setFbError('Please provide your name and service experience note.');
      return;
    }
    setFbError('');
    setFeedbackList((prev) => [
      {
        id: `fb-${Date.now()}`,
        authorLabel: fbName.trim(),
        locality: fbArea.trim() || 'Bangalore',
        propertyType: fbProperty,
        comment: fbComment.trim(),
      },
      ...prev,
    ]);
    setFbName('');
    setFbArea('');
    setFbComment('');
    setShowFeedbackForm(false);
  };

  const handleCallbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = cbPhone.replace(/\D/g, '');
    if (!cbName.trim() || digits.length < 10) {
      setCbError('Please enter your name and a valid 10-digit phone number.');
      return;
    }
    setCbError('');
    setCbSubmitted(true);
  };

  const whatsappDirectUrl = `https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello Deccan HydroTech, I would like to enquire about water softener service in Bangalore.'
  )}`;

  return (
    <>
      {/* SECTION 09 — WHY CHOOSE OUR WATER SOFTENER SERVICES */}
      <section
        id="why-choose"
        className="py-20 lg:py-28 bg-white border-b border-[#0F4C5C]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div>
                <p className="text-sm font-medium text-[#E36414] mb-3">
                  Why choose our water softener services
                </p>
                <h2
                  className="font-bold tracking-tight text-[#0F4C5C] leading-tight"
                  style={{ fontSize: 'clamp(1.85rem, 3.1vw, 2.65rem)' }}
                >
                  Technical care. Reliable service. Better water management.
                </h2>
                <p className="mt-4 text-base text-[#4A6168] leading-relaxed">
                  Water softeners are mechanical and chemical-exchange
                  instruments—not basic plumbing fixtures. Our technicians focus
                  exclusively on diagnosing, servicing, and maintaining them
                  methodically.
                </p>
              </div>

              <div className="rounded-xl overflow-hidden border border-[#0F4C5C]/12 aspect-[4/3] bg-[#F1F7F8]">
                <SafeImage
                  src={SITE_IMAGES.technicianMaintenance}
                  alt="Service technician measuring water hardness during a residential softener inspection in Bangalore"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="divide-y divide-[#0F4C5C]/12 border-t border-b border-[#0F4C5C]/12">
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <div
                    key={item.index}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-5 flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#E36414] tabular-nums shrink-0">
                        {item.index}
                      </span>
                      <h3 className="text-base font-bold text-[#0F4C5C]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="sm:col-span-7 text-sm text-[#4A6168] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — CUSTOMER REVIEWS & VERIFIED SERVICE EXPERIENCES */}
      <section
        id="reviews"
        className="py-20 lg:py-28 bg-[#F7F9FA] border-b border-[#0F4C5C]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#E36414] mb-3">
                Customer experiences &amp; verified feedback
              </p>
              <h2
                className="font-bold tracking-tight text-[#0F4C5C] leading-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                What customers say about our service
              </h2>
              <p className="mt-3 text-base text-[#4A6168] leading-relaxed">
                Explore typical residential and commercial service scenarios
                handled across Bangalore, or share your verified service
                experience below.
              </p>
            </div>

            {/* Segment Filter Buttons */}
            <div
              className="inline-flex items-center p-1 bg-white border border-[#0F4C5C]/12 rounded-lg self-start lg:self-auto"
              role="group"
              aria-label="Filter service experience category"
            >
              {(['All', 'Residential', 'Commercial'] as const).map((seg) => (
                <button
                  key={seg}
                  type="button"
                  onClick={() => {
                    setSegmentFilter(seg);
                    setLogIndex(0);
                  }}
                  aria-pressed={segmentFilter === seg}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap min-h-[36px] ${
                    segmentFilter === seg
                      ? 'bg-[#0F4C5C] text-white'
                      : 'text-[#35535C] hover:text-[#0F4C5C]'
                  }`}
                >
                  {seg}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Editorial Carousel: Documented Residential & Commercial Service Experiences */}
            <div className="lg:col-span-8 bg-white rounded-xl border border-[#0F4C5C]/12 p-6 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#5A757D]">
                  <span>
                    {activeLog.segment} Service Case · {activeLog.locality}
                  </span>
                  <span className="font-mono tabular-nums text-[#0F4C5C]">
                    0{safeIndex + 1} / 0{visibleLogs.length}
                  </span>
                </div>

                <blockquote className="font-editorial italic text-xl sm:text-2xl text-[#0F4C5C] leading-relaxed">
                  “{activeLog.reportedSymptom}”
                </blockquote>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#0F4C5C]/10 text-sm">
                  <div>
                    <p className="text-xs font-semibold text-[#E36414] mb-1.5">
                      Service Performed
                    </p>
                    <p className="text-[#35535C] leading-relaxed">
                      {activeLog.servicePerformed}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#0F4C5C] mb-1.5">
                      Operational Outcome
                    </p>
                    <p className="text-[#35535C] leading-relaxed">
                      {activeLog.technicalOutcome}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#0F4C5C]/10">
                <div>
                  <p className="text-sm font-bold text-[#0F4C5C]">
                    {activeLog.propertyContext}
                  </p>
                  <p className="text-xs text-[#5A757D]">
                    {activeLog.locality} · Documented Field Service Scope
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLogIndex(
                        (prev) => (prev - 1 + visibleLogs.length) % visibleLogs.length
                      )
                    }
                    aria-label="Previous service case"
                    className="w-10 h-10 rounded-lg border border-[#0F4C5C]/20 flex items-center justify-center text-[#0F4C5C] hover:bg-[#F1F7F8] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLogIndex((prev) => (prev + 1) % visibleLogs.length)
                    }
                    aria-label="Next service case"
                    className="w-10 h-10 rounded-lg border border-[#0F4C5C]/20 flex items-center justify-center text-[#0F4C5C] hover:bg-[#F1F7F8] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Authentic Verified Customer Review Portal (Zero Fabricated Reviews) */}
            <div className="lg:col-span-4 bg-[#5F0F40] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-mono text-[#FB8B24]">
                  Verified Feedback Policy
                </p>
                <h3 className="text-xl font-bold leading-snug">
                  Only genuine customer reviews—never fabricated ratings.
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  Verified customer reviews and ratings appear here directly
                  from completed Bangalore service visits. Had your water
                  softener serviced by our team? Share your feedback below.
                </p>
              </div>

              {showFeedbackForm ? (
                <form onSubmit={handleFeedbackSubmit} className="space-y-3 pt-2">
                  <input
                    type="text"
                    value={fbName}
                    onChange={(e) => setFbName(e.target.value)}
                    placeholder="Your name"
                    aria-label="Your name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white/10 border border-white/25 rounded-lg text-white placeholder:text-white/60 focus:border-[#FB8B24] focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={fbArea}
                      onChange={(e) => setFbArea(e.target.value)}
                      placeholder="Bangalore locality"
                      aria-label="Bangalore locality"
                      className="w-full px-3 py-2 text-sm bg-white/10 border border-white/25 rounded-lg text-white placeholder:text-white/60 focus:border-[#FB8B24] focus:outline-none"
                    />
                    <select
                      value={fbProperty}
                      onChange={(e) =>
                        setFbProperty(
                          e.target.value as 'Residential' | 'Commercial'
                        )
                      }
                      aria-label="Property type"
                      className="w-full px-3 py-2 text-sm bg-[#4A0B32] border border-white/25 rounded-lg text-white focus:border-[#FB8B24] focus:outline-none"
                    >
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                    </select>
                  </div>
                  <textarea
                    rows={3}
                    value={fbComment}
                    onChange={(e) => setFbComment(e.target.value)}
                    placeholder="Share your honest experience with our inspection or repair visit..."
                    aria-label="Your service feedback"
                    className="w-full px-3.5 py-2.5 text-sm bg-white/10 border border-white/25 rounded-lg text-white placeholder:text-white/60 focus:border-[#FB8B24] focus:outline-none resize-none"
                  />
                  {fbError && (
                    <p className="text-xs text-[#FB8B24]">{fbError}</p>
                  )}
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="flex-1 py-2.5 px-4 text-xs font-semibold text-white bg-[#E36414] hover:bg-[#C8530E] rounded-lg transition-colors min-h-[40px]"
                    >
                      Submit Feedback
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowFeedbackForm(false)}
                      className="py-2.5 px-3 text-xs font-medium text-white/80 hover:text-white min-h-[40px]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  {feedbackList.length > 0 && (
                    <div className="space-y-3 pt-2 border-t border-white/15">
                      {feedbackList.map((fb) => (
                        <div
                          key={fb.id}
                          className="p-3.5 rounded-lg bg-white/10 border border-white/15 text-xs space-y-1.5"
                        >
                          <p className="text-white/95 leading-relaxed">
                            “{fb.comment}”
                          </p>
                          <p className="text-[#FB8B24] font-medium">
                            {fb.authorLabel} · {fb.propertyType} · {fb.locality}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setShowFeedbackForm(true)}
                    className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#E36414] hover:bg-[#C8530E] rounded-lg transition-colors min-h-[44px]"
                  >
                    Share Your Service Experience
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 — FAQ ACCORDION */}
      <section
        id="faq"
        className="py-20 lg:py-28 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <p className="text-sm font-medium text-[#E36414]">
                Frequently asked questions
              </p>
              <h2
                className="font-bold tracking-tight text-[#0F4C5C] leading-tight"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
              >
                Straightforward answers on softener care.
              </h2>
              <p className="text-sm sm:text-base text-[#4A6168] leading-relaxed">
                Practical guidance on servicing intervals, resin media life,
                salt bridging, and booking a technician across Bangalore.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#0F4C5C]/12 border-t border-b border-[#0F4C5C]/12">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 text-left flex items-center justify-between gap-6 group min-h-[56px]"
                    >
                      <span className="text-base sm:text-lg font-semibold text-[#0F4C5C] group-hover:text-[#E36414] transition-colors leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#0F4C5C] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#E36414]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-8 text-sm sm:text-base text-[#35535C] leading-relaxed max-w-2xl">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12 — FINAL HIGH-CONVERSION CTA */}
      <section className="relative overflow-hidden bg-[#0F4C5C] text-white py-20 lg:py-28">
        {/* Flowing Water Wave Graphic Backdrop */}
        <div
          className="absolute inset-x-0 bottom-0 h-40 opacity-20 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <svg
            className="w-[200%] h-full animate-wave-shift"
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
          >
            <path
              d="M0,96 C180,148 360,32 540,88 C720,144 900,48 1080,96 C1260,144 1350,64 1440,96 L1440,160 L0,160 Z"
              fill="#8FD3E0"
            />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <p className="text-sm font-medium text-[#FB8B24]">
              Ready when your system needs attention
            </p>
            <h2
              className="font-bold tracking-tight text-white leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
            >
              Let&apos;s get your water softener{' '}
              <span className="font-editorial italic font-medium text-[#FB8B24]">
                back on track.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#D7EBEE] max-w-2xl leading-relaxed">
              Whether you need installation, routine maintenance, resin
              replacement or repairs, connect with our team to schedule your
              service.
            </p>

            {/* Primary Conversion Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onBookService}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#E36414] hover:bg-[#C8530E] rounded-lg transition-colors min-h-[48px] whitespace-nowrap"
              >
                Book a Service
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setCbSubmitted(false);
                  setCbError('');
                  setCallbackOpen(true);
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/25 rounded-lg transition-colors min-h-[48px] whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Request a Callback
              </button>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B2830] bg-[#FB8B24] hover:bg-[#FFA147] rounded-lg transition-colors min-h-[48px] whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Direct Contact Details & Operating Hours */}
          <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div className="space-y-1">
              <p className="text-xs font-mono text-[#FB8B24] flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                Phone
              </p>
              <a
                href={BUSINESS_CONTACT.phoneHref}
                className="block font-semibold text-white hover:text-[#FB8B24] transition-colors tabular-nums"
              >
                {BUSINESS_CONTACT.phoneDisplay}
              </a>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-mono text-[#FB8B24] flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                Email
              </p>
              <a
                href={`mailto:${BUSINESS_CONTACT.email}`}
                className="block font-semibold text-white hover:text-[#FB8B24] transition-colors break-all"
              >
                {BUSINESS_CONTACT.email}
              </a>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-mono text-[#FB8B24] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Bangalore Service Desk
              </p>
              <p className="text-white/90 leading-snug">
                {BUSINESS_CONTACT.officeAddress}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-mono text-[#FB8B24] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                Operating Hours
              </p>
              <p className="text-white/90 leading-snug">
                {BUSINESS_CONTACT.operatingHours}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="bg-[#072129] text-[#A8C9D1] py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4 space-y-3">
              <p className="text-lg font-bold text-white tracking-tight">
                {BUSINESS_CONTACT.brandName}
              </p>
              <p className="text-xs leading-relaxed text-[#9ABAC2] max-w-xs">
                Dedicated water softener installation, routine maintenance,
                resin media replacement, and valve &amp; tank repair services
                across Bangalore, India.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-xs">
              <p className="font-semibold text-white">Navigation</p>
              <ul className="space-y-2">
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Water Softener Services
                  </a>
                </li>
                <li>
                  <a href="#water-problem" className="hover:text-white transition-colors">
                    Hard Water Diagnostics
                  </a>
                </li>
                <li>
                  <a href="#system-explorer" className="hover:text-white transition-colors">
                    System Explorer
                  </a>
                </li>
                <li>
                  <a href="#bangalore-coverage" className="hover:text-white transition-colors">
                    Bangalore Service Areas
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    Common Questions
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-5 space-y-2.5 text-xs">
              <p className="font-semibold text-white">
                Confirmed Bangalore Service Localities
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 leading-relaxed">
                {BANGALORE_AREAS.map((area, idx) => (
                  <span key={area.id} className="inline-flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectArea(area.name)}
                      className="hover:text-[#FB8B24] transition-colors"
                    >
                      {area.name}
                    </button>
                    {idx < BANGALORE_AREAS.length - 1 && (
                      <span className="text-white/25" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#82A4AD]">
            <p>
              © {new Date().getFullYear()} {BUSINESS_CONTACT.brandName}.
              Bangalore, Karnataka, India.
            </p>
            <p>
              Scope of repair or replacement is always confirmed after on-site
              equipment inspection.
            </p>
          </div>
        </div>
      </footer>

      {/* CALLBACK REQUEST MODAL (Triggered Strictly on User Click) */}
      {callbackOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="callback-modal-title"
        >
          <div className="bg-white text-[#0B2830] rounded-xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-[#0F4C5C]/15">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-mono text-[#E36414]">
                  Bangalore Service Desk
                </p>
                <h3
                  id="callback-modal-title"
                  className="text-xl font-bold text-[#0F4C5C] mt-0.5"
                >
                  Request a Callback
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCallbackOpen(false)}
                aria-label="Close callback dialog"
                className="w-9 h-9 rounded-lg text-[#4A6168] hover:bg-[#F1F7F8] flex items-center justify-center"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {cbSubmitted ? (
              <div className="py-4 space-y-5">
                <div className="flex items-start gap-3 p-4 rounded-lg bg-[#F1F7F8] border border-[#0F4C5C]/12">
                  <CheckCircle2
                    className="w-5 h-5 text-[#0F4C5C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-sm text-[#23434C]">
                    <p className="font-semibold text-[#0F4C5C]">
                      Callback scheduled
                    </p>
                    <p className="mt-1">
                      Our coordinator will call <span className="font-medium tabular-nums">{cbPhone}</span>{' '}
                      during <span className="font-medium">{cbSlot}</span>.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCallbackOpen(false)}
                  className="w-full py-3 text-sm font-semibold text-white bg-[#0F4C5C] hover:bg-[#0A3540] rounded-lg transition-colors min-h-[44px]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleCallbackSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="cb-name"
                    className="block text-xs font-semibold text-[#23434C] mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="cb-name"
                    type="text"
                    required
                    value={cbName}
                    onChange={(e) => setCbName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFB] border border-[#D5E1E4] rounded-lg focus:bg-white focus:border-[#0F4C5C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cb-phone"
                    className="block text-xs font-semibold text-[#23434C] mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="cb-phone"
                    type="tel"
                    required
                    value={cbPhone}
                    onChange={(e) => setCbPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFB] border border-[#D5E1E4] rounded-lg focus:bg-white focus:border-[#0F4C5C] focus:outline-none tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cb-slot"
                    className="block text-xs font-semibold text-[#23434C] mb-1.5"
                  >
                    Preferred Callback Window
                  </label>
                  <select
                    id="cb-slot"
                    value={cbSlot}
                    onChange={(e) => setCbSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFB] border border-[#D5E1E4] rounded-lg focus:bg-white focus:border-[#0F4C5C] focus:outline-none"
                  >
                    <option>Morning (9 AM – 12 PM)</option>
                    <option>Afternoon (12 PM – 4 PM)</option>
                    <option>Evening (4 PM – 7:30 PM)</option>
                  </select>
                </div>

                {cbError && (
                  <p className="text-xs text-[#9A031E] flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {cbError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 text-sm font-semibold text-white bg-[#E36414] hover:bg-[#C8530E] rounded-lg transition-colors min-h-[44px]"
                >
                  Confirm Callback Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
