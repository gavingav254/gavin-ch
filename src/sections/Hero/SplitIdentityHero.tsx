import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { GitHubIcon, LinkedInIcon } from '@/components/common/BrandIcons';
import { profile } from '@/data/profile';
import { usePreferences } from '@/features/theme/PreferencesContext';
import { useSectionNavigation } from '@/features/navigation/useSectionNavigation';
import { cn } from '@/utils/cn';
import { CinematicIntroduction } from './CinematicIntroduction';
import { CreatorIdentity } from './CreatorIdentity';
import { EngineerIdentity } from './EngineerIdentity';
import { HeroRise } from './HeroRise';
import { InteractivePortrait } from './InteractivePortrait';
import { ScrollTransformation } from './ScrollTransformation';
import { heroMotion } from './heroMotion';

export function SplitIdentityHero() {
  const { reducedMotion, introOpen } = usePreferences();
  const { goToSection } = useSectionNavigation();
  const sectionRef = useRef<HTMLElement>(null);
  const active = !introOpen;
  const { identity, availability, github, linkedin } = profile;
  const live = availability.openToEmployment || availability.openToCollaboration;

  useEffect(() => {
    if (reducedMotion) {
      heroMotion.progress = 0;
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    const update = () => {
      const distance = section.offsetHeight - window.innerHeight;
      heroMotion.progress =
        distance <= 0
          ? 0
          : Math.min(1, Math.max(0, -section.getBoundingClientRect().top / distance));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      heroMotion.progress = 0;
    };
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className={cn(
        'relative border-b border-soft/10',
        reducedMotion ? 'min-h-[100svh]' : 'h-[260svh]',
      )}
    >
      <div
        className={cn(
          'flex h-[100svh] flex-col justify-between overflow-hidden px-5 pb-5 pt-20 sm:px-8 lg:block lg:pb-10 lg:pt-24',
          !reducedMotion && 'sticky top-0',
        )}
      >
        <ScrollTransformation className="pointer-events-none absolute inset-0 z-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(55%_50%_at_50%_36%,rgba(56,98,255,0.18),transparent_70%)]"
        />

        <CinematicIntroduction active={active} />

        <div className="relative z-20 mx-auto lg:absolute lg:inset-x-0 lg:top-[9%] lg:mx-0 lg:flex lg:justify-center">
          <InteractivePortrait
            active={active}
            src={identity.portrait.src}
            alt={identity.portrait.alt}
            codeFragments={identity.codeFragments}
            className="h-[34svh] lg:h-[min(62svh,640px)]"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 lg:contents">
          <CreatorIdentity active={active} className="lg:absolute lg:left-8 lg:top-[18%]" />
          <EngineerIdentity active={active} className="lg:absolute lg:right-8 lg:top-[18%]" />
        </div>

        <div className="relative z-30 lg:absolute lg:bottom-10 lg:left-8 lg:max-w-md">
          <HeroRise active={active} delay={0.66}>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
              {identity.roles}
            </p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              {identity.duality}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-soft/90 sm:text-lg">
              {identity.statement}
            </p>
            <p className="mt-3 hidden text-sm leading-relaxed text-muted sm:block">
              {identity.supporting}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-5">
              <Button type="button" onClick={() => goToSection('work')}>
                Explore my work
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
              <Button type="button" variant="secondary" onClick={() => goToSection('contact')}>
                Let&rsquo;s connect
              </Button>
            </div>

            <div className="mt-4 hidden flex-wrap items-center gap-x-6 gap-y-2 sm:flex">
              <a
                href={github.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
              >
                <GitHubIcon className="h-4 w-4" />
                {github.handle}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={linkedin.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
              >
                <LinkedInIcon className="h-4 w-4" />
                {linkedin.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                <span
                  className={cn('h-1.5 w-1.5 rounded-full', live ? 'bg-accent' : 'bg-muted')}
                  aria-hidden="true"
                />
                {availability.openToEmployment ? 'Open to opportunities' : availability.label}
              </span>
            </div>
          </HeroRise>
        </div>

        <HeroRise
          active={active}
          delay={0.78}
          className="hidden lg:absolute lg:bottom-28 lg:right-8 lg:z-30 lg:flex lg:flex-col lg:items-end lg:gap-3"
        >
          <span className="tech-label">{identity.scrollCue}</span>
          <span
            className="h-12 w-px bg-gradient-to-b from-accent/70 to-transparent"
            aria-hidden="true"
          />
        </HeroRise>
      </div>
    </section>
  );
}
