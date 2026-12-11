import { ShieldCheck, ArrowRight } from 'lucide-react';

interface FooterProps {
  onOpenBriefing: () => void;
}

export function Footer({ onOpenBriefing }: FooterProps) {
  return (
    <footer className="bg-navy-950 text-white">
      {/* Final High-Conversion CTA Banner */}
      <div className="border-b border-navy-800 bg-gradient-to-r from-navy-900 via-navy-950 to-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-saffron-400 font-semibold">
              Deploy Sovereign Evidence Integrity
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Ready to Modernize Digital Chain of Custody Across Your Jurisdiction?
            </h2>
            <p className="text-navy-200 text-sm sm:text-base">
              Launch a 3-organization pilot connecting your Police Units, Forensic Labs, and
              District Courts on your own infrastructure.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={onOpenBriefing}
              className="inline-flex items-center gap-2 bg-saffron-500 hover:bg-saffron-600 text-white font-semibold px-6 py-3.5 rounded-lg shadow-lg shadow-saffron-500/20 transition-all cursor-pointer"
            >
              Schedule Agency Briefing
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Links & Metadata */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-navy-800/80">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-saffron-500 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-white" />
              </div>
              <span className="font-serif font-bold text-lg text-white">NodeWatch</span>
            </div>
            <p className="text-xs text-navy-300 leading-relaxed">
              Integrated Digital Evidence &amp; Chain-of-Custody Platform engineered for Law
              Enforcement, Forensic Science Laboratories, and the Judiciary.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-navy-300 mb-3">
              Consortium
            </h4>
            <ul className="space-y-2 text-sm text-navy-200">
              <li>
                <a href="#consortium" className="hover:text-white transition-colors">
                  PoliceMSP (Field Seizure)
                </a>
              </li>
              <li>
                <a href="#consortium" className="hover:text-white transition-colors">
                  FSLMSP (Forensic Labs)
                </a>
              </li>
              <li>
                <a href="#consortium" className="hover:text-white transition-colors">
                  CourtMSP (Judiciary)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-navy-300 mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-sm text-navy-200">
              <li>
                <a href="#simulator" className="hover:text-white transition-colors">
                  Live Custody Console
                </a>
              </li>
              <li>
                <a href="#architecture" className="hover:text-white transition-colors">
                  Transactional Outbox
                </a>
              </li>
              <li>
                <a href="#compliance" className="hover:text-white transition-colors">
                  BSA Section 63 Certificates
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-navy-300 mb-3">
              Deployment
            </h4>
            <ul className="space-y-2 text-sm text-navy-200 font-mono text-xs">
              <li className="text-navy-300">Hyperledger Fabric 2.5</li>
              <li className="text-navy-300">PostgreSQL 16 + MinIO S3</li>
              <li className="text-navy-300">On-Prem / Air-Gapped Docker</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-navy-400">
          <div>
            &copy; {new Date().getFullYear()} NodeWatch Sovereign Systems. Built for Public Safety &amp;
            Judicial Integrity.
          </div>
          <div className="flex items-center gap-2 font-mono">
            <span className="w-2 h-2 rounded-full bg-ashoka-400" />
            <span>ALL CONSORTIUM NODES OPERATIONAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
