import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { usePreferences } from '@/features/theme/PreferencesContext';

/**
 * Navigation between home-page sections. On the home page it scrolls; from a detail
 * route it navigates back to the home page with the section in the URL hash.
 */
export function useSectionNavigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const { reducedMotion } = usePreferences();

  const goToSection = useCallback(
    (id: string) => {
      if (location.pathname === '/') {
        const element = document.getElementById(id);
        if (!element) return;
        element.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        window.history.replaceState(null, '', `#${id}`);
        return;
      }
      navigate(`/#${id}`);
    },
    [location.pathname, navigate, reducedMotion],
  );

  return { goToSection };
}
