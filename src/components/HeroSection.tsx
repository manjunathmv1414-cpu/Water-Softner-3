import { useState, useEffect, type FormEvent } from 'react';
import {
  CheckCircle2,
  Pause,
  Play,
  ArrowRight,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import {
  BANGALORE_AREAS,
  BUSINESS_CONTACT,
  SITE_IMAGES,
  type EnquiryPrefill,
  type PropertyTypeOption,
  type ServiceOption,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  prefill: EnquiryPrefill | null;
}

interface HeroReelScene {
  id: string;
  image: string;
  stageLabel: string;
  caption: string;
}

const HERO_REEL_SCENES: HeroReelScene[] = [
  {
    id: 'hard-water',
    image: SITE_IMAGES.hardWaterScale,
    stageLabel: '01 / Hard Water Challenge',
    caption: 'Calcium & magnesium scale build-up on residential fittings',
  },
  {
    id: 'resin-exchange',
    image: SITE_IMAGES.resinMedia,
    stageLabel: '02 / Ion-Exchange Filtration',
    caption: 'Precision cation resin media separating hardness minerals',
  },
  {
    id: 'installed-system',
    image: SITE_IMAGES.heroSoftener,
    stageLabel: '03 / Calibrated Softener Care',
    caption: 'Professionally installed & calibrated residential water softener',
  },
  {
    id: 'softened-water',
    image: SITE_IMAGES.residentialBath,
    stageLabel: '04 / Softened Home Output',
    caption: 'Consistent, low-hardness water across kitchens & bathrooms',
  },
];

const SERVICE_OPTIONS: ServiceOption[] = [
  'Installation',
  'Routine Maintenance',
  'Resin Media Replacement',
  'Valve or Tank Repairs',
];

const PROPERTY_OPTIONS: PropertyTypeOption[] = [
  'Residential',
  'Commercial',
  'Industrial',
];

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  service: ServiceOption;
  propertyType: PropertyTypeOption;
  area: string;
  requirement: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  area?: string;
}

