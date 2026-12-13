import { useMemo, useState } from 'react';
import { CheckCircle2, ShieldAlert, RotateCcw, Pencil, Landmark, Microscope, ShieldCheck } from 'lucide-react';
import { sha256Hex } from '../lib/sha256';

const ORIGINAL = `SEIZURE MEMO  FIR-2026-0891
Item   : CCTV DVR, serial NW-4419
Seized : 09 Dec 2026, 21:40 IST
Sealed in presence of two independent witnesses.`;

const ORGS = [
  { name: 'Police', icon: ShieldCheck },
  { name: 'Forensic Lab', icon: Microscope },
  { name: 'Court', icon: Landmark },
];

function HashBlock({ label, hash, compare, tone }: { label: string; hash: string; compare?: string; tone: 'sealed' | 'live' }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[11px] font-medium uppercase tracking-wider text-navy-300">{label}</span>
      </div>
      <div
        className={`font-mono text-[12.5px] leading-6 rounded-lg px-3 py-2 break-all tnum ${
          tone === 'sealed' ? 'bg-navy-900/70 text-navy-100' : 'bg-navy-900/70 text-navy-100'
        }`}
        aria-label={`${label} SHA-256`}
      >
        {hash.split('').map((c, i) => (
          <span key={i} className={`ch ${compare && compare[i] !== c ? 'ch-bad' : ''}`}>
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TamperDemo() {
  const sealed = useMemo(() => sha256Hex(ORIGINAL), []);
  const [text, setText] = useState(ORIGINAL);
  const [bump, setBump] = useState(0);
  const live = useMemo(() => sha256Hex(text), [text]);

  const tampered = live !== sealed;
  const changed = tampered ? live.split('').filter((c, i) => c !== sealed[i]).length : 0;

  const alterOne = () => {
    setText(ORIGINAL.replace('21:40', '21:41'));
    setBump((b) => b + 1);
  };
  const reset = () => setText(ORIGINAL);

  return (
    <div
      className="rounded-2xl border border-navy-700 bg-navy-800/60 shadow-elevated overflow-hidden"
      key={`demo`}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-navy-700 bg-navy-900/60">
        <div className="flex items-center gap-2 text-sm text-navy-100 font-medium">
          <span className="relative flex w-2.5 h-2.5">
            <span className="absolute inset-0 rounded-full bg-saffron-400 ping-soft" />
            <span className="relative w-2.5 h-2.5 rounded-full bg-saffron-400" />
          </span>
          Try it: tamper with this evidence
        </div>
        <span className="text-[11px] text-navy-300">Real SHA-256, computed in your browser</span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div>
          <label htmlFor="evidence-text" className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-navy-300 mb-1.5">
            <Pencil className="w-3 h-3" /> Evidence record (editable)
          </label>
          <textarea
            id="evidence-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            spellCheck={false}
            className={`w-full resize-none rounded-lg bg-navy-950/70 border px-3 py-2.5 font-mono text-[13px] leading-6 text-white outline-none transition-colors duration-300 focus:border-saffron-400 ${
              tampered ? 'border-red-400/60' : 'border-navy-600'
            }`}
          />
        </div>

        <HashBlock label="Fingerprint sealed at capture" hash={sealed} tone="sealed" />
        <HashBlock label="Fingerprint recomputed now" hash={live} compare={sealed} tone="live" />

        <div
          key={tampered ? `t-${bump}-${changed}` : 'ok'}
          role="status"
          aria-live="polite"
          className={`rounded-lg px-4 py-3 flex items-start gap-3 border transition-colors duration-500 ${
            tampered
              ? 'bg-red-500/10 border-red-400/40 shake'
              : 'bg-ashoka-500/15 border-ashoka-400/40'
          }`}
        >
          {tampered ? (
            <ShieldAlert className="w-5 h-5 text-red-300 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-ashoka-400 shrink-0 mt-0.5" />
          )}
          <div className="text-sm">
            <div className={`font-semibold ${tampered ? 'text-red-200' : 'text-ashoka-100'}`}>
              {tampered ? 'Tampering detected' : 'Intact: fingerprint matches the ledger'}
            </div>
            <div className="text-navy-200 mt-0.5 tnum">
              {tampered
                ? `${changed} of 64 fingerprint characters changed. Evidence marked compromised and an alert is sent to all three institutions.`
                : 'Nothing has changed since the moment of capture.'}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {ORGS.map((o, i) => {
            const Icon = o.icon;
            return (
              <div
                key={o.name}
                className={`rounded-lg border px-2.5 py-2 text-center transition-colors duration-500 ${
                  tampered ? 'border-red-400/40 bg-red-500/10' : 'border-navy-600 bg-navy-900/50'
                }`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <Icon className={`w-4 h-4 mx-auto mb-1 transition-colors duration-500 ${tampered ? 'text-red-300' : 'text-saffron-300'}`} style={{ transitionDelay: `${i * 120}ms` }} />
                <div className="text-xs font-medium text-white">{o.name}</div>
                <div className={`text-[11px] transition-colors duration-500 ${tampered ? 'text-red-200' : 'text-navy-300'}`} style={{ transitionDelay: `${i * 120}ms` }}>
                  {tampered ? 'Alert received' : 'Copy matches'}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={alterOne}
            disabled={tampered && text === ORIGINAL.replace('21:40', '21:41')}
            className="inline-flex items-center gap-2 rounded-lg bg-saffron-500 hover:bg-saffron-400 disabled:opacity-40 disabled:hover:bg-saffron-500 text-navy-950 text-sm font-semibold px-3.5 py-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <Pencil className="w-4 h-4" /> Change one character
          </button>
          <button
            onClick={reset}
            disabled={!tampered}
            className="inline-flex items-center gap-2 rounded-lg border border-navy-500 hover:border-navy-300 disabled:opacity-40 text-white text-sm font-medium px-3.5 py-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-4 h-4" /> Restore original
          </button>
        </div>
      </div>
    </div>
  );
}
