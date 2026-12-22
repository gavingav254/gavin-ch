import { usePreferences } from '@/features/theme/PreferencesContext';
import { cn } from '@/utils/cn';
import { heroMotion } from './heroMotion';

interface IdentityLabelProps {
  label: string;
  tagline: string;
  /** Side this label argues for: the boundary moves towards the opposite edge. */
  side: 'creator' | 'engineer';
  className?: string;
}

export function IdentityLabel({ label, tagline, side, className }: IdentityLabelProps) {
  const { reducedMotion } = usePreferences();
  const isCreator = side === 'creator';
  const commit = isCreator ? 0.92 : 0.08;
  const lean = isCreator ? 0.74 : 0.26;

  const handleEnter = () => {
    if (reducedMotion) return;
    heroMotion.target = lean;
  };

  return (
    <button
      type="button"
      onClick={() => {
        heroMotion.target = commit;
      }}
      onPointerEnter={handleEnter}
      onFocus={handleEnter}
      onPointerLeave={() => {
        if (reducedMotion) return;
        heroMotion.target = 0.5;
      }}
      onBlur={() => {
        if (reducedMotion) return;
        heroMotion.target = 0.5;
      }}
      className={cn(
        'group block w-full max-w-[15rem] transition-colors',
        isCreator ? 'text-left' : 'text-right',
        className,
      )}
    >
      <span
        className={cn(
          'flex items-center gap-3',
          isCreator ? 'justify-start' : 'flex-row-reverse justify-start',
        )}
      >
        <span className="h-px w-8 bg-accent transition-all duration-300 group-hover:w-12" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.24em] text-soft">{label}</span>
      </span>
      <span className="mt-2 block text-xs leading-snug text-muted transition-colors group-hover:text-soft/85 sm:text-sm sm:leading-relaxed">
        {tagline}
      </span>
    </button>
  );
}