export function HeroSection({ prefill }: HeroSectionProps) {
  const [sceneIndex, setSceneIndex] = useState(2);
  const [isPlaying, setIsPlaying] = useState(true);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    service: 'Routine Maintenance',
    propertyType: 'Residential',
    area: '',
    requirement: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [highlightPulse, setHighlightPulse] = useState(false);

  // Auto-advance cinematic transformation sequence
  useEffect(() => {
    if (!isPlaying) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % HERO_REEL_SCENES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  // Apply external prefill from CTAs across the page
  useEffect(() => {
    if (!prefill) return;
    setSubmittedRef(null);
    setForm((prev) => ({
      ...prev,
      service: prefill.service ?? prev.service,
      propertyType: prefill.propertyType ?? prev.propertyType,
      area: prefill.area ?? prev.area,
      requirement: prefill.requirement ?? prev.requirement,
    }));
    setHighlightPulse(true);
    const t = window.setTimeout(() => setHighlightPulse(false), 1200);
    return () => window.clearTimeout(t);
  }, [prefill]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanDigits = form.phone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.area.trim()) {
      nextErrors.area = 'Please enter your Bangalore area or locality.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refId = `DHT-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  const buildWhatsappHref = () => {
    const text = `Hello Deccan HydroTech, I submitted enquiry ${submittedRef ?? ''} for ${form.service} (${form.propertyType}) in ${form.area || 'Bangalore'}. ${form.requirement}`.trim();
    return `https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const currentScene = HERO_REEL_SCENES[sceneIndex];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#07262E] text-white"
    >
      {/* Cinematic Multi-Scene Transformation Backdrop */}
      <div className="absolute inset-0" aria-hidden="true">
        {HERO_REEL_SCENES.map((scene, idx) => (
          <div
            key={scene.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              idx === sceneIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <SafeImage
              src={scene.image}
              alt={scene.caption}
              loading={idx === 2 ? 'eager' : 'lazy'}
              className={`w-full h-full object-cover ${
                isPlaying && idx === sceneIndex ? 'animate-ken-burns' : ''
              }`}
            />
          </div>
        ))}

        {/* Measured Contrast Scrim for WCAG AA Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#06222A]/95 via-[#0F4C5C]/84 to-[#08242C]/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06222A]/90 via-transparent to-[#06222A]/50" />

        {/* Subtle Animated Water-Flow & Mineral Separation Motion Graphic Overlay */}
        <svg
          className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
          viewBox="0 0 1440 820"
          preserveAspectRatio="none"
        >
          {/* Hard-to-soft water flow conduits */}
          <path
            d="M -40 210 C 240 210, 320 120, 560 155 C 760 185, 840 310, 1480 260"
            fill="none"
            stroke="#8FD3E0"
            strokeWidth="1.5"
            className="animate-water-dash-slow"
          />
          <path
            d="M -40 590 C 280 560, 420 460, 680 490 C 920 520, 1080 620, 1480 560"
            fill="none"
            stroke="#FB8B24"
            strokeOpacity="0.65"
            strokeWidth="1.25"
            className="animate-water-dash"
          />
          <path
            d="M 120 790 C 310 680, 480 680, 680 730 C 890 780, 1140 710, 1440 740"
            fill="none"
            stroke="#BEE9F0"
            strokeOpacity="0.45"
            strokeWidth="1"
          />

          {/* Floating mineral separation micro-particles */}
          <circle cx="190" cy="480" r="3" fill="#FB8B24" className="animate-particle" />
          <circle
            cx="320"
            cy="310"
            r="2.5"
            fill="#A6E1EC"
            className="animate-particle"
            style={{ animationDelay: '1.4s' }}
          />
          <circle
            cx="510"
            cy="560"
            r="3.5"
            fill="#A6E1EC"
            className="animate-particle"
            style={{ animationDelay: '2.6s' }}
          />
          <circle
            cx="640"
            cy="240"
            r="2.5"
            fill="#FB8B24"
            className="animate-particle"
            style={{ animationDelay: '3.8s' }}
          />
          <circle
            cx="410"
            cy="650"
            r="2"
            fill="#FFFFFF"
            className="animate-particle"
            style={{ animationDelay: '4.5s' }}
          />
        </svg>
      </div>

      {/* Hero Foreground Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editorial Headline, Value Prop & Transformation Reel Controls */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8 lg:pt-4">
            <div className="space-y-6">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#BEE9F0]">
                Bangalore Water Softener Specialists · Residential &amp; Commercial Care
              </p>

              <h1
                className="font-bold tracking-tight text-white leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)' }}
              >
                Better water starts with a{' '}
                <span className="font-editorial italic font-medium text-[#FB8B24]">
                  better softener.
                </span>
              </h1>

              <p className="text-lg sm:text-xl font-medium text-white/95 max-w-2xl leading-snug">
                Professional Water Softener Installation, Repair &amp; Maintenance
                Services in Bangalore.
              </p>

              <p className="text-base text-[#D7EBEE] max-w-xl leading-relaxed">
                Keep your water softener performing efficiently with professional
                inspections, routine maintenance, resin replacement and expert
                repair services.
              </p>

              {/* Mobile Quick Jump CTA so booking is immediately accessible */}
              <div className="flex flex-wrap items-center gap-4 pt-1 lg:hidden">
                <a
                  href="#booking-form"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E36414] hover:bg-[#C8530E] rounded-lg transition-colors min-h-[44px]"
                >
                  Book a Service
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  className="inline-flex items-center px-4 py-3 text-sm font-medium text-white border border-white/25 hover:bg-white/10 rounded-lg transition-colors min-h-[44px]"
                >
                  Call {BUSINESS_CONTACT.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Unboxed Hero Trust Highlights */}
            <div className="pt-6 border-t border-white/15">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-[#E4F2F4]">
                <div className="flex items-center gap-2.5">
                  <span className="text-[#FB8B24] font-mono text-xs tabular-nums">01</span>
                  <span>Residential &amp; Commercial Services</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[#FB8B24] font-mono text-xs tabular-nums">02</span>
                  <span>Installation &amp; Repairs</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[#FB8B24] font-mono text-xs tabular-nums">03</span>
                  <span>Routine Maintenance</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[#FB8B24] font-mono text-xs tabular-nums">04</span>
                  <span>Experienced Service Technicians</span>
                </div>
              </div>
            </div>

            {/* Transformation Reel Stage Bar (Interactive Video Sequence Control) */}
            <div className="pt-4">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-white/15">
                <div className="min-w-0">
                  <p className="text-xs font-mono text-[#FB8B24] tabular-nums">
                    {currentScene.stageLabel}
                  </p>
                  <p className="text-sm text-white/90 mt-0.5">
                    {currentScene.caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Pause background reel' : 'Play background reel'}
                  className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-white/90 border border-white/25 hover:bg-white/10 rounded-md transition-colors shrink-0 min-h-[40px]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      Pause Reel
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      Play Reel
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-3" role="tablist" aria-label="Water transformation stages">
                {HERO_REEL_SCENES.map((scene, idx) => (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === sceneIndex}
                    onClick={() => {
                      setSceneIndex(idx);
                      setIsPlaying(false);
                    }}
                    className="group text-left py-1.5 focus-visible:outline-[#FB8B24]"
                  >
                    <span
                      className={`block h-1 rounded-full transition-colors duration-200 ${
                        idx === sceneIndex
                          ? 'bg-[#FB8B24]'
                          : 'bg-white/25 group-hover:bg-white/45'
                      }`}
                    />
                    <span
                      className={`block mt-1.5 text-xs truncate transition-colors ${
                        idx === sceneIndex ? 'text-white font-medium' : 'text-white/60'
                      }`}
                    >
                      {scene.stageLabel.split(' / ')[1]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Integrated Floating Booking Enquiry Form */}
          <div className="lg:col-span-5" id="booking-form">
            <div
              className={`bg-white text-[#0B2830] rounded-xl p-6 sm:p-8 shadow-2xl shadow-black/30 border transition-all duration-300 ${
                highlightPulse
                  ? 'border-[#FB8B24] ring-4 ring-[#FB8B24]/30'
                  : 'border-[#0F4C5C]/15'
              }`}
            >
              <div className="mb-6">
                <p className="text-xs font-medium text-[#0F4C5C] tracking-wide">
                  Bangalore Technician Dispatch
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-[#0F4C5C] mt-1 tracking-tight">
                  Book your water softener service
                </h2>
                <p className="text-sm text-[#4A6168] mt-1.5">
                  Share your requirements and our service team will contact you.
                </p>
              </div>

              {submittedRef ? (
                <div className="py-6 space-y-5" role="status" aria-live="polite">
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-[#F1F7F8] border border-[#0F4C5C]/15">
                    <CheckCircle2
                      className="w-6 h-6 text-[#0F4C5C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#0F4C5C]">
                        Service enquiry received · Ref {submittedRef}
                      </p>
                      <p className="text-sm text-[#35535C] mt-1">
                        Thank you, {form.fullName}. Our Bangalore service coordinator will
                        reach out on <span className="font-medium tabular-nums">{form.phone}</span>{' '}
                        regarding <span className="font-medium">{form.service}</span> in{' '}
                        <span className="font-medium">{form.area}</span>.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsappHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#0F4C5C] hover:bg-[#0A3540] rounded-lg transition-colors min-h-[44px]"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Send Details on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setForm((prev) => ({
                          ...prev,
                          requirement: '',
                        }));
                      }}
                      className="px-4 py-3 text-sm font-medium text-[#0F4C5C] border border-[#0F4C5C]/25 hover:bg-[#F1F7F8] rounded-lg transition-colors min-h-[44px]"
                    >
                      New Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="hero-full-name"
                        className="block text-xs font-semibold text-[#23434C] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="hero-full-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="Your name"
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FAFB] border rounded-lg text-[#0B2830] placeholder:text-[#7E959C] focus:bg-white focus:border-[#0F4C5C] focus:outline-none transition-colors ${
                          errors.fullName ? 'border-[#9A031E]' : 'border-[#D5E1E4]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-[#9A031E] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="hero-phone"
                        className="block text-xs font-semibold text-[#23434C] mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="hero-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="+91 98XXX XXXXX"
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FAFB] border rounded-lg text-[#0B2830] placeholder:text-[#7E959C] focus:bg-white focus:border-[#0F4C5C] focus:outline-none transition-colors tabular-nums ${
                          errors.phone ? 'border-[#9A031E]' : 'border-[#D5E1E4]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#9A031E] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="hero-email"
                        className="block text-xs font-semibold text-[#23434C] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="hero-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@example.com"
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FAFB] border rounded-lg text-[#0B2830] placeholder:text-[#7E959C] focus:bg-white focus:border-[#0F4C5C] focus:outline-none transition-colors ${
                          errors.email ? 'border-[#9A031E]' : 'border-[#D5E1E4]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#9A031E] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="hero-area"
                        className="block text-xs font-semibold text-[#23434C] mb-1.5"
                      >
                        Area / Location in Bangalore *
                      </label>
                      <input
                        id="hero-area"
                        type="text"
                        list="bangalore-areas-list"
                        required
                        value={form.area}
                        onChange={(e) => {
                          setForm({ ...form, area: e.target.value });
                          if (errors.area) setErrors({ ...errors, area: undefined });
                        }}
                        placeholder="e.g. Whitefield, HSR Layout"
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FAFB] border rounded-lg text-[#0B2830] placeholder:text-[#7E959C] focus:bg-white focus:border-[#0F4C5C] focus:outline-none transition-colors ${
                          errors.area ? 'border-[#9A031E]' : 'border-[#D5E1E4]'
                        }`}
                      />
                      <datalist id="bangalore-areas-list">
                        {BANGALORE_AREAS.map((area) => (
                          <option key={area.id} value={area.name} />
                        ))}
                      </datalist>
                      {errors.area && (
                        <p className="mt-1 text-xs text-[#9A031E] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.area}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="hero-service"
                        className="block text-xs font-semibold text-[#23434C] mb-1.5"
                      >
                        Service Required
                      </label>
                      <select
                        id="hero-service"
                        value={form.service}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            service: e.target.value as ServiceOption,
                          })
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFB] border border-[#D5E1E4] rounded-lg text-[#0B2830] focus:bg-white focus:border-[#0F4C5C] focus:outline-none transition-colors"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="hero-property"
                        className="block text-xs font-semibold text-[#23434C] mb-1.5"
                      >
                        Property Type
                      </label>
                      <select
                        id="hero-property"
                        value={form.propertyType}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            propertyType: e.target.value as PropertyTypeOption,
                          })
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFB] border border-[#D5E1E4] rounded-lg text-[#0B2830] focus:bg-white focus:border-[#0F4C5C] focus:outline-none transition-colors"
                      >
                        {PROPERTY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hero-requirement"
                      className="block text-xs font-semibold text-[#23434C] mb-1.5"
                    >
                      Describe Your Requirement
                    </label>
                    <textarea
                      id="hero-requirement"
                      rows={2}
                      value={form.requirement}
                      onChange={(e) =>
                        setForm({ ...form, requirement: e.target.value })
                      }
                      placeholder="System brand/capacity if known, scaling symptoms, or preferred visit time..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFB] border border-[#D5E1E4] rounded-lg text-[#0B2830] placeholder:text-[#7E959C] focus:bg-white focus:border-[#0F4C5C] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#E36414] hover:bg-[#C8530E] rounded-lg transition-colors duration-150 flex items-center justify-center gap-2 min-h-[46px]"
                  >
                    Request a Service
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <p className="text-xs text-[#546F77] text-center">
                    No obligation · Inspection scope confirmed before any repair work begins.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
