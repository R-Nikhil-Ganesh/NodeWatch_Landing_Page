import type { CSSProperties } from 'react';
import { ArrowRight, Scale, Network, WifiOff, Server } from 'lucide-react';
import { Words } from './Reveal';
import { TamperDemo } from './TamperDemo';

const PROOF = [
  { icon: Scale, text: 'Built for BSA 2023, Section 63' },
  { icon: Network, text: 'Hyperledger Fabric ledger' },
  { icon: WifiOff, text: 'Works offline in the field' },
  { icon: Server, text: 'Runs in your own data centre' },
];

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy-950 text-white pt-28 pb-16 lg:pt-36 lg:pb-24">
      <div
        className="absolute inset-x-0 top-0 h-[70%] pointer-events-none"
        style={{ background: 'linear-gradient(180deg, #0B2545 0%, rgba(7,26,50,0) 100%)' }}
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-14 items-center">
        <div>
          <h1 className="font-serif font-semibold text-[clamp(2.6rem,6.2vw,5rem)] leading-[1.02] tracking-[-0.025em]">
            <Words text="Evidence that cannot be" start={150} />
            <br />
            <Words text="quietly rewritten." start={500} className="text-saffron-400" />
          </h1>

          <p className="hero-in mt-6 text-lg sm:text-xl text-navy-100 leading-relaxed max-w-[34rem]" style={d(900)}>
            NodeWatch fingerprints every photo, video and document the moment it is collected, then
            records each handoff, from crime scene to forensic lab to courtroom, on a ledger all three
            institutions hold. Change one character and everyone knows.
          </p>

          <div className="hero-in mt-8 flex flex-wrap gap-3" style={d(1050)}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-lg bg-saffron-500 hover:bg-saffron-400 text-navy-950 font-semibold px-6 py-3.5 transition-colors"
            >
              Partner with us
              <ArrowRight className="w-4 h-4 arrow-nudge" />
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-lg border border-navy-500 hover:border-navy-200 hover:bg-navy-800/60 text-white font-medium px-6 py-3.5 transition-colors"
            >
              See how it works
            </a>
          </div>

          <ul className="hero-in mt-10 grid grid-cols-2 gap-x-6 gap-y-3 max-w-[34rem]" style={d(1200)}>
            {PROOF.map((p) => {
              const Icon = p.icon;
              return (
                <li key={p.text} className="flex items-center gap-2.5 text-sm text-navy-200">
                  <Icon className="w-4 h-4 text-saffron-400 shrink-0" />
                  {p.text}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="hero-in" style={d(700)}>
          <TamperDemo />
        </div>
      </div>
    </section>
  );
}
