import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { LogoMark } from './Logo';
import { usePageScroll } from '../lib/hooks';

const LINKS = [
  { label: 'Why it matters', href: '#problem' },
  { label: 'How it works', href: '#how' },
  { label: 'Product', href: '#product' },
  { label: 'Trust model', href: '#trust' },
  { label: 'Roadmap', href: '#roadmap' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { progress, scrolled } = usePageScroll();

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 border-b ${
        scrolled || open
          ? 'bg-navy-950/90 backdrop-blur-md border-navy-800'
          : 'bg-transparent border-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between" aria-label="Primary">
        <a href="#top" className="flex items-center gap-2.5 group" aria-label="NodeWatch home">
          <LogoMark className="w-8 h-8 transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105" />
          <span className="font-serif font-semibold text-xl tracking-tight text-white">NodeWatch</span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-sm font-medium text-navy-200 hover:text-white transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-saffron-400 after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="group hidden sm:inline-flex items-center gap-2 rounded-lg bg-saffron-500 hover:bg-saffron-400 text-navy-950 text-sm font-semibold px-4 py-2.5 transition-colors"
          >
            Partner with us
            <ArrowRight className="w-4 h-4 arrow-nudge" />
          </a>
          <button
            className="lg:hidden p-2 text-white rounded-md"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`lg:hidden grid transition-[grid-template-rows] duration-500 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-5 pt-1 flex flex-col">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-navy-100 border-b border-navy-800"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex justify-center items-center gap-2 rounded-lg bg-saffron-500 text-navy-950 font-semibold px-4 py-3"
            >
              Partner with us <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-[-1px] left-0 h-[2px] w-full origin-left bg-saffron-500"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
    </header>
  );
}
