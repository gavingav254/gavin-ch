import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useDeviceTier, type DeviceTier } from '@/hooks/useDeviceTier';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { isWebGLAvailable } from '@/utils/webgl';

export type MotionPreference = 'system' | 'full' | 'reduced';
export type ThreePreference = 'auto' | 'on' | 'off';

interface Preferences {
  motion: MotionPreference;
  three: ThreePreference;
  introSeen: boolean;
}

interface PreferencesContextValue {
  preferences: Preferences;
  deviceTier: DeviceTier;
  /** Resolved: the visitor's choice, or the operating system setting when set to 'system'. */
  reducedMotion: boolean;
  /** Resolved: WebGL is available and the visitor has not switched it off. */
  threeEnabled: boolean;
  setMotion: (value: MotionPreference) => void;
  setThree: (value: ThreePreference) => void;
  reset: () => void;
  introOpen: boolean;
  closeIntro: () => void;
  replayIntro: () => void;
}

const STORAGE_KEY = 'gavinch.preferences.v1';

const defaults: Preferences = {
  motion: 'system',
  three: 'auto',
  introSeen: false,
};

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useLocalStorage<Preferences>(STORAGE_KEY, defaults);
  const deviceTier = useDeviceTier();
  const [webgl] = useState(() => isWebGLAvailable());
  const [systemReducedMotion, setSystemReducedMotion] = useState(false);
  const [introOpen, setIntroOpen] = useState(() => !preferences.introSeen);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setSystemReducedMotion(query.matches);
    const onChange = (event: MediaQueryListEvent) => setSystemReducedMotion(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const reducedMotion =
    preferences.motion === 'reduced' || (preferences.motion === 'system' && systemReducedMotion);
  const threeEnabled = preferences.three === 'on' || (preferences.three === 'auto' && webgl);

  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? 'reduced' : 'full';
  }, [reducedMotion]);

  const setMotion = useCallback(
    (motion: MotionPreference) => setPreferences((previous) => ({ ...previous, motion })),
    [setPreferences],
  );

  const setThree = useCallback(
    (three: ThreePreference) => setPreferences((previous) => ({ ...previous, three })),
    [setPreferences],
  );

  const reset = useCallback(() => {
    setPreferences((previous) => ({ ...defaults, introSeen: previous.introSeen }));
  }, [setPreferences]);

  const closeIntro = useCallback(() => {
    setIntroOpen(false);
    setPreferences((previous) => ({ ...previous, introSeen: true }));
  }, [setPreferences]);

  const replayIntro = useCallback(() => setIntroOpen(true), []);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      preferences,
      deviceTier,
      reducedMotion,
      threeEnabled,
      setMotion,
      setThree,
      reset,
      introOpen,
      closeIntro,
      replayIntro,
    }),
    [
      preferences,
      deviceTier,
      reducedMotion,
      threeEnabled,
      setMotion,
      setThree,
      reset,
      introOpen,
      closeIntro,
      replayIntro,
    ],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences(): PreferencesContextValue {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error('usePreferences must be used inside PreferencesProvider');
  return context;
}
