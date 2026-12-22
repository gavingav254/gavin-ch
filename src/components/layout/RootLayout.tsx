import { useEffect, useMemo, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { navigation } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { usePreferences } from '@/features/theme/PreferencesContext';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SettingsPanel } from '@/features/theme/SettingsPanel';
import { AssistantWidget } from '@/features/assistant/AssistantWidget';
import { Intro } from '@/sections/Intro/Intro';

export function RootLayout() {
  const location = useLocation();
  const { introOpen } = usePreferences();
  const isHome = location.pathname === '/';
  const sectionIds = useMemo(() => navigation.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds, isHome);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const activeId = isHome
    ? activeSection
    : location.pathname.startsWith('/work')
      ? 'work'
      : location.pathname.startsWith('/writing')
        ? 'writing'
        : '';

  useEffect(() => {
    if (location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  return (
    <div className="relative min-h-screen bg-obsidian">
      {/* Everything behind the intro is inert while it is open, so focus and screen readers stay inside it. */}
      <div inert={introOpen || undefined}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-obsidian"
        >
          Skip to content
        </a>

        <Navbar activeId={activeId} onOpenSettings={() => setSettingsOpen(true)} />

        <main id="main" className="relative">
          <Outlet />
        </main>

        <Footer />
        <AssistantWidget />
        <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      </div>

      <Intro />
    </div>
  );
}
