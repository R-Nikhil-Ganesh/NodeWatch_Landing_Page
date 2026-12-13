import { useState, type ReactNode } from 'react';
import { Smartphone, Microscope, Landmark, ClipboardList, CheckCircle2, ShieldAlert, WifiOff, RefreshCw } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';

/* ---------- Illustrative screens, built from real product flows ---------- */

function PhoneMock() {
  return (
    <div className="mx-auto w-[17rem] rounded-[2.2rem] border-[6px] border-navy-900 bg-paper-50 shadow-elevated overflow-hidden">
      <div className="bg-navy-900 text-white px-4 pt-4 pb-3">
        <div className="text-[11px] text-navy-200">Case FIR-2026-0891</div>
        <div className="font-semibold">Add evidence</div>
      </div>
      <div className="p-4 space-y-3 text-[13px]">
        <div className="rounded-lg bg-white border border-line-200 p-3">
          <div className="font-medium text-navy-900">IMG_0412.jpg</div>
          <div className="mt-1 text-[11px] text-ink-500">SHA-256 computed on this device</div>
          <div className="mt-1.5 font-mono text-[11px] text-navy-700 bg-paper-100 rounded px-2 py-1 break-all">3f9a1c07…b84e92c1</div>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-saffron-50 border border-saffron-200 px-3 py-2 text-saffron-800">
          <WifiOff className="w-4 h-4 shrink-0" />
          <span className="text-xs font-medium">Offline. 3 items queued, encrypted.</span>
        </div>
        <div className="flex items-center justify-center gap-2 rounded-lg bg-navy-900 text-white py-2.5 text-xs font-semibold">
          <RefreshCw className="w-3.5 h-3.5" /> Syncs automatically when online
        </div>
      </div>
    </div>
  );
}

function VerifyMock() {
  return (
    <div className="w-full max-w-md mx-auto rounded-xl border border-line-300 bg-white shadow-card overflow-hidden">
      <div className="px-4 py-3 border-b border-line-200 flex items-center justify-between">
        <span className="font-semibold text-navy-900 text-sm">Forensic verification</span>
        <span className="text-xs text-ink-500">cctv_dvr_image.dd</span>
      </div>
      <div className="p-4 space-y-3">
        <div>
          <div className="text-[11px] uppercase tracking-wide text-ink-500">Hash at capture</div>
          <div className="font-mono text-xs bg-paper-100 rounded px-2 py-1.5 break-all text-navy-900">e3b0c442 98fc1c14 9afbf4c8 996fb924</div>
        </div>
        <div>
          <div className="text-[11px] uppercase tracking-wide text-ink-500">Recomputed by analyst</div>
          <div className="font-mono text-xs bg-paper-100 rounded px-2 py-1.5 break-all text-navy-900">e3b0c442 98fc1c14 9afbf4c8 996fb924</div>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-ashoka-50 border border-ashoka-100 px-3 py-2 text-ashoka-700 text-sm font-semibold">
          <CheckCircle2 className="w-4 h-4" /> Match. Marked verified.
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-red-700 text-sm">
          <ShieldAlert className="w-4 h-4 shrink-0" /> If they differ: marked compromised, alert to all dashboards.
        </div>
      </div>
    </div>
  );
}

