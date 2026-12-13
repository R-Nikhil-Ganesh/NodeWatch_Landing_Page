import { useEffect, useState } from 'react';
import { ScanText, Search, MessageSquareQuote, LockKeyhole } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';
import { useInViewOnce } from '../lib/hooks';

const ANSWER =
  'The second witness is named in the FIR as the shopkeeper who reported the vehicle at 21:55 [1]. His statement was recorded the next morning [2].';

function QA() {
  const [ref, seen] = useInViewOnce<HTMLDivElement>('0px 0px -20% 0px');
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(ANSWER.length);
      return;
    }
    const start = setTimeout(() => {
      const id = setInterval(() => {
        setN((v) => {
          if (v >= ANSWER.length) {
            clearInterval(id);
            return v;
          }
          return v + 2;
        });
      }, 24);
    }, 700);
    return () => clearTimeout(start);
  }, [seen]);

  const done = n >= ANSWER.length;
  return (
    <div ref={ref} className="rounded-2xl bg-white border border-line-300 shadow-elevated overflow-hidden">
      <div className="px-5 py-3 border-b border-line-200 text-sm font-semibold text-navy-900 flex items-center justify-between">
        Ask this case
        <span className="text-[11px] font-medium text-saffron-700 bg-saffron-50 rounded px-2 py-0.5">AI-assisted</span>
      </div>
      <div className="p-5 space-y-4 min-h-[15rem]">
        <div className="ml-auto max-w-[85%] rounded-xl rounded-br-sm bg-navy-900 text-white text-sm px-4 py-2.5">
          Who is the second witness in the FIR?
        </div>
        <div className="max-w-[92%] rounded-xl rounded-bl-sm bg-paper-100 text-ink-900 text-sm px-4 py-3 leading-relaxed">
          {ANSWER.slice(0, n)}
          {!done && seen && <span className="caret inline-block w-[2px] h-4 bg-saffron-500 align-middle ml-0.5" />}
        </div>
        <div className={`flex flex-wrap gap-2 transition-all duration-700 ${done ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
          {['[1] FIR.docx, p.2', '[2] Witness_Statements.docx, p.1'].map((s) => (
            <span key={s} className="text-xs font-medium text-navy-700 border border-line-300 rounded-full px-3 py-1">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const FEATURES = [
  { icon: ScanText, t: 'Reads scans', d: 'OCR for images and PDFs with no text layer.' },
  { icon: Search, t: 'Finds by meaning', d: 'Semantic search fused with keyword search.' },
  { icon: MessageSquareQuote, t: 'Answers with sources', d: 'Replies only from the case file, with citations.' },
  { icon: LockKeyhole, t: 'Never touches evidence', d: 'Hashes, integrity and custody are out of its reach.' },
];

export function LocalAI() {
  return (
    <section className="bg-paper-50 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 items-center">
        <div>
          <Reveal variant="blur">
            <SectionHeading>Ask the case file. Keep it in the building.</SectionHeading>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 text-lg text-ink-700 leading-relaxed max-w-xl">
              Court documents become searchable and answerable using models that run inside your own
              deployment. No case data is sent to an outside AI service, and the whole feature is
              optional: switch it off and nothing else changes.
            </p>
          </Reveal>
          <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-6">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <Reveal as="li" key={f.t} delay={i * 80} className="flex gap-3">
                  <Icon className="w-5 h-5 text-saffron-600 shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-navy-900">{f.t}</div>
                    <div className="text-sm text-ink-500 mt-0.5 leading-relaxed">{f.d}</div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
        <Reveal variant="right">
          <QA />
          <p className="mt-3 text-xs text-ink-500">Illustrative example. Extracted details are suggestions a registrar confirms.</p>
        </Reveal>
      </div>
    </section>
  );
}
