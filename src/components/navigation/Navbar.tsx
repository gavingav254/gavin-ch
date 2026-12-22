import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Settings } from 'lucide-react';
import { navigation } from '@/data/profile';
import { useSectionNavigation } from '@/features/navigation/useSectionNavigation';
import { MobileNav } from '@/components/navigation/MobileNav';
import { cn } from '@/utils/cn';

interface NavbarProps {
  activeId: string;
  onOpenSettings: () => void;
}

export function Navbar({ activeId, onOpenSettings }: NavbarProps) {
  const { goToSection } = useSectionNavigation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-soft/8 bg-obsidian/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            to="/"
            className="font-mono text-sm tracking-[0.24em] text-soft transition-colors hover:text-accent"
            aria-label="GAVIN.CH home"
          >
            GAVIN<span className="text-accent">.CH</span>
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navigation.map((item) => {
                const active = item.id === activeId;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => goToSection(item.id)}
                      aria-current={active ? 'location' : undefined}
                      className={cn(
                        'relative px-3 py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors',
                        active ? 'text-accent' : 'text-muted hover:text-soft',
                      )}
                    >
                      {item.label}
                      {active ? (
                        <span className="absolute inset-x-3 -bottom-px h-px bg-accent" aria-hidden="true" />
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onOpenSettings}
              className="p-2 text-muted transition-colors hover:text-soft"
              aria-label="Display and motion settings"
            >
              <Settings className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="p-2 text-muted transition-colors hover:text-soft md:hidden"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeId={activeId}
        onOpenSettings={onOpenSettings}
      />
    </>
  );
}
