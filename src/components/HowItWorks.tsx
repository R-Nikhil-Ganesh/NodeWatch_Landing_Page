import { Camera, Vault, ArrowLeftRight, Microscope, FileCheck2, type LucideIcon } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';
import { useInViewOnce, useScrollProgress } from '../lib/hooks';

interface Stage {
  icon: LucideIcon;
  title: string;
  actor: string;
  body: string;
  entry: { fn: string; org: string; line: string };
}

const STAGES: Stage[] = [
  {
    icon: Camera,
    title: 'Capture',
    actor: 'Field officer · mobile app',
    body: 'The phone computes SHA-256 the instant a photo, video or document is captured, even with no signal. Records queue in encrypted local storage and sync when the network returns.',
    entry: { fn: 'CreateEvidence', org: 'PoliceMSP', line: 'sourceHash = 3f9a…c21e' },
  },
  {
    icon: Vault,
    title: 'Vault',
    actor: 'Backend · private evidence vault',
    body: 'Files stream into a private vault and the server re-hashes what arrived. Any difference from the on-device hash is flagged at once. Previews use 15-minute pre-signed links, so raw storage is never exposed.',
    entry: { fn: 'ServerRehash', org: 'Backend', line: 'serverHash == sourceHash' },
  },
  {
    icon: ArrowLeftRight,
    title: 'Handoff',
    actor: 'Police → Forensic Lab',
    body: 'Custody moves only by handshake. Police initiate the transfer, the lab accepts it, and both steps are written to the ledger. Nothing changes hands silently.',
    entry: { fn: 'InitiateTransfer → AcceptTransfer', org: 'PoliceMSP → FSLMSP', line: 'status = IN_FORENSICS' },
  },
  {
    icon: Microscope,
    title: 'Verify',
    actor: 'Forensic analyst',
    body: 'The analyst recomputes the fingerprint independently. A match marks the evidence verified. A mismatch marks it compromised and raises an integrity alert on every dashboard.',
    entry: { fn: 'RecordForensicVerification', org: 'FSLMSP', line: 'match → FORENSICALLY_VERIFIED' },
  },
  {
    icon: FileCheck2,
    title: 'Certify',
    actor: 'Court · legal registrar',
    body: 'A Section 63 certificate is generated from the verified record and anchored to the court’s ledger, with the full custody timeline attached for the judge to inspect.',
    entry: { fn: 'SubmitToCourt', org: 'CourtMSP', line: 'section63Ref anchored' },
  },
];

function StageRow({ stage, index }: { stage: Stage; index: number }) {
  const [ref, lit] = useInViewOnce<HTMLDivElement>('0px 0px -40% 0px');
  const Icon = stage.icon;
  return (
    <div ref={ref} className="relative grid grid-cols-[2.75rem_1fr] md:grid-cols-[3.5rem_1fr_1fr] gap-x-5 md:gap-x-10 pb-16 last:pb-0">
      <div className="relative z-10">
        <div
          className={`w-11 h-11 md:w-14 md:h-14 rounded-full flex items-center justify-center border-2 transition-all duration-700 ${
            lit ? 'bg-saffron-500 border-saffron-400 text-navy-950 scale-100' : 'bg-navy-900 border-navy-600 text-navy-300 scale-90'
          }`}
        >
          <Icon className="w-5 h-5 md:w-6 md:h-6" />
        </div>
      </div>

      <div className={`transition-all duration-700 ${lit ? 'opacity-100 translate-y-0' : 'opacity-30 translate-y-4'}`}>
        <h3 className="font-serif font-semibold text-3xl text-white">
          <span className="text-saffron-400 tnum mr-3">{index + 1}</span>
          {stage.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-saffron-300">{stage.actor}</p>
        <p className="mt-3 text-navy-100 leading-relaxed max-w-md">{stage.body}</p>
      </div>

      <div
        className={`col-start-2 md:col-start-3 mt-5 md:mt-1 transition-all duration-1000 delay-150 ${
          lit ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
        }`}
      >
        <div className="rounded-xl border border-navy-600 bg-navy-950/70 p-4 font-mono text-[12.5px] leading-6 max-w-md">
          <div className="text-navy-300">record</div>
          <div className="text-white">
            <span className="text-saffron-300">fn</span> {stage.entry.fn}
          </div>
          <div className="text-white">
            <span className="text-saffron-300">org</span> {stage.entry.org}
          </div>
          <div className="text-navy-100">{stage.entry.line}</div>
        </div>
      </div>
    </div>
  );
}

export function HowItWorks() {
  const [trackRef, progress] = useScrollProgress<HTMLDivElement>();

  return (
    <section id="how" className="bg-navy-900 py-24 lg:py-32 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="blur">
          <SectionHeading tone="light" className="max-w-3xl">
            From crime scene to courtroom, one unbroken chain.
          </SectionHeading>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-5 text-lg text-navy-100 max-w-2xl leading-relaxed">
            Five steps, each one sealed before the next begins. Every step below is implemented in the
            product today. Entries are shown in simplified form.
          </p>
        </Reveal>

        <div ref={trackRef} className="relative mt-16">
          <div className="absolute left-[1.35rem] md:left-[1.7rem] top-6 bottom-6 w-[3px] bg-navy-700 rounded-full" aria-hidden="true" />
          <div
            className="absolute left-[1.35rem] md:left-[1.7rem] top-6 bottom-6 w-[3px] bg-saffron-500 rounded-full origin-top"
            style={{ transform: `scaleY(${progress})` }}
            aria-hidden="true"
          />
          {STAGES.map((s, i) => (
            <StageRow key={s.title} stage={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
