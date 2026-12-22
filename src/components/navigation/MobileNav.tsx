import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Settings, X } from 'lucide-react';
import { navigation, profile } from '@/data/profile';
import { useSectionNavigation } from '@/features/navigation/useSectionNavigation';
import { usePreferences } from '@/features/theme/PreferencesContext';
import { GitHubIcon, LinkedInIcon } from '@/components/common/BrandIcons';
import { cn } from '@/utils/cn';

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  activeId: string;
  onOpenSettings: () => void;
}

export function MobileNav({ open, onClose, activeId, onOpenSettings }: MobileNavProps) {
  const { goToSection } = useSectionNavigation();
  const { reducedMotion } = usePreferences();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleNavigate = (id: string) => {
    onClose();
    document.body.style.overflow = '';
    requestAnimationFrame(() => goToSection(id));
  };

  const duration = reducedMotion ? 0 : 0.25;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration }}
          className="fixed inset-0 z-50 flex flex-col bg-obsidian px-6 py-5 outline-none md:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm tracking-[0.24em] text-soft">
              GAVIN<span className="text-accent">.CH</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-muted transition-colors hover:text-soft"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-10 flex-1 overflow-y-auto">
            <ul className="space-y-1">
              {navigation.map((item, index) => {
                const active = item.id === activeId;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(item.id)}
                      aria-current={active ? 'location' : undefined}
                      className={cn(
                        'flex w-full items-baseline gap-4 py-2 text-left transition-colors',
                        active ? 'text-accent' : 'text-soft hover:text-accent',
                      )}
                    >
                      <span className="tech-label w-6">0{index + 1}</span>
                      <span className="font-display text-3xl tracking-tight">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="space-y-4 border-t border-soft/10 pt-5">
            <div className="flex items-center gap-5">
              <a
                href={profile.github.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-soft"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={profile.linkedin.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-soft"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSettings();
              }}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-soft"
            >
              <Settings className="h-4 w-4" aria-hidden="true" />
              Display &amp; motion
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
