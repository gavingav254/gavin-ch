import { useEffect, useRef } from 'react';
import { usePreferences } from '@/features/theme/PreferencesContext';
import { useInView } from '@/hooks/useInView';
import { heroMotion, smoothstep } from './heroMotion';

type Rgb = [number, number, number];

interface Particle {
  originX: number;
  originY: number;
  targetX: number;
  targetY: number;
  size: number;
  delay: number;
  phase: number;
  warm: Rgb;
  cool: Rgb;
  link: number;
}

const WARM: Rgb[] = [
  [255, 122, 77],
  [255, 194, 71],
  [255, 79, 139],
  [244, 162, 97],
];

const COOL: Rgb[] = [
  [96, 165, 250],
  [167, 139, 250],
  [56, 189, 248],
  [129, 140, 248],
];

const GRID_COLUMNS = 20;
const GRID_ROWS = 14;

function createParticles(count: number, sizeScale: number): Particle[] {
  const particles: Particle[] = [];

  for (let index = 0; index < count; index += 1) {
    const column = 2 + Math.floor(Math.random() * (GRID_COLUMNS - 2));
    const row = Math.floor(Math.random() * GRID_ROWS);
    particles.push({
      originX: 0.03 + Math.random() * 0.42,
      originY: 0.1 + Math.random() * 0.8,
      targetX: 0.36 + (column / GRID_COLUMNS) * 0.6,
      targetY: 0.08 + (row / GRID_ROWS) * 0.84,
      size: (3 + Math.random() * 15) * sizeScale,
      delay: Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
      warm: WARM[index % WARM.length],
      cool: COOL[index % COOL.length],
      link: -1,
    });
  }

  for (let a = 0; a < particles.length; a += 1) {
    let nearest = -1;
    let nearestDistance = 0.09;
    for (let b = a + 1; b < particles.length; b += 1) {
      const distance = Math.hypot(
        particles[a].targetX - particles[b].targetX,
        particles[a].targetY - particles[b].targetY,
      );
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearest = b;
      }
    }
    particles[a].link = nearest;
  }

  return particles;
}

/**
 * Paint fragments on the creator side that dissolve, travel and lock onto a grid
 * on the engineer side as the hero scrolls.
 */
export function ScrollTransformation({ className }: { className?: string }) {
  const { reducedMotion, deviceTier } = usePreferences();
  const [wrapperRef, inView] = useInView<HTMLDivElement>({ rootMargin: '0px' });
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    if (reducedMotion || !inView) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const count = deviceTier === 'low' ? 60 : deviceTier === 'medium' ? 110 : 160;
    const sizeScale = deviceTier === 'low' ? 0.55 : deviceTier === 'medium' ? 0.8 : 1;
    const particles = createParticles(count, sizeScale);
    const xs = new Float32Array(count);
    const ys = new Float32Array(count);
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let raf = 0;

    const render = (now: number) => {
      const progress = heroMotion.progress;
      const settle = smoothstep(0.86, 1, progress);
      context.clearRect(0, 0, width, height);

      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index];
        const t = smoothstep(particle.delay, particle.delay + 0.45, progress);
        const drift = (1 - t) * 16;
        const x =
          (particle.originX + (particle.targetX - particle.originX) * t) * width +
          Math.sin(now / 900 + particle.phase) * drift;
        const y =
          (particle.originY + (particle.targetY - particle.originY) * t) * height +
          Math.cos(now / 1100 + particle.phase) * drift;
        const size = particle.size * (1 - 0.74 * t);
        const alpha = (0.2 + 0.45 * t) * (1 - 0.4 * settle);
        const [warmR, warmG, warmB] = particle.warm;
        const [coolR, coolG, coolB] = particle.cool;

        xs[index] = x;
        ys[index] = y;
        context.fillStyle = `rgba(${Math.round(warmR + (coolR - warmR) * t)}, ${Math.round(
          warmG + (coolG - warmG) * t,
        )}, ${Math.round(warmB + (coolB - warmB) * t)}, ${alpha.toFixed(3)})`;

        if (t < 0.55) {
          context.beginPath();
          context.arc(x, y, size, 0, Math.PI * 2);
          context.fill();
        } else {
          context.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }

      const linkAlpha = smoothstep(0.68, 0.95, progress) * 0.28 * (1 - 0.4 * settle);
      if (linkAlpha > 0.01) {
        context.strokeStyle = `rgba(147, 197, 253, ${linkAlpha.toFixed(3)})`;
        context.lineWidth = 1;
        context.beginPath();
        for (let index = 0; index < particles.length; index += 1) {
          const link = particles[index].link;
          if (link < 0) continue;
          context.moveTo(xs[index], ys[index]);
          context.lineTo(xs[link], ys[link]);
        }
        context.stroke();
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion, deviceTier, inView]);

  return (
    <div ref={wrapperRef} className={className}>
      <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />
    </div>
  );
}
