import { Reveal, SectionHeading } from './Reveal';
import { useInViewOnce } from '../lib/hooks';

const NODES = [
  { id: 'police', x: 200, y: 52, label: 'Police', sub: 'PoliceMSP', role: 'Seizure · transfer' },
  { id: 'fsl', x: 72, y: 250, label: 'Forensic Lab', sub: 'FSLMSP', role: 'Verification · flags' },
  { id: 'court', x: 328, y: 250, label: 'Court', sub: 'CourtMSP', role: 'Anchoring · review' },
];

const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 0],
];

const STACK = ['Hyperledger Fabric 2.5', 'PostgreSQL 16', 'MinIO object vault', 'Node.js', 'React 19', 'React Native'];

export function TrustNetwork() {
  const [ref, seen] = useInViewOnce<HTMLDivElement>();
  return (
    <section id="trust" className="bg-navy-950 text-white py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_0.9fr] gap-14 lg:gap-20 items-center">
        <div>
          <Reveal variant="blur">
            <SectionHeading tone="light">No single administrator can edit history.</SectionHeading>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 text-lg text-navy-100 leading-relaxed max-w-xl">
              Police, the Forensic Lab and the Court each run their own node. Every custody event is
              endorsed across organisations and appended to a shared ledger. Nobody, including us and
              including the agency’s own IT team, can rewrite it without the others seeing.
            </p>
          </Reveal>

          <dl className="mt-10 space-y-6 max-w-xl">
            {[
              ['Append-only by design', 'History is never edited in place. Each transition is a new signed event.'],
              ['Nothing lost in an outage', 'A transactional outbox retries with exponential backoff, so a dropped connection never drops an event.'],
              ['Same truth, three views', 'The court sees exactly the timeline the police and the lab saw.'],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 90} variant="left">
                <dt className="font-semibold text-white">{t}</dt>
                <dd className="text-navy-200 mt-1 leading-relaxed">{d}</dd>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={200}>
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Technology">
              {STACK.map((s) => (
                <li key={s} className="text-xs font-medium text-navy-100 border border-navy-600 rounded-full px-3 py-1.5">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div ref={ref} className="relative mx-auto w-full max-w-[26rem]">
          <svg viewBox="0 0 400 370" className="w-full h-auto" role="img" aria-label="Three institutions connected in a triangle, each holding a copy of the same ledger">
            {EDGES.map(([a, b], i) => (
              <g key={i}>
                <line x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y} stroke="#123B6B" strokeWidth="2" />
                <line
                  x1={NODES[a].x}
                  y1={NODES[a].y}
                  x2={NODES[b].x}
                  y2={NODES[b].y}
                  stroke="#EC8A2E"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="flow-line"
                  style={{ opacity: seen ? 1 : 0, transition: `opacity 1s ${i * 250}ms` }}
                />
              </g>
            ))}
            <g style={{ opacity: seen ? 1 : 0, transition: 'opacity 1.2s 0.5s' }}>
              <circle cx="200" cy="184" r="34" fill="#0B2545" stroke="#2F6494" strokeWidth="1.5" />
              <text x="200" y="180" textAnchor="middle" fill="#B9CCE0" fontSize="10" fontFamily="Inter, sans-serif">shared</text>
              <text x="200" y="195" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">ledger</text>
            </g>
            {NODES.map((n, i) => (
              <g key={n.id} style={{ opacity: seen ? 1 : 0, transform: seen ? 'none' : 'translateY(14px)', transition: `all 0.9s ${i * 160}ms cubic-bezier(0.16,1,0.3,1)` }}>
                <circle cx={n.x} cy={n.y} r="46" fill="#0E2F58" stroke="#EC8A2E" strokeWidth="2" />
                <text x={n.x} y={n.y - 1} textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="600" fontFamily="Inter, sans-serif">{n.label}</text>
                <text x={n.x} y={n.y + 14} textAnchor="middle" fill="#8FAFCC" fontSize="9.5" fontFamily="JetBrains Mono, monospace">{n.sub}</text>
                <text x={n.x} y={n.y + 68} textAnchor="middle" stroke="#071A32" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke" fill="#B9CCE0" fontSize="11.5" fontFamily="Inter, sans-serif">{n.role}</text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
