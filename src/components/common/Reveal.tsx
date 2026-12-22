import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { usePreferences } from '@/features/theme/PreferencesContext';
import { cn } from '@/utils/cn';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/** Scroll-triggered entrance. Collapses to a plain wrapper when motion is reduced. */
export function Reveal({ children, className, delay = 0, y = 24 }: RevealProps) {
  const { reducedMotion } = usePreferences();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({ index, eyebrow, title, description, className }: SectionHeaderProps) {
  return (
    <Reveal className={cn('max-w-3xl', className)}>
      <div className="flex items-center gap-3">
        <span className="tech-label text-accent">{index}</span>
        <span className="h-px w-10 bg-soft/20" aria-hidden="true" />
        <span className="tech-label">{eyebrow}</span>
      </div>
      <h2 className="display-section mt-5 text-4xl text-soft sm:text-6xl lg:text-7xl">{title}</h2>
      {description ? (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>
      ) : null}
    </Reveal>
  );
}
