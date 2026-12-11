import { useState, type FormEvent } from 'react';
import { X, ShieldCheck, CheckCircle2, Lock } from 'lucide-react';

interface BriefingModalProps {
  open: boolean;
  onClose: () => void;
}

export function BriefingModal({ open, onClose }: BriefingModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [agency, setAgency] = useState('State Police / Law Enforcement');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [deployment, setDeployment] = useState('On-Premise / State Data Center');

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="briefing-modal-title"
    >
      <div className="bg-white rounded-2xl border border-line-200 max-w-lg w-full shadow-elevated overflow-hidden animate-fade-up">
        {/* Header */}
        <div className="bg-navy-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-saffron-400" />
            <h3 id="briefing-modal-title" className="font-serif font-bold text-lg">
              Request Official Agency Briefing
            </h3>
          </div>
          <button
            onClick={resetAndClose}
            className="text-navy-300 hover:text-white p-1 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-ashoka-50 text-ashoka-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-serif text-2xl font-bold text-navy-900">
              Briefing Request Logged
            </h4>
            <p className="text-sm text-ink-500 leading-relaxed">
              Thank you, <strong className="text-navy-900">{name || 'Officer'}</strong>. Our
              GovTech deployment engineering team has queued a secure sandbox walkthrough for{' '}
              <strong className="text-navy-900">{agency}</strong> ({deployment}).
            </p>
            <div className="font-mono text-xs bg-paper-50 border border-line-200 rounded-lg p-3 text-navy-800">
              REF_ID: NW-BRIEF-2026-8419 • STATUS: PENDING_SCHEDULING
            </div>
            <button
              onClick={resetAndClose}
              className="w-full bg-navy-900 hover:bg-navy-800 text-white font-semibold py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              Return to Overview
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <p className="text-sm text-ink-500">
              Schedule a live technical walkthrough of the 3-Org Hyperledger Fabric consortium,
              mobile field capture, and Section 63 BSA workflow.
            </p>

            <div>
              <label className="block text-xs font-semibold text-navy-900 uppercase tracking-wider mb-1.5">
                Full Name &amp; Rank / Designation
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., SP Cyber Cell / Director FSL"
                className="w-full px-3.5 py-2.5 rounded-lg border border-line-300 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 uppercase tracking-wider mb-1.5">
                Official Government / Agency Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@agency.gov.in"
                className="w-full px-3.5 py-2.5 rounded-lg border border-line-300 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-500"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-navy-900 uppercase tracking-wider mb-1.5">
                  Organization Type
                </label>
                <select
                  value={agency}
                  onChange={(e) => setAgency(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-line-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-saffron-500"
                >
                  <option>State Police / Law Enforcement</option>
                  <option>Forensic Science Lab (FSL)</option>
                  <option>Judiciary / High Court IT</option>
                  <option>Central / Home Ministry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900 uppercase tracking-wider mb-1.5">
                  Deployment Environment
                </label>
                <select
                  value={deployment}
                  onChange={(e) => setDeployment(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-line-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-saffron-500"
                >
                  <option>On-Premise / State Data Center</option>
                  <option>Air-Gapped Intranet</option>
                  <option>NIC / Sovereign Cloud</option>
                  <option>Pilot Sandbox Evaluation</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-ink-500 pt-1">
              <Lock className="w-3.5 h-3.5 text-ashoka-600 shrink-0" />
              <span>NDA-ready architecture documentation &amp; deployment runbook included.</span>
            </div>

            <button
              type="submit"
              className="w-full bg-saffron-500 hover:bg-saffron-600 text-white font-semibold py-3 rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              Confirm Briefing Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
