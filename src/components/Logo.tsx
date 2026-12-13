export function LogoMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#E8720C" />
      <path d="M16 6l8 3v6c0 5-3.4 8.6-8 11-4.6-2.4-8-6-8-11V9z" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 13l-3.4 6M16 13l3.4 6M12.6 19h6.8" stroke="#fff" strokeWidth="1.2" opacity="0.7" />
      <circle cx="16" cy="13" r="1.9" fill="#fff" />
      <circle cx="12.6" cy="19" r="1.9" fill="#fff" />
      <circle cx="19.4" cy="19" r="1.9" fill="#fff" />
    </svg>
  );
}
