import { useState, type FormEvent } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';
import { AUDIENCES, CONTACT_EMAIL, type AudienceId } from '../content';

const field =
  'w-full rounded-lg bg-navy-950/60 border border-navy-600 px-3.5 py-3 text-white placeholder:text-navy-400 outline-none transition-colors focus:border-saffron-400';

export function Contact() {
  const [aud, setAud] = useState<AudienceId>('investor');
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);
  const current = AUDIENCES.find((a) => a.id === aud)!;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const body = `Name: ${name}\nOrganisation: ${org}\nEmail: ${email}\n\n${msg}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `NodeWatch: ${current.subject}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="bg-navy-900 text-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1.05fr] gap-14 lg:gap-20">
        <div>
          <Reveal variant="blur">
            <SectionHeading tone="light">Help us put the first case on the chain.</SectionHeading>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 text-lg text-navy-100 leading-relaxed max-w-xl">
              Whether you can fund the work, sponsor a pilot, or open the door to a police unit, lab or
              court, we would like to talk. Choose the path that fits you.
            </p>
          </Reveal>

          <div role="radiogroup" aria-label="How would you like to help?" className="mt-8 space-y-3 max-w-xl">
            {AUDIENCES.map((a, i) => {
              const on = a.id === aud;
              return (
                <Reveal key={a.id} delay={i * 80} variant="left">
                  <button
                    role="radio"
                    aria-checked={on}
                    onClick={() => setAud(a.id)}
                    className={`w-full text-left rounded-xl border px-5 py-4 transition-all duration-300 cursor-pointer ${
                      on ? 'border-saffron-400 bg-navy-800' : 'border-navy-600 hover:border-navy-400 hover:bg-navy-800/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-semibold text-white">{a.title}</span>
                      <span className={`w-4 h-4 rounded-full border-2 shrink-0 transition-colors ${on ? 'border-saffron-400 bg-saffron-400' : 'border-navy-400'}`} />
                    </div>
                    <p className="text-sm text-navy-200 mt-1 leading-relaxed">{a.blurb}</p>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal variant="right">
          <form onSubmit={submit} className="rounded-2xl border border-navy-600 bg-navy-800/50 p-6 sm:p-8 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-name" className="block text-sm font-medium text-navy-100 mb-1.5">Your name</label>
                <input id="c-name" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} />
              </div>
              <div>
                <label htmlFor="c-org" className="block text-sm font-medium text-navy-100 mb-1.5">Organisation</label>
                <input id="c-org" required value={org} onChange={(e) => setOrg(e.target.value)} autoComplete="organization" className={field} />
              </div>
            </div>
            <div>
              <label htmlFor="c-email" className="block text-sm font-medium text-navy-100 mb-1.5">Email</label>
              <input id="c-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className={field} />
            </div>
            <div>
              <label htmlFor="c-msg" className="block text-sm font-medium text-navy-100 mb-1.5">
                {aud === 'investor' ? 'Tell us about your fund and what you would like to see' : aud === 'sponsor' ? 'What would you like to sponsor?' : 'Which unit or case flow would you pilot?'}
              </label>
              <textarea id="c-msg" rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} className={`${field} resize-none`} />
            </div>
            <button
              type="submit"
              className="group w-full inline-flex items-center justify-center gap-2 rounded-lg bg-saffron-500 hover:bg-saffron-400 text-navy-950 font-semibold px-6 py-3.5 transition-colors cursor-pointer"
            >
              Send via email <ArrowRight className="w-4 h-4 arrow-nudge" />
            </button>
            <p className="text-xs text-navy-300 flex items-start gap-2" role="status">
              <Mail className="w-4 h-4 shrink-0" />
              {sent
                ? `Your email app should have opened. If not, write to ${CONTACT_EMAIL}.`
                : 'This opens your email app with your message ready to send.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
