import { Reveal, SectionHeading } from './Reveal';

const ROWS = [
  {
    stage: 'Capture',
    today: 'Copied to a pen drive. The hash is computed later, if at all.',
    now: 'SHA-256 is computed on the officer’s phone at the instant of capture.',
  },
  {
    stage: 'Handoff',
    today: 'A signature in a paper register that anyone can backdate.',
    now: 'A two-step handshake. Sender and receiver both sign, on the ledger.',
  },
  {
    stage: 'Verification',
    today: 'The court takes the lab’s word that the file is unchanged.',
    now: 'The lab recomputes the hash. A mismatch flags the evidence automatically.',
  },
  {
    stage: 'The record',
    today: 'One database. One administrator who can edit a row.',
    now: 'An append-only ledger copied across Police, Forensic Lab and Court.',
  },
  {
    stage: 'In court',
    today: 'A Section 63 certificate typed up after the fact.',
    now: 'Generated from the verified record and anchored with its full custody timeline.',
  },
];

export function Problem() {
  return (
    <section id="problem" className="bg-paper-50 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20">
          <div className="lg:sticky lg:top-28 self-start">
            <Reveal variant="blur">
              <SectionHeading>
                In court, evidence isn’t what you collected. It’s what you can prove stayed untouched.
              </SectionHeading>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-6 text-lg text-ink-700 leading-relaxed max-w-xl">
                India’s new criminal codes took effect on 1 July 2024. They put electronic records and
                forensic evidence at the centre of prosecution, and Section 63 of the Bharatiya Sakshya
                Adhiniyam makes a hash-backed certificate the gateway for admitting them.
              </p>
              <p className="mt-4 text-lg text-ink-700 leading-relaxed max-w-xl">
                Most custody trails still run on registers, pen drives and trust. One doubt about a single
                handoff can put an otherwise solid case at risk.
              </p>
            </Reveal>
          </div>

          <div>
            <div className="hidden sm:grid grid-cols-[7rem_1fr_1fr] gap-6 pb-3 border-b border-line-300 text-sm font-semibold">
              <span />
              <span className="text-ink-500">Today</span>
              <span className="text-saffron-700">With NodeWatch</span>
            </div>
            {ROWS.map((r, i) => (
              <Reveal key={r.stage} delay={i * 60} className="border-b border-line-200">
                <div className="grid sm:grid-cols-[7rem_1fr_1fr] gap-x-6 gap-y-2 py-6">
                  <h3 className="font-serif font-semibold text-xl text-navy-900">{r.stage}</h3>
                  <p className="text-ink-500 leading-relaxed">
                    <span className="sm:hidden block text-xs font-semibold uppercase tracking-wide text-ink-300 mb-0.5">Today</span>
                    {r.today}
                  </p>
                  <p className="text-navy-900 font-medium leading-relaxed">
                    <span className="sm:hidden block text-xs font-semibold uppercase tracking-wide text-saffron-700 mb-0.5">With NodeWatch</span>
                    {r.now}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
