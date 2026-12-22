import { Suspense, lazy, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { Button } from '@/components/common/Button';
import { SceneFallback } from '@/scenes/SceneFallback';
import { profile } from '@/data/profile';
import { usePreferences } from '@/features/theme/PreferencesContext';
import { cn } from '@/utils/cn';

const IntroScene = lazy(() => import('@/scenes/IntroScene'));

export function Intro() {
  const { introOpen, closeIntro, reducedMotion } = usePreferences();
  const containerRef = useRef<HTMLDivElement>(null);
  const phaseOneRef = useRef<HTMLDivElement>(null);
  const phaseTwoRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const dismissing = useRef(false);

  const dismiss = () => {
    if (dismissing.current) return;
    dismissing.current = true;

    if (reducedMotion || !containerRef.current) {
      closeIntro();
      return;
    }

    gsap.to(containerRef.current, {
      opacity: 0,
      duration: 0.45,
      ease: 'power2.inOut',
      onComplete: closeIntro,
    });
  };

  useEffect(() => {
    if (!introOpen) {
      dismissing.current = false;
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    skipRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter') {
        event.preventDefault();
        dismiss();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [introOpen]);

  useLayoutEffect(() => {
    if (!introOpen || reducedMotion) return;

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power2.out' } });

      timeline
        .fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power1.inOut' })
        .to(phaseOneRef.current, { opacity: 0, duration: 0.35, delay: 0.15 })
        .fromTo(
          phaseTwoRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.05',
        )
        .fromTo(actionsRef.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.25');
    }, containerRef);

    return () => context.revert();
  }, [introOpen, reducedMotion]);

  if (!introOpen) return null;

  const hidden = !reducedMotion;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Introduction"
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-obsidian px-6 py-6 sm:px-10 sm:py-8"
    >
      <Suspense fallback={<SceneFallback variant="intro" className="absolute inset-0" />}>
        <IntroScene className="absolute inset-0 opacity-75" />
      </Suspense>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(8,10,13,0.35), rgba(8,10,13,0.9) 70%)',
        }}
      />

      <div className="relative flex items-center justify-between gap-4">
        <span className="tech-label">GAVIN.CH &mdash; Portfolio</span>
        <button
          ref={skipRef}
          type="button"
          onClick={dismiss}
          className="font-mono text-[11px] uppercase tracking-[0.22em] text-soft transition-colors hover:text-accent"
        >
          Skip intro
        </button>
      </div>

      <div className="relative mx-auto w-full max-w-4xl text-center">
        <div
          ref={phaseOneRef}
          className={cn(
            'flex flex-col items-center justify-center',
            hidden && 'absolute inset-0',
          )}
        >
          <p className="font-mono text-2xl tracking-[0.42em] text-soft sm:text-4xl">GAVIN.CH</p>
          <p className="tech-label mt-5">System initializing...</p>
          <div className="mt-6 h-px w-48 bg-soft/15" aria-hidden="true">
            <div ref={barRef} className="h-px w-full origin-left bg-accent" />
          </div>
        </div>

        <div ref={phaseTwoRef} className={cn(hidden && 'opacity-0')}>
          <h1 className="display-hero text-4xl text-soft sm:text-6xl lg:text-7xl">{profile.fullName}</h1>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.28em] text-accent">
            AI Engineer / Creative Technologist
          </p>
          <p className="mt-8 font-display text-lg text-soft/90 sm:text-2xl">
            &ldquo;{profile.introQuote}&rdquo;
          </p>
        </div>
      </div>

      <div
        ref={actionsRef}
        className={cn('relative flex flex-col items-center gap-4', hidden && 'opacity-0')}
      >
        <Button type="button" onClick={dismiss}>
          Enter experience
        </Button>
        <p className="tech-label">Press Enter or Esc to skip</p>
      </div>
    </div>
  );
}