function CertMock() {
  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-sm border border-line-300 shadow-elevated p-6">
      <div className="text-center border-b border-line-300 pb-3">
        <div className="text-[10px] uppercase tracking-[0.2em] text-ink-500">Illustrative format</div>
        <div className="font-serif font-semibold text-navy-900 text-lg mt-1 leading-snug">
          Certificate under Section 63<br />Bharatiya Sakshya Adhiniyam, 2023
        </div>
      </div>
      <dl className="mt-4 space-y-2 text-[13px]">
        {[
          ['Evidence', 'CCTV DVR, FIR-2026-0891'],
          ['Hash algorithm', 'SHA-256'],
          ['Verified digest', 'e3b0c442…996fb924'],
          ['Certifying officer', 'Designation and badge no.'],
          ['Custody', 'Police → Forensic Lab → Court'],
        ].map(([k, v]) => (
          <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-2">
            <dt className="text-ink-500">{k}</dt>
            <dd className="text-navy-900 font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 inline-flex items-center gap-1.5 rounded bg-ashoka-600 text-white text-xs font-semibold px-2.5 py-1">
        <CheckCircle2 className="w-3.5 h-3.5" /> Anchored on the court ledger
      </div>
    </div>
  );
}

function AuditMock() {
  const rows = [
    ['09:14', 'Police', 'Evidence registered, hash sealed'],
    ['09:52', 'Police', 'Custody transfer initiated to FSL'],
    ['11:42', 'FSL', 'Transfer accepted, custody confirmed'],
    ['12:30', 'FSL', 'Re-hash matched, evidence verified'],
    ['15:30', 'Court', 'Section 63 certificate anchored'],
  ];
  return (
    <div className="w-full max-w-md mx-auto rounded-xl border border-line-300 bg-white shadow-card overflow-hidden">
      <div className="px-4 py-3 border-b border-line-200 font-semibold text-navy-900 text-sm">Audit trail · FIR-2026-0891</div>
      <ol className="p-4 space-y-3">
        {rows.map(([t, who, what], i) => (
          <li key={t} className="grid grid-cols-[3rem_4rem_1fr] gap-2 items-baseline text-[13px] swap" style={{ animationDelay: `${i * 90}ms` }}>
            <span className="font-mono text-ink-500 tnum">{t}</span>
            <span className="font-semibold text-navy-900">{who}</span>
            <span className="text-ink-700">{what}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

interface RoleTab {
  id: string;
  label: string;
  icon: typeof Smartphone;
  title: string;
  body: string;
  points: string[];
  mock: ReactNode;
}

const TABS: RoleTab[] = [
  {
    id: 'officer',
    label: 'Field officer',
    icon: Smartphone,
    title: 'Seal evidence at the scene, even with no signal.',
    body: 'The mobile app is built for places with poor coverage. Capture, hash and queue on the device, and let it sync on its own.',
    points: ['SHA-256 computed on the phone at capture', 'Notes and statements encrypted with a hardware-backed key', 'Background sync on reconnect or app foreground'],
    mock: <PhoneMock />,
  },
  {
    id: 'lab',
    label: 'Forensic analyst',
    icon: Microscope,
    title: 'Verify independently. Never take a hash on trust.',
    body: 'Labs recompute the fingerprint themselves. The result is written to the ledger, and a mismatch becomes an alert, not a quiet note.',
    points: ['Accept custody by explicit handshake', 'One-click verify: match or mismatch', 'Integrity breach flagged to every institution'],
    mock: <VerifyMock />,
  },
  {
    id: 'court',
    label: 'Court & prosecution',
    icon: Landmark,
    title: 'Section 63 certificates, built from the record.',
    body: 'Prosecutors and registrars get a certificate generated from verified data, with the whole custody timeline one click away.',
    points: ['Certificate carries algorithm, digest and officer details', 'Anchored to the court’s ledger', 'Approval workflow for admissibility'],
    mock: <CertMock />,
  },
  {
    id: 'admin',
    label: 'Administrator',
    icon: ClipboardList,
    title: 'Every action leaves a trace, including yours.',
    body: 'Admins create cases, assign officers and labs, and control who sees what. Reassignments and overrides need a reason and are audited.',
    points: ['Role-based visibility down to individual officers', 'Assignment changes and overrides are logged', 'Exportable audit trail'],
    mock: <AuditMock />,
  },
];

export function Product() {
  const [active, setActive] = useState(0);
  const tab = TABS[active];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') setActive((a) => (a + 1) % TABS.length);
    if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + TABS.length) % TABS.length);
  };

  return (
    <section id="product" className="bg-paper-100 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="blur">
          <SectionHeading className="max-w-3xl">One record. A purpose-built view for everyone who touches it.</SectionHeading>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-5 text-lg text-ink-700 max-w-2xl leading-relaxed">
            A mobile app for the field, a web portal for police, labs and administrators, and a court portal
            for the registry. All of it reads from the same sealed chain.
          </p>
        </Reveal>

        <Reveal delay={200} className="mt-12">
          <div role="tablist" aria-label="Product views" onKeyDown={onKey} className="flex flex-wrap gap-2">
            {TABS.map((t, i) => {
              const Icon = t.icon;
              const on = i === active;
              return (
                <button
                  key={t.id}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={on}
                  aria-controls="role-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 cursor-pointer ${
                    on ? 'bg-navy-900 text-white shadow-card' : 'bg-white text-navy-800 border border-line-300 hover:border-navy-400'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${on ? 'text-saffron-400' : 'text-navy-500'}`} />
                  {t.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div id="role-panel" role="tabpanel" aria-labelledby={`tab-${tab.id}`} key={tab.id} className="mt-10 grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-center swap">
          <div>
            <h3 className="font-serif font-semibold text-3xl sm:text-4xl text-navy-900 leading-tight tracking-[-0.015em]" style={{ textWrap: 'balance' }}>
              {tab.title}
            </h3>
            <p className="mt-4 text-lg text-ink-700 leading-relaxed max-w-xl">{tab.body}</p>
            <ul className="mt-6 space-y-3">
              {tab.points.map((p) => (
                <li key={p} className="flex gap-3 text-ink-900">
                  <CheckCircle2 className="w-5 h-5 text-ashoka-500 shrink-0 mt-0.5" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="py-4 drift">{tab.mock}</div>
        </div>
        <p className="mt-6 text-xs text-ink-500">Screens are simplified illustrations of the product’s real flows.</p>
      </div>
    </section>
  );
}
