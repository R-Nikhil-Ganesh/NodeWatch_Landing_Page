import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useInViewOnce } from '../lib/hooks';

type Variant = 'up' | 'left' | 'right' | 'blur' | 'wipe' | 'scale';

interface RevealProps {
  as?: ElementType;
  variant?: Variant;
  delay?: number;
  className?: string;
  children: ReactNode;
}

export function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', children }: RevealProps) {
  const [ref, seen] = useInViewOnce<HTMLElement>();
  return (
    <Tag
      ref={ref}
      data-v={variant}
      className={`rv ${seen ? 'in' : ''} ${className}`}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/** Headline whose words rise out of a mask, staggered. Plays on mount. */
export function Words({ text, className = '', start = 0, step = 70 }: { text: string; className?: string; start?: number; step?: number }) {
  const words = text.split(' ');
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="word">
            <span style={{ '--d': `${start + i * step}ms` } as CSSProperties}>{w}</span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}

/** Section heading: serif display, balanced. */
export function SectionHeading({
  children,
  tone = 'dark',
  className = '',
}: {
  children: ReactNode;
  tone?: 'dark' | 'light';
  className?: string;
}) {
  return (
    <h2
      className={`font-serif font-semibold text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.06] tracking-[-0.02em] text-balance ${
        tone === 'light' ? 'text-white' : 'text-navy-900'
      } ${className}`}
      style={{ textWrap: 'balance' }}
    >
      {children}
    </h2>
  );
}
