import { useState } from 'react';
import {
  Shield,
  Microscope,
  Scale,
  CheckCircle2,
  XCircle,
  Smartphone,
  FileCheck2,
  KeyRound,
} from 'lucide-react';

type OrgKey = 'police' | 'fsl' | 'court';

interface OrgSpec {
  key: OrgKey;
  mspId: string;
  title: string;
  subtitle: string;
  icon: typeof Shield;
  accent: string;
  badgeBg: string;
  capabilities: string[];
  chaincodeOps: string[];
  quote: string;
}

const ORGS: Record<OrgKey, OrgSpec> = {
  police: {
    key: 'police',
    mspId: 'PoliceMSP (Org 1)',
    title: 'Law Enforcement & Field Units',
    subtitle: 'Crime-scene seizure, offline-first hashing, and custody transfer initiation.',
    icon: Shield,
    accent: 'text-saffron-600',
    badgeBg: 'bg-saffron-50 text-saffron-700 border-saffron-200',
    capabilities: [
      'At-source SHA-256 hashing via native expo-crypto before files leave the device',
      'Offline-first SQLite evidence queue for zero-connectivity field operations',
      'Streaming HTTP ingestion to private MinIO S3 vault with zero local plaintext leaks',
      'Role-scoped FIR & case visibility with deterministic audit trail logging',
    ],
    chaincodeOps: ['RegisterEvidence()', 'InitiateTransfer()', 'AppendCustodyEvent()'],
    quote:
      'Eliminates defense challenges over USB transfers, WhatsApp forwarding, or unverified field copies.',
  },
  fsl: {
    key: 'fsl',
    mspId: 'FSLMSP (Org 2)',
    title: 'Forensic Science Laboratories',
    subtitle: 'Cryptographic intake validation, forensic examination, and tamper detection.',
    icon: Microscope,
    accent: 'text-navy-700',
    badgeBg: 'bg-navy-50 text-navy-700 border-navy-200',
    capabilities: [
      'Automated bit-for-bit SHA-256 re-verification upon lab intake',
      'Instant TAMPER_BREACH_DETECTED ledger flagging on any hash mismatch',
      'Short-lived pre-signed S3 URLs for isolated forensic workstation analysis',
      'Forensic report & derived artifact anchoring linked to parent evidence ID',
    ],
    chaincodeOps: ['AcceptCustody()', 'VerifyIntegrity()', 'FlagTamperBreach()'],
    quote:
      'Every forensic examiner receives mathematical proof that the exhibit matches the exact bits seized on scene.',
  },
  court: {
    key: 'court',
    mspId: 'CourtMSP (Org 3)',
    title: 'Judiciary & Trial Courts',
    subtitle: 'Section 63 BSA digital anchoring, judicial timeline inspection, and admissibility.',
    icon: Scale,
    accent: 'text-ashoka-600',
    badgeBg: 'bg-ashoka-50 text-ashoka-700 border-ashoka-200',
    capabilities: [
      'Read-only judicial inspection of complete, immutable append-only custody timelines',
      'One-click issuance of Section 63(4) Bharatiya Sakshya Adhiniyam certificates',
      'Independent cryptographic verification without relying on police or lab servers',
      'Composite-key ledger queries for rapid case-level exhibit auditing during trials',
    ],
    chaincodeOps: ['AnchorSection63Cert()', 'QueryCustodyTimeline()', 'AuditEvidenceHistory()'],
    quote:
      'Gives trial magistrates an independently verifiable, court-admissible provenance record in seconds.',
  },
};

