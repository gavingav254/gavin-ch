import { Suspense, lazy } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { GitHubIcon, LinkedInIcon } from '@/components/common/BrandIcons';
import { SceneFallback } from '@/scenes/SceneFallback';
import { profile } from '@/data/profile';
import { useSectionNavigation } from '@/features/navigation/useSectionNavigation';
import { cn } from '@/utils/cn';

const HeroScene = lazy(() => import('@/scenes/HeroScene'));

function AvailabilityBadge() {
  const { availability } = profile;
  const live = availability.openToEmployment || availability.openToCollaboration;
  const label = availability.openToEmployment ? 'Open to opportunities' : availability.label;

  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
      <span
        className={cn('h-1.5 w-1.5 rounded-full', live ? 'bg-accent' : 'bg-muted')}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}

export function Hero() {
  const { goToSection } = useSectionNavigation();

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden border-b border-soft/10">
      <Suspense fallback={<SceneFallback variant="hero" className="absolute inset-0" />}>
        <HeroScene className="absolute inset-0 lg:left-[24%]" />
      </Suspense>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(8,10,13,0.75) 0%, rgba(8,10,13,0.35) 45%, rgba(8,10,13,0.95) 100%)',
        }}
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pb-24 pt-28 sm:px-8">
        <div className="max-w-3xl">
          <p className="tech-label">GAVIN.CH &mdash; Digital universe</p>

          <h1 className="display-hero mt-6 text-[clamp(3.25rem,10vw,8.5rem)] text-soft">
            GAVIN
            <br />
            CHESEBE
          </h1>

          <p className="mt-7 font-mono text-xs uppercase tracking-[0.24em] text-accent sm:text-sm">
            {profile.headline}
          </p>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-soft/85 sm:text-lg">
            {profile.heroStatement}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button type="button" onClick={() => goToSection('work')}>
              Explore my work
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
            <Button type="button" variant="secondary" onClick={() => goToSection('contact')}>
              Let&rsquo;s connect
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={profile.github.url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
            >
              <GitHubIcon className="h-4 w-4" />
              {profile.github.handle}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin.url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
            >
              <LinkedInIcon className="h-4 w-4" />
              {profile.linkedin.label}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <AvailabilityBadge />
            {profile.location ? (
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                {profile.location}
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex">
        <span className="tech-label">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-accent/70 to-transparent" aria-hidden="true" />
      </div>
    </section>
  );
}
