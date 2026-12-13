// Editable site constants. Everything here is safe to change without touching layout code.

// TODO(owner): replace with the real inbox. The contact form opens the visitor's mail
// client addressed to this address (there is no backend on this landing page).
export const CONTACT_EMAIL = 'contact@nodewatch.example';

export const AUDIENCES = [
  {
    id: 'investor',
    label: 'Invest',
    title: 'Back the company',
    blurb: 'Help us turn a working product into the evidence standard for Indian courts.',
    subject: 'Investment enquiry',
  },
  {
    id: 'sponsor',
    label: 'Sponsor / Grant',
    title: 'Sponsor the mission',
    blurb: 'Fund pilots, audits and open training for the police, labs and courts that need it.',
    subject: 'Sponsorship / grant enquiry',
  },
  {
    id: 'agency',
    label: 'Run a pilot',
    title: 'Pilot with your agency',
    blurb: 'Police, forensic labs and courts: put NodeWatch on one real case flow.',
    subject: 'Agency pilot request',
  },
] as const;

export type AudienceId = (typeof AUDIENCES)[number]['id'];
