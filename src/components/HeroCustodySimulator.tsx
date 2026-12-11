import { useState } from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Fingerprint,
  Smartphone,
  Microscope,
  Scale,
  Lock,
  Terminal,
} from 'lucide-react';

interface HeroProps {
  onOpenBriefing: () => void;
}

type SimStageId = 'seizure' | 'fsl' | 'tamper' | 'court';

interface SimStage {
  id: SimStageId;
  step: string;
  label: string;
  org: string;
  msp: string;
  actor: string;
  status: 'VERIFIED' | 'BREACH';
  blockNumber: string;
  txId: string;
  capturedHash: string;
  currentHash: string;
  storageRef: string;
  timestamp: string;
  note: string;
}

const STAGES: SimStage[] = [
  {
    id: 'seizure',
    step: '01',
    label: 'Field Seizure',
    org: 'Law Enforcement',
    msp: 'PoliceMSP',
    actor: 'Insp. R. Karthik (Badge #TN-4419)',
    status: 'VERIFIED',
    blockNumber: '#18,402',
    txId: '0x9a4f8c21...d309b7e1',
    capturedHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    currentHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    storageRef: 's3://evidence-vault/FIR-2026-0891/cctv_raw.mp4',
    timestamp: '2026-12-11 09:14:22 IST',
    note: 'At-source SHA-256 computed via expo-crypto on offline SQLite queue; synced via Transactional Outbox.',
  },
  {
    id: 'fsl',
    step: '02',
    label: 'Forensic Intake',
    org: 'Forensic Science Lab',
    msp: 'FSLMSP',
    actor: 'Dr. Meera Nair (Cyber Forensics Div.)',
    status: 'VERIFIED',
    blockNumber: '#18,419',
    txId: '0x4b12e7a0...81c4a92f',
    capturedHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    currentHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    storageRef: 's3://evidence-vault/FIR-2026-0891/cctv_raw.mp4',
    timestamp: '2026-12-11 11:42:05 IST',
    note: 'Bit-for-bit SHA-256 re-verification matched origin digest. Custody formally accepted on Fabric ledger.',
  },
  {
    id: 'tamper',
    step: '03',
    label: 'Tamper Test',
    org: 'Automated Audit Engine',
    msp: 'FSLMSP / Outbox',
    actor: 'NodeWatch Integrity Sentinel',
    status: 'BREACH',
    blockNumber: '#18,420',
    txId: '0xff90c11a...00e2d41c',
    capturedHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    currentHash: '7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069',
    storageRef: 's3://evidence-vault/FIR-2026-0891/cctv_raw.mp4',
    timestamp: '2026-12-11 12:03:11 IST',
    note: '1-byte alteration detected! Ledger flagged TAMPER_BREACH_DETECTED and locked courtroom admissibility.',
  },
  {
    id: 'court',
    step: '04',
    label: 'Section 63 BSA',
    org: 'Judiciary / Trial Court',
    msp: 'CourtMSP',
    actor: 'Hon. Chief Judicial Magistrate',
    status: 'VERIFIED',
    blockNumber: '#18,445',
    txId: '0x2d77b903...55a8f104',
    capturedHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    currentHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    storageRef: 'cert://BSA-63/FIR-2026-0891-CERT.pdf',
    timestamp: '2026-12-11 15:30:00 IST',
    note: 'Section 63(4) BSA digital certificate issued & anchored to CourtMSP with complete custody provenance.',
  },
];

