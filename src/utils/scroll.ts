/**
 * Shared, mutable scroll state. WebGL scenes read this inside useFrame without
 * triggering React renders; DOM animation is handled separately by GSAP.
 */
export const scrollState = {
  y: 0,
  progress: 0,
  velocity: 0,
};

let initialized = false;

function update() {
  const y = window.scrollY;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  scrollState.velocity = y - scrollState.y;
  scrollState.y = y;
  scrollState.progress = Math.min(1, Math.max(0, y / max));
}

export function initScrollTracking() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}
