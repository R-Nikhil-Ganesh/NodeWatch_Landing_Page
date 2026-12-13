import { LogoMark } from './Logo';

export function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-200 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid md:grid-cols-[1.4fr_1fr_1fr] gap-10">
        <div>
          <a href="#top" className="inline-flex items-center gap-2.5">
            <LogoMark className="w-8 h-8" />
            <span className="font-serif font-semibold text-xl text-white">NodeWatch</span>
          </a>
          <p className="mt-4 text-sm leading-relaxed max-w-sm">
            Tamper-evident digital evidence and chain of custody for Police, Forensic Labs and Courts,
            built around Section 63 of the Bharatiya Sakshya Adhiniyam, 2023.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-white mb-3">Explore</h2>
          <ul className="space-y-2 text-sm">
            {[
              ['Why it matters', '#problem'],
              ['How it works', '#how'],
              ['Product', '#product'],
              ['Trust model', '#trust'],
              ['Roadmap', '#roadmap'],
            ].map(([l, h]) => (
              <li key={h}>
                <a href={h} className="hover:text-white transition-colors">{l}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-semibold text-white mb-3">Work with us</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#contact" className="hover:text-white transition-colors">Invest</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Sponsor or fund a grant</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Run a pilot</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-xs text-navy-300">
          © {new Date().getFullYear()} NodeWatch. Screens and records on this page are illustrative.
        </div>
      </div>
    </footer>
  );
}
