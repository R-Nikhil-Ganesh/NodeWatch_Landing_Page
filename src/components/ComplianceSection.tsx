import { useState } from 'react';
import { FileCheck2, ShieldCheck, CheckCircle2, Lock, ServerCrash, Building2 } from 'lucide-react';

export function ComplianceSection() {
  const [verifiedPreview, setVerifiedPreview] = useState(true);

  return (
    <>
      {/* BSA Section 63 Judicial Admissibility */}
      <section id="compliance" className="py-20 lg:py-24 bg-white border-b border-line-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-saffron-600">
                Bharatiya Sakshya Adhiniyam, 2023
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
                Instant Section 63(4) Certificates Backed by Immutable Proof.
              </h2>
              <p className="text-ink-500 text-base sm:text-lg leading-relaxed">
                Under Section 63 of the BSA, electronic records require strict certification of
                hash integrity, device provenance, and uninterrupted custody. NodeWatch automates
                every requirement at capture and anchors the certificate directly to{' '}
                <span className="font-mono text-sm font-semibold text-navy-800">CourtMSP</span>.
              </p>

              <div className="space-y-4 pt-2">
                {[
                  {
                    title: 'Statutory Hash Value (Sub-section 4)',
                    desc: 'Captures SHA-256 digest at the exact moment of seizure and embeds it in the generated certificate.',
                  },
                  {
                    title: 'Complete Custodian Lineage',
                    desc: 'Every officer, forensic scientist, and magistrate interaction is cryptographically signed.',
                  },
                  {
                    title: 'Zero-Dispute Courtroom Verification',
                    desc: 'Judges can re-verify any exhibit against the Fabric ledger without relying on verbal testimony.',
                  },
                ].map((point) => (
                  <div key={point.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-ashoka-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-navy-900 text-sm">{point.title}</div>
                      <div className="text-sm text-ink-500 mt-0.5">{point.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Section 63 Certificate Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border-2 border-navy-900/15 bg-paper-50 p-6 sm:p-8 shadow-card relative">
                <div className="flex items-center justify-between border-b border-line-300 pb-4 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-navy-900 text-white flex items-center justify-center">
                      <FileCheck2 className="w-5 h-5 text-saffron-400" />
                    </div>
                    <div>
                      <div className="font-serif font-bold text-navy-900 text-base">
                        CERTIFICATE UNDER SECTION 63(4) BSA
                      </div>
                      <div className="font-mono text-[11px] text-ink-500">
                        ANCHOR_ID: BSA63-2026-TN-0891
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setVerifiedPreview(!verifiedPreview)}
                    className="text-xs font-mono px-2.5 py-1 rounded bg-white border border-line-300 hover:border-navy-400 text-navy-800 cursor-pointer"
                  >
                    {verifiedPreview ? 'Hide Ledger Proof' : 'Verify Ledger Proof'}
                  </button>
                </div>

                <div className="space-y-3 text-xs font-mono">
                  <div className="grid grid-cols-3 py-2 border-b border-line-200">
                    <span className="text-ink-500">CASE / FIR NO.</span>
                    <span className="col-span-2 text-navy-900 font-semibold">
                      CRIME NO. 891/2026 — CYBER CRIME PS
                    </span>
                  </div>
                  <div className="grid grid-cols-3 py-2 border-b border-line-200">
                    <span className="text-ink-500">EXHIBIT REF.</span>
                    <span className="col-span-2 text-navy-900">
                      EXH-01 (cctv_entrance_cam04.mp4 • 142.8 MB)
                    </span>
                  </div>
                  <div className="grid grid-cols-3 py-2 border-b border-line-200">
                    <span className="text-ink-500">SHA-256 DIGEST</span>
                    <span className="col-span-2 text-navy-900 break-all">
                      e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
                    </span>
                  </div>
                  <div className="grid grid-cols-3 py-2 border-b border-line-200">
                    <span className="text-ink-500">CUSTODY CHAIN</span>
                    <span className="col-span-2 text-navy-900">
                      PoliceMSP → FSLMSP → CourtMSP (0 Gaps)
                    </span>
                  </div>
                </div>

                {verifiedPreview && (
                  <div className="mt-5 p-4 rounded-lg bg-ashoka-50 border border-ashoka-100 flex items-center justify-between gap-3 animate-fade-up">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-5 h-5 text-ashoka-600 shrink-0" />
                      <div>
                        <div className="text-xs font-bold text-ashoka-700">
                          CRYPTOGRAPHICALLY VERIFIED ON COURTMSP
                        </div>
                        <div className="text-[11px] font-mono text-ashoka-600">
                          Block #18,445 • Endorsed by 3/3 Consortium Orgs
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] font-bold px-2 py-1 rounded bg-ashoka-600 text-white">
                      ADMISSIBLE
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sovereign Security & Deployment Section */}
      <section id="security" className="py-20 lg:py-24 bg-paper-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-saffron-600">
              Sovereign Deployment &amp; Security
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mt-2">
              Zero Public Cloud Dependency. 100% Agency Control.
            </h2>
            <p className="text-ink-500 mt-3 text-base sm:text-lg">
              Deploy NodeWatch inside State Data Centers (SDC), NIC Cloud, or completely air-gapped
              police intranets with Docker Compose or Kubernetes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Building2,
                title: 'On-Prem & Air-Gapped Ready',
                desc: 'Runs self-contained with PostgreSQL 16, MinIO S3, and Hyperledger Fabric peers inside your sovereign perimeter.',
              },
              {
                icon: Lock,
                title: 'Strict RBAC & Pre-Signed Vault',
                desc: 'Evidence binaries never leave private S3 buckets unauthenticated; media access uses short-lived pre-signed URLs.',
              },
              {
                icon: ServerCrash,
                title: 'Resilient Outbox Recovery',
                desc: 'Automatic exponential-backoff worker guarantees every field seizure is committed to the ledger even after outages.',
              },
            ].map((card) => {
              const CardIcon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white rounded-xl border border-line-200 p-6 shadow-card hover:border-navy-300 transition-colors"
                >
                  <div className="w-11 h-11 rounded-lg bg-navy-900 text-saffron-400 flex items-center justify-center mb-4">
                    <CardIcon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-navy-900 text-lg mb-2">{card.title}</h3>
                  <p className="text-sm text-ink-500 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
