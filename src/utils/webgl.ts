let cached: boolean | null = null;

/** WebGL is treated as an enhancement: everything on this site works without it. */
export function isWebGLAvailable(): boolean {
  if (cached !== null) return cached;
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;

  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    cached = Boolean(context);
  } catch {
    cached = false;
  }

  return cached;
}
