import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONTACT } from '../data/siteData';

interface NavbarProps {
  onBookService: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Diagnostics', href: '#water-problem' },
  { label: 'System Guide', href: '#system-explorer' },
  { label: 'Coverage', href: '#bangalore-coverage' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onBookService }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/96 backdrop-blur-md border-b border-[#0F4C5C]/12'
          : 'bg-white border-b border-[#0F4C5C]/8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#top"
          className="text-lg sm:text-xl font-bold tracking-tight text-[#0F4C5C] whitespace-nowrap shrink-0"
        >
          {BUSINESS_CONTACT.brandName}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#2A4952]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#0F4C5C] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#E36414] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookService}
            className="px-4 py-2.5 text-sm font-semibold text-white bg-[#E36414] hover:bg-[#C8530E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Book a Service
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0F4C5C] hover:bg-[#F1F7F8] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Clean mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-white border-t border-[#0F4C5C]/10 px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleMobileLinkClick}
              className="block px-3 py-3 text-base font-medium text-[#0B2830] hover:bg-[#F1F7F8] hover:text-[#0F4C5C] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-[#0F4C5C]/10 flex flex-col gap-2">
            <a
              href={BUSINESS_CONTACT.phoneHref}
              className="px-3 py-2.5 text-sm font-medium text-[#0F4C5C]"
            >
              Service Desk: {BUSINESS_CONTACT.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
