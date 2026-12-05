import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WaterProblemSection } from './components/WaterProblemSection';
import { ServicesShowcase } from './components/ServicesShowcase';
import { ServiceCoverageBreakdown } from './components/ServiceCoverageBreakdown';
import { ServiceProcessTimeline } from './components/ServiceProcessTimeline';
import { SystemExplorer } from './components/SystemExplorer';
import { SolutionsAndBangaloreMap } from './components/SolutionsAndBangaloreMap';
import { TrustReviewsFaqFooter } from './components/TrustReviewsFaqFooter';
import type {
  EnquiryPrefill,
  PropertyTypeOption,
  ServiceOption,
} from './data/siteData';

export default function App() {
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill | null>(
    null
  );

  const scrollToBookingForm = (next?: Omit<EnquiryPrefill, 'triggerId'>) => {
    if (next) {
      setEnquiryPrefill({
        ...next,
        triggerId: Date.now(),
      });
    }
    const el = document.getElementById('booking-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const nameInput = document.getElementById('hero-full-name');
      if (nameInput instanceof HTMLInputElement) {
        window.setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
      }
    }
  };

  const handleSelectService = (
    service: ServiceOption,
    requirement: string
  ) => {
    scrollToBookingForm({ service, requirement });
  };

  const handleSelectPropertySolution = (
    propertyType: PropertyTypeOption,
    requirement: string
  ) => {
    scrollToBookingForm({ propertyType, requirement });
  };

  const handleSelectBangaloreArea = (areaName: string) => {
    scrollToBookingForm({
      area: areaName,
      requirement: `Requesting water softener technician visit in ${areaName}, Bangalore.`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B2830]">
      <Navbar onBookService={() => scrollToBookingForm()} />

      <main className="flex-1">
        {/* Section 01: Cinematic Water Transformation Hero & Floating Enquiry Form */}
        <HeroSection prefill={enquiryPrefill} />

        {/* Section 02: Interactive Split-Screen Water Problem Diagnostics */}
        <WaterProblemSection onSelectService={handleSelectService} />

        {/* Section 03: Four Distinct Editorial Service Compositions */}
        <ServicesShowcase onBookServiceType={handleSelectService} />

        {/* Section 04: Interactive Equipment Maintenance Breakdown (Categories A-D) */}
        <ServiceCoverageBreakdown />

        {/* Section 05: 7-Step Horizontal-to-Vertical Service Process Journey */}
        <ServiceProcessTimeline onBookVisit={() => scrollToBookingForm()} />

        {/* Section 06: Interactive Water Softener System Explorer */}
        <SystemExplorer onEnquireComponent={handleSelectService} />

        {/* Sections 07 & 08: Residential/Commercial Editorial + Bangalore Coverage Map */}
        <SolutionsAndBangaloreMap
          onSelectPropertySolution={handleSelectPropertySolution}
          onSelectBangaloreArea={handleSelectBangaloreArea}
        />

        {/* Sections 09, 10, 11, 12 & Quiet Editorial Footer */}
        <TrustReviewsFaqFooter
          onBookService={() => scrollToBookingForm()}
          onSelectArea={handleSelectBangaloreArea}
        />
      </main>
    </div>
  );
}
