import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { usePreferences } from '@/features/theme/PreferencesContext';

interface HeroRiseProps {
  children: ReactNode;
  /** The entrance runs once the intro overlay has handed over to the hero. */
  active: boolean;
  delay?: number;
  className?: string;
}

export function HeroRise({ children, active, delay = 0, className }: HeroRiseProps) {
  const { reducedMotion } = usePreferences();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
      animate={
        active
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : { opacity: 0, y: 22, filter: 'blur(8px)' }
      }
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
