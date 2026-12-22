import { useEffect, useRef, type PointerEvent } from 'react';
import { motion } from 'framer-motion';
import { usePreferences } from '@/features/theme/PreferencesContext';
import { cn } from '@/utils/cn';
import { clampSplit, heroMotion, smoothstep } from './heroMotion';

interface InteractivePortraitProps {
  src: string;
  alt: string;
  codeFragments: string[];
  active: boolean;
  className?: string;
}

const HIDDEN = { opacity: 0, clipPath: 'inset(46% 0 46% 0)', scale: 1.06 };
const REVEALED = { opacity: 1, clipPath: 'inset(0% 0 0% 0)', scale: 1 };

export function InteractivePortrait({
  src,
  alt,
  codeFragments,
  active,
  className,
}: InteractivePortraitProps) {
  const { reducedMotion } = usePreferences();
  const frameRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const scaler = scaleRef.current;
    if (!frame || !scaler) return;

    if (reducedMotion) {
      heroMotion.split = 0.5;
      heroMotion.target = 0.5;
      heroMotion.velocity = 0;
      frame.style.setProperty('--split', '50%');
      frame.style.setProperty('--dissolve', '0');
      frame.style.setProperty('--compute', '0');
      scaler.style.transform = '';
      return;
    }

    let raf = 0;
    let previous = performance.now();

    const tick = (now: number) => {
      const step = Math.min(0.05, (now - previous) / 1000);
      previous = now;

      const progress = heroMotion.progress;
      // Scrolling hands the boundary to the choreography: the engineer side takes
      // over and the line starts to oscillate.
      const takeover = smoothstep(0.08, 0.62, progress);
      const scrollTarget = 0.5 - 0.34 * smoothstep(0.12, 0.8, progress);
      const wobble = Math.sin(now / 640) * 0.07 * progress;
      const target = clampSplit(
        heroMotion.target * (1 - takeover) + scrollTarget * takeover + wobble,
      );

      heroMotion.velocity += ((target - heroMotion.split) * 90 - heroMotion.velocity * 15) * step;
      heroMotion.split = Math.min(0.98, Math.max(0.02, heroMotion.split + heroMotion.velocity * step));

      frame.style.setProperty('--split', `${(heroMotion.split * 100).toFixed(2)}%`);
      frame.style.setProperty('--dissolve', smoothstep(0.1, 0.7, progress).toFixed(3));
      frame.style.setProperty('--compute', smoothstep(0.55, 0.95, progress).toFixed(3));
      scaler.style.transform = `scale(${(1 + 0.16 * progress).toFixed(4)})`;
      if (rangeRef.current) rangeRef.current.value = String(Math.round(heroMotion.split * 100));

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0) return;
    // Moving left reveals more of the creator treatment, so the boundary mirrors the cursor.
    heroMotion.target = clampSplit(1 - (event.clientX - rect.left) / rect.width);
  };

  const handlePointerLeave = () => {
    if (reducedMotion) return;
    heroMotion.target = 0.5;
  };

  return (
    <motion.div
      ref={frameRef}
      className={cn('portrait-frame', className)}
      initial={reducedMotion ? false : HIDDEN}
      animate={reducedMotion || active ? REVEALED : HIDDEN}
      transition={{ duration: 1.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div ref={scaleRef} className="portrait-scale">
        <div className="portrait-layer portrait-creator">
          <img
            src={src}
            alt={alt}
            className="portrait-photo"
            loading="eager"
            fetchPriority="high"
            draggable={false}
          />
          <svg
            className="portrait-paint"
            viewBox="0 0 300 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <filter id="portrait-paint-blur">
                <feGaussianBlur stdDeviation="8" />
              </filter>
            </defs>
            <g filter="url(#portrait-paint-blur)">
              <path d="M-10 60 C 60 30, 130 110, 70 170 S 10 220, -10 190 Z" fill="#ff7a4d" />
              <path d="M30 250 C 90 220, 150 280, 110 340 S 20 330, 30 250 Z" fill="#ffc247" />
              <path d="M110 10 C 170 0, 200 60, 160 90 S 100 60, 110 10 Z" fill="#ff4f8b" />
              <path d="M-10 300 C 40 290, 70 350, 30 400 S -10 380, -10 300 Z" fill="#8b5cf6" />
            </g>
          </svg>
          <div className="portrait-paper" aria-hidden="true" />
          <div className="portrait-tint portrait-tint-warm" aria-hidden="true" />
        </div>

        <div className="portrait-layer portrait-engineer">
          <img src={src} alt="" aria-hidden="true" className="portrait-photo" draggable={false} />
          <div className="portrait-tint portrait-tint-cool" aria-hidden="true" />
          <div className="portrait-grid" aria-hidden="true" />
          <svg
            className="portrait-neural"
            viewBox="0 0 300 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g stroke="rgba(147,197,253,0.55)" strokeWidth="0.6" fill="none">
              <path d="M196 60 L 250 96 L 232 152 L 272 204 L 214 244 L 246 300 L 190 336" />
              <path d="M250 96 L 292 60 M232 152 L 284 148 M214 244 L 268 258 M190 336 L 244 372" />
            </g>
            <g fill="rgba(191,219,254,0.9)">
              <circle cx="196" cy="60" r="2.2" />
              <circle cx="250" cy="96" r="2.2" />
              <circle cx="232" cy="152" r="2.2" />
              <circle cx="272" cy="204" r="2.2" />
              <circle cx="214" cy="244" r="2.2" />
              <circle cx="246" cy="300" r="2.2" />
              <circle cx="190" cy="336" r="2.2" />
              <circle cx="292" cy="60" r="1.8" />
              <circle cx="284" cy="148" r="1.8" />
              <circle cx="268" cy="258" r="1.8" />
              <circle cx="244" cy="372" r="1.8" />
            </g>
          </svg>
          <pre className="portrait-code" aria-hidden="true">
            {codeFragments.join('\n')}
          </pre>
        </div>

        <div className="portrait-vignette" aria-hidden="true" />
        <div className="portrait-compute" aria-hidden="true" />
        <div className="portrait-boundary" aria-hidden="true" />
      </div>

      <input
        ref={rangeRef}
        type="range"
        min={8}
        max={92}
        defaultValue={50}
        className="portrait-range"
        aria-label="Balance between the creator treatment on the left and the engineer treatment on the right"
        onChange={(event) => {
          heroMotion.target = clampSplit(Number(event.target.value) / 100);
        }}
      />
    </motion.div>
  );
}
