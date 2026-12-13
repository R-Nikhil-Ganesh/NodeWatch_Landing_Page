import { CheckCircle2, CircleDashed, ArrowUpRight } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';

const BUILT = [
  'Offline-first mobile field app with on-device hashing',
  'Evidence backend: streaming ingest, re-hash, private vault',
  'Web portal for Admin, Police, Forensics and Legal roles',
  'Hyperledger Fabric chaincode for the 3-organisation ledger',
  'Section 63 certificate generation and custody timeline',
  'Court portal with local-model document intelligence',
  'Automated end-to-end test suite for the core flow',
];

const NEXT = [
  'Stand up the live multi-organisation ledger network for a pilot',
  'Pilot with one police unit, one forensic lab and one court',
  'Independent security and penetration audit',
];

const THEN = [
  'Production packaging for state data centres',
  'Training and onboarding material for agencies',
  'Roll-out to further districts and states',
];

export function Roadmap() {
  return (
    <section id="roadmap" className="bg-paper-100 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="blur">
          <SectionHeading className="max-w-3xl">The product exists. What we need now is the first real case.</SectionHeading>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-5 text-lg text-ink-700 max-w-2xl leading-relaxed">
            We would rather show you exactly where we are. The platform is built and tested end to end in a
            development environment. Funding and partners take it from working software to the first live
            deployment.
          </p>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-[1.25fr_1fr_1fr] gap-x-12 gap-y-14 relative">
          <div className="hidden lg:block absolute left-0 right-0 top-[0.7rem] h-px bg-line-300" aria-hidden="true" />

          <Reveal variant="up">
            <div className="relative pt-8">
              <span className="absolute top-0 left-0 w-3.5 h-3.5 rounded-full bg-ashoka-500 ring-4 ring-paper-100" />
              <h3 className="font-serif font-semibold text-2xl text-navy-900">Built</h3>
              <p className="text-sm text-ashoka-600 font-semibold mt-0.5">Working today</p>
              <ul className="mt-5 space-y-3">
                {BUILT.map((b) => (
                  <li key={b} className="flex gap-3 text-ink-900 leading-snug">
                    <CheckCircle2 className="w-5 h-5 text-ashoka-500 shrink-0 mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal variant="up" delay={120}>
            <div className="relative pt-8">
              <span className="absolute top-0 left-0 w-3.5 h-3.5 rounded-full bg-saffron-500 ring-4 ring-paper-100" />
              <h3 className="font-serif font-semibold text-2xl text-navy-900">Next</h3>
              <p className="text-sm text-saffron-700 font-semibold mt-0.5">What funding unlocks first</p>
              <ul className="mt-5 space-y-3">
                {NEXT.map((b) => (
                  <li key={b} className="flex gap-3 text-ink-900 leading-snug">
                    <ArrowUpRight className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal variant="up" delay={240}>
            <div className="relative pt-8">
              <span className="absolute top-0 left-0 w-3.5 h-3.5 rounded-full bg-paper-100 border-2 border-navy-300 ring-4 ring-paper-100" />
              <h3 className="font-serif font-semibold text-2xl text-navy-900">Then</h3>
              <p className="text-sm text-ink-500 font-semibold mt-0.5">Scale</p>
              <ul className="mt-5 space-y-3">
                {THEN.map((b) => (
                  <li key={b} className="flex gap-3 text-ink-700 leading-snug">
                    <CircleDashed className="w-5 h-5 text-navy-300 shrink-0 mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
