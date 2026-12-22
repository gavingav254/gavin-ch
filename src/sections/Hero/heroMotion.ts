/**
 * Shared, mutable state for the split-identity hero. The portrait, the particle
 * field and the scroll listener all read and write it outside React, so pointer
 * and scroll movement never trigger a render.
 */
export const heroMotion = {
  /** 0 at the top of the hero, 1 once the sticky stage has finished its run. */
  progress: 0,
  /** Smoothed boundary position: 0 shows only the engineer side, 1 only the creator side. */
  split: 0.5,
  /** Boundary the visitor asked for, before spring smoothing. */
  target: 0.5,
  velocity: 0,
};

export function clampSplit(value: number): number {
  return Math.min(0.92, Math.max(0.08, value));
}

export function smoothstep(from: number, to: number, value: number): number {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}
