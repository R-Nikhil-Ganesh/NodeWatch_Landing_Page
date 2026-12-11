import { ShieldCheck, ArrowRight, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onOpenBriefing: () => void;
}

export function Navbar({ onOpenBriefing }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Consortium', href: '#consortium' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'BSA Section 63', href: '#compliance' },
    { label: 'Security', href: '#security' },
  ];

  return (
    <header className="sticky top-0 z-40">
      {/* Main Navigation */}
      <nav className="bg-navy-900/95 backdrop-blur-md border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-saffron-500 to-saffron-600 flex items-center justify-center shadow-md shadow-saffron-500/20 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-xl tracking-tight text-white">
                  NodeWatch
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-navy-800 text-saffron-300 border border-navy-700">
                  GovTech
                </span>
              </div>
              <p className="text-[10px] text-navy-300 tracking-wider uppercase -mt-0.5">
                Digital Evidence Chain of Custody
              </p>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-navy-200 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#simulator"
              className="text-sm font-medium text-navy-200 hover:text-white px-3 py-2 rounded-md transition-colors"
            >
              Live Ledger
            </a>
            <button
              onClick={onOpenBriefing}
              className="inline-flex items-center gap-2 bg-saffron-500 hover:bg-saffron-600 text-white text-sm font-semibold px-4 py-2 rounded-md shadow-sm transition-all cursor-pointer"
            >
              Request Briefing
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-navy-200 hover:text-white p-2 cursor-pointer"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="md:hidden bg-navy-900 border-t border-navy-800 px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-medium text-navy-100 hover:text-white py-1.5"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenBriefing();
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-saffron-500 hover:bg-saffron-600 text-white text-sm font-semibold px-4 py-2.5 rounded-md cursor-pointer"
            >
              Request Official Briefing
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