export function HeroCustodySimulator({ onOpenBriefing }: HeroProps) {
  const [activeId, setActiveId] = useState<SimStageId>('seizure');
  const stage = STAGES.find((s) => s.id === activeId) || STAGES[0];
  const isBreach = stage.status === 'BREACH';

  return (
    <section
      id="simulator"
      className="relative overflow-hidden bg-navy-950 text-white pt-14 pb-20 lg:pt-20 lg:pb-28"
    >
      {/* Subtle Background Grid & Radial Glow */}
      <div className="absolute inset-0 bg-cyber-grid pointer-events-none" />
      <div
        className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full pointer-events-none animate-pulse-slow"
        style={{
          background: 'radial-gradient(circle, rgba(232,114,12,0.16) 0%, rgba(7,26,50,0) 70%)',
        }}
      />
      <div
        className="absolute -bottom-40 -right-24 w-[580px] h-[580px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(47,100,148,0.22) 0%, rgba(7,26,50,0) 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-900/90 border border-navy-700 text-xs font-mono text-saffron-300">
              <ShieldCheck className="w-4 h-4 text-saffron-400" />
              <span>BHARATIYA SAKSHYA ADHINIYAM (BSA) SEC. 63 READY</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.12] text-white">
              Cryptographic Chain of Custody from{' '}
              <span className="text-saffron-400">Crime Scene</span> to{' '}
              <span className="text-navy-200 underline decoration-saffron-500/70 decoration-2 underline-offset-8">
                Courtroom
              </span>
              .
            </h1>

            <p className="text-base sm:text-lg text-navy-200 leading-relaxed max-w-xl">
              NodeWatch is a sovereign digital evidence platform uniting{' '}
              <strong className="text-white font-semibold">Law Enforcement</strong>,{' '}
              <strong className="text-white font-semibold">Forensic Science Labs</strong>, and{' '}
              <strong className="text-white font-semibold">Courts</strong> on a 3-organization
              Hyperledger Fabric consortium—guaranteeing zero-tamper admissibility.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenBriefing}
                className="inline-flex items-center gap-2.5 bg-saffron-500 hover:bg-saffron-600 text-white font-semibold px-6 py-3.5 rounded-lg shadow-lg shadow-saffron-500/20 transition-all cursor-pointer"
              >
                Schedule Agency Briefing
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#architecture"
                className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-navy-100 border border-navy-700 font-medium px-5 py-3.5 rounded-lg transition-colors"
              >
                Explore Architecture
              </a>
            </div>

            {/* Key Guarantees */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-navy-800/80">
              <div>
                <div className="text-xl sm:text-2xl font-bold font-mono text-white">SHA-256</div>
                <div className="text-xs text-navy-300 mt-0.5">At-Source Field Hashing</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold font-mono text-saffron-400">
                  3-Org MSP
                </div>
                <div className="text-xs text-navy-300 mt-0.5">Police • FSL • Judiciary</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold font-mono text-ashoka-400">
                  Zero-Trust
                </div>
                <div className="text-xs text-navy-300 mt-0.5">Append-Only Fabric Ledger</div>
              </div>
            </div>
          </div>

          {/* Right Interactive Custody Console */}
          <div className="lg:col-span-6">
            <div className="rounded-xl bg-navy-900/95 border border-navy-700/80 shadow-elevated overflow-hidden">
              {/* Console Top Bar */}
              <div className="bg-navy-950/90 px-4 py-3 border-b border-navy-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-saffron-400" />
                  <span className="font-mono text-xs font-semibold text-navy-100">
                    NODEWATCH_LEDGER_CONSOLE // FIR-2026-0891
                  </span>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${
                    isBreach
                      ? 'bg-red-500/15 text-red-300 border border-red-500/40'
                      : 'bg-ashoka-500/20 text-ashoka-100 border border-ashoka-500/40'
                  }`}
                >
                  {isBreach ? (
                    <>
                      <AlertTriangle className="w-3 h-3 text-red-400" />
                      TAMPER_BREACH_DETECTED
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3 h-3 text-ashoka-400" />
                      CONSENSUS_COMMITTED
                    </>
                  )}
                </span>
              </div>

              {/* Interactive Stage Selector Tabs */}
              <div className="grid grid-cols-4 border-b border-navy-800 bg-navy-900">
                {STAGES.map((item) => {
                  const active = item.id === activeId;
                  const itemBreach = item.id === 'tamper';
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveId(item.id)}
                      className={`px-2 py-3 text-left border-b-2 transition-all cursor-pointer ${
                        active
                          ? itemBreach
                            ? 'border-red-500 bg-red-950/30 text-white'
                            : 'border-saffron-500 bg-navy-800/70 text-white'
                          : 'border-transparent text-navy-300 hover:text-white hover:bg-navy-800/40'
                      }`}
                    >
                      <div className="font-mono text-[10px] opacity-75 flex items-center justify-between">
                        <span>STEP {item.step}</span>
                        {item.id === 'seizure' && <Smartphone className="w-3 h-3" />}
                        {item.id === 'fsl' && <Microscope className="w-3 h-3" />}
                        {item.id === 'tamper' && <AlertTriangle className="w-3 h-3 text-red-400" />}
                        {item.id === 'court' && <Scale className="w-3 h-3" />}
                      </div>
                      <div className="text-xs font-semibold truncate mt-0.5">{item.label}</div>
                    </button>
                  );
                })}
              </div>

              {/* Console Body */}
              <div key={stage.id} className="p-5 space-y-4 animate-fade-up">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-navy-950/70 border border-navy-800">
                    <div className="text-navy-400 font-mono text-[10px] uppercase">
                      Endorsing Organization
                    </div>
                    <div className="text-white font-semibold mt-1 flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-saffron-400" />
                      {stage.msp} ({stage.org})
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-navy-950/70 border border-navy-800">
                    <div className="text-navy-400 font-mono text-[10px] uppercase">
                      Fabric Block &amp; Timestamp
                    </div>
                    <div className="text-navy-100 font-mono mt-1">
                      {stage.blockNumber} • {stage.timestamp.split(' ')[1]} IST
                    </div>
                  </div>
                </div>

                {/* Actor & Storage */}
                <div className="p-3.5 rounded-lg bg-navy-950/70 border border-navy-800 space-y-2 font-mono text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-navy-400">CUSTODIAN:</span>
                    <span className="text-white text-right">{stage.actor}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-navy-400">FABRIC_TX:</span>
                    <span className="text-saffron-300">{stage.txId}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-navy-400">VAULT_URI:</span>
                    <span className="text-navy-200 truncate max-w-[260px]">{stage.storageRef}</span>
                  </div>
                </div>

                {/* Cryptographic Hash Verification Box */}
                <div
                  className={`p-3.5 rounded-lg border font-mono text-[11px] space-y-2 ${
                    isBreach
                      ? 'bg-red-950/30 border-red-500/40'
                      : 'bg-ashoka-700/15 border-ashoka-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 font-semibold text-white">
                      <Fingerprint className="w-3.5 h-3.5 text-saffron-400" />
                      SHA-256 INTEGRITY CHECK
                    </span>
                    <span className={isBreach ? 'text-red-300 font-bold' : 'text-ashoka-400 font-bold'}>
                      {isBreach ? 'MISMATCH (0% MATCH)' : '100% BIT-EXACT'}
                    </span>
                  </div>
                  <div>
                    <div className="text-navy-400 text-[10px]">ANCHORED ORIGIN DIGEST:</div>
                    <div className="text-navy-100 break-all">{stage.capturedHash}</div>
                  </div>
                  <div>
                    <div className="text-navy-400 text-[10px]">VERIFIED DIGEST:</div>
                    <div className={`break-all ${isBreach ? 'text-red-300 font-semibold' : 'text-ashoka-100'}`}>
                      {stage.currentHash}
                    </div>
                  </div>
                </div>

                {/* Status Explanation */}
                <p className="text-xs text-navy-200 leading-relaxed bg-navy-950/50 px-3.5 py-2.5 rounded-md border border-navy-800/80">
                  {stage.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