export function ConsortiumExplorer() {
  const [selected, setSelected] = useState<OrgKey>('police');
  const org = ORGS[selected];
  const Icon = org.icon;

  return (
    <section id="consortium" className="py-20 lg:py-24 bg-paper-50 bg-paper-grid border-b border-line-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Stack Strip */}
        <div className="mb-16 pb-10 border-b border-line-200">
          <p className="text-center text-xs font-mono uppercase tracking-widest text-ink-500 mb-6">
            Built on Battle-Tested Sovereign &amp; Open-Standards Infrastructure
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
            {[
              { name: 'Hyperledger Fabric 2.5', sub: '3-Org Permissioned Ledger' },
              { name: 'BSA Section 63 (2023)', sub: 'Statutory Admissibility' },
              { name: 'PostgreSQL 16', sub: 'Transactional Outbox' },
              { name: 'MinIO S3 Vault', sub: 'Private Object Storage' },
              { name: 'Expo / SQLite', sub: 'Offline Field Capture' },
            ].map((item) => (
              <div
                key={item.name}
                className="bg-white border border-line-200 rounded-lg px-4 py-3 shadow-card"
              >
                <div className="font-semibold text-sm text-navy-900">{item.name}</div>
                <div className="text-[11px] text-ink-500 mt-0.5">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Problem vs NodeWatch */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-saffron-600">
            Three-Organization Consensus
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mt-2">
            No Single Agency Can Alter History.
          </h2>
          <p className="text-ink-500 mt-3 text-base sm:text-lg">
            Traditional evidence portals rely on a single database administrator. NodeWatch distributes
            cryptographic trust across Police, Forensic Labs, and Courts.
          </p>
        </div>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <div className="bg-white rounded-xl border border-line-200 p-6 shadow-card">
            <div className="flex items-center gap-2 text-red-700 font-semibold text-sm mb-4">
              <XCircle className="w-5 h-5" />
              Legacy Evidence Handling
            </div>
            <ul className="space-y-3 text-sm text-ink-700">
              <li className="flex items-start gap-2.5">
                <span className="text-red-500 font-bold">•</span>
                Physical pen-drives, unencrypted FTP, or ad-hoc messaging apps break custody.
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-red-500 font-bold">•</span>
                Single-database logs can be silently edited or backdated by privileged admins.
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-red-500 font-bold">•</span>
                Manual Section 63 / 65B certificates delay trials and invite defense objections.
              </li>
            </ul>
          </div>

          <div className="bg-navy-900 text-white rounded-xl border border-navy-800 p-6 shadow-card">
            <div className="flex items-center gap-2 text-ashoka-400 font-semibold text-sm mb-4">
              <CheckCircle2 className="w-5 h-5" />
              NodeWatch Sovereign Pipeline
            </div>
            <ul className="space-y-3 text-sm text-navy-100">
              <li className="flex items-start gap-2.5">
                <span className="text-saffron-400 font-bold">•</span>
                At-source SHA-256 digest generated on the officer&apos;s device at seizure time.
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-saffron-400 font-bold">•</span>
                Append-only Hyperledger Fabric ledger endorsed by PoliceMSP, FSLMSP &amp; CourtMSP.
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-saffron-400 font-bold">•</span>
                Automated tamper detection and instant Section 63(4) BSA certificate generation.
              </li>
            </ul>
          </div>
        </div>

        {/* Interactive 3-Org Consortium Switcher */}
        <div className="bg-white rounded-2xl border border-line-200 shadow-card overflow-hidden">
          <div className="grid sm:grid-cols-3 border-b border-line-200 bg-paper-100/70">
            {(['police', 'fsl', 'court'] as OrgKey[]).map((key) => {
              const item = ORGS[key];
              const TabIcon = item.icon;
              const active = selected === key;
              return (
                <button
                  key={key}
                  onClick={() => setSelected(key)}
                  className={`flex items-center gap-3 px-6 py-4 text-left border-b-2 transition-all cursor-pointer ${
                    active
                      ? 'bg-white border-saffron-500 text-navy-900'
                      : 'border-transparent text-ink-500 hover:text-navy-900 hover:bg-white/60'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      active ? 'bg-navy-900 text-white' : 'bg-white border border-line-200 text-ink-500'
                    }`}
                  >
                    <TabIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-saffron-600 font-semibold">
                      {item.mspId}
                    </div>
                    <div className="font-semibold text-sm">{item.title}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div key={org.key} className="p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-start animate-fade-up">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border font-medium bg-paper-50 border-line-300 text-navy-800">
                <Icon className={`w-3.5 h-3.5 ${org.accent}`} />
                {org.mspId}
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
                {org.title}
              </h3>
              <p className="text-ink-500 text-base">{org.subtitle}</p>

              <ul className="space-y-3 pt-2">
                {org.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3 text-sm text-ink-700">
                    <CheckCircle2 className="w-4 h-4 text-ashoka-500 shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl bg-navy-950 text-white p-5 border border-navy-800">
                <div className="flex items-center justify-between text-xs font-mono text-navy-300 mb-3">
                  <span className="flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-saffron-400" />
                    SMART CONTRACT (evidence.go)
                  </span>
                  <span className="text-ashoka-400">ACTIVE</span>
                </div>
                <div className="space-y-2">
                  {org.chaincodeOps.map((op) => (
                    <div
                      key={op}
                      className="font-mono text-xs bg-navy-900 border border-navy-800 rounded px-3 py-2 text-saffron-300 flex items-center justify-between"
                    >
                      <span>{op}</span>
                      <span className="text-[10px] text-navy-400">gRPC Gateway</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-paper-50 border border-line-200 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-navy-900 uppercase tracking-wider mb-2">
                  {selected === 'police' && <Smartphone className="w-4 h-4 text-saffron-600" />}
                  {selected === 'fsl' && <Microscope className="w-4 h-4 text-navy-700" />}
                  {selected === 'court' && <FileCheck2 className="w-4 h-4 text-ashoka-600" />}
                  Operational Impact
                </div>
                <p className="text-sm text-ink-700 leading-relaxed italic">&ldquo;{org.quote}&rdquo;</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
