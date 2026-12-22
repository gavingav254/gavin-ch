import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'secondary' | 'ghost';

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-obsidian hover:bg-accent/85 border border-accent disabled:opacity-50 disabled:hover:bg-accent',
  secondary: 'border border-soft/20 text-soft hover:border-accent hover:text-accent',
  ghost: 'border border-transparent text-muted hover:text-soft',
};

const base =
  'inline-flex items-center justify-center gap-2 px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] transition-colors duration-200 disabled:cursor-not-allowed';

interface SharedProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & SharedProps) {
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  className,
  children,
  to,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & SharedProps & { to: string }) {
  const isExternal = /^https?:\/\//.test(to);
  const classes = cn(base, variants[variant], className);

  if (isExternal) {
    return (
      <a href={to} target="_blank" rel="noreferrer noopener" className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={classes} {...props}>
      {children}
    </Link>
  );
}

export function TechTag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'border border-soft/12 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
