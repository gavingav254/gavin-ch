import { useEffect, useState } from 'react';

export type DeviceTier = 'high' | 'medium' | 'low';

function computeTier(): DeviceTier {
  if (typeof window === 'undefined') return 'medium';

  const width = window.innerWidth;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;

  if (width < 768 || (coarsePointer && width < 1024)) return 'low';
  if (cores <= 4 || memory <= 4 || width < 1280) return 'medium';
  return 'high';
}

export function useDeviceTier(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>('medium');

  useEffect(() => {
    const update = () => setTier(computeTier());
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return tier;
}
