import { profile } from '@/data/profile';
import { HeroRise } from './HeroRise';

export function CinematicIntroduction({ active }: { active: boolean }) {
  const { identity, fullName } = profile;
  const [first = '', ...rest] = fullName.toUpperCase().split(' ');

  return (
    <>
      <HeroRise
        active={active}
        delay={0.1}
        className="relative z-30 lg:absolute lg:left-8 lg:top-24"
      >
        <p className="tech-label">{identity.introLine}</p>
      </HeroRise>

      <HeroRise
        active={active}
        delay={0.22}
        className="relative z-10 mt-3 lg:absolute lg:inset-x-8 lg:top-[38%] lg:mt-0"
      >
        <h1 className="display-hero text-[clamp(2.5rem,11vw,5rem)] leading-[0.9] text-soft lg:grid lg:grid-cols-2 lg:text-[clamp(3.5rem,6.6vw,7rem)]">
          <span className="block lg:text-left">{first}</span>
          <span className="block lg:text-right">{rest.join(' ')}</span>
        </h1>
      </HeroRise>
    </>
  );
}
