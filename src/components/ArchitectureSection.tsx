import { Smartphone, Server, Database, Blocks, ArrowRight } from 'lucide-react';

const LAYERS = [
  {
    num: '01',
    title: 'Field & Portal Clients',
    icon: Smartphone,
    accent: 'border-saffron-500/40 bg-saffron-500/10 text-saffron-300',
    items: [
      'Expo Mobile App with offline SQLite queue',
      'At-source native expo-crypto SHA-256 hashing',
      'React 19 Web Portal with 5s live polling sync',
      'Role-based dashboards (Police, FSL, Legal, Admin)',
    ],
  },
  {
    num: '02',
    title: 'Unified Modular Backend',
    icon: Server,
    accent: 'border-navy-400/40 bg-navy-700/40 text-navy-200',
    items: [
      'Segregated /api/mobile/* & /api/web/* routes',
      'Streaming evidence ingestion & batch sync',
      'Transactional Outbox Worker with backoff retries',
      'Deterministic digest audit logger',
    ],
  },
  {
    num: '03',
    title: 'Zero-Trust Storage Layer',
    icon: Database,
    accent: 'border-sky-400/40 bg-sky-500/10 text-sky-300',
    items: [
      'PostgreSQL 16 with blockchain_outbox table',
      'Foreign-key safe immutable audit trails',
      'Private MinIO S3 evidence-vault bucket',
      'Short-lived pre-signed URLs for media playback',
    ],
  },
  {
    num: '04',
    title: 'Hyperledger Fabric 2.5',
    icon: Blocks,
    accent: 'border-ashoka-400/40 bg-ashoka-500/15 text-ashoka-100',
    items: [
      '3-Org Consortium: PoliceMSP, FSLMSP, CourtMSP',
      'Append-only event ledger (evidence.go)',
      'Composite-key timeline & history scans',
      'Section 63 BSA cryptographic anchoring',
    ],
  },
];

export function ArchitectureSection() {
  return (
    <section id="architecture" className="py-20 lg:py-24 bg-navy-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid pointer-events-none opacity-60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-saffron-400">
            End-to-End Sovereign Pipeline
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2">
            Engineered for Zero-Data-Loss &amp; Forensic Reliability.
          </h2>
          <p className="text-navy-200 mt-3 text-base sm:text-lg">
            Every evidence upload is decoupled through a{' '}
            <span className="text-white font-semibold">Transactional Outbox</span> pattern so
            mobile field units never lose custody records—even during network or peer outages.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {LAYERS.map((layer, idx) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.num}
                className="relative bg-navy-900/90 border border-navy-800 rounded-xl p-6 flex flex-col justify-between hover:border-navy-600 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-11 h-11 rounded-lg border flex items-center justify-center ${layer.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-navy-400 font-semibold">
                      LAYER {layer.num}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-4">{layer.title}</h3>

                  <ul className="space-y-2.5 text-xs sm:text-sm text-navy-200">
                    {layer.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-saffron-400 mt-0.5">›</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {idx < LAYERS.length - 1 && (
                  <div className="hidden lg:flex items-center justify-end mt-6 pt-4 border-t border-navy-800/80 text-[11px] font-mono text-navy-400">
                    <span>Next Stage</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1 text-saffron-400" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
