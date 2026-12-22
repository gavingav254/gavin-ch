import { profile } from '@/data/profile';
import { HeroRise } from './HeroRise';
import { IdentityLabel } from './IdentityLabel';

export function EngineerIdentity({ active, className }: { active: boolean; className?: string }) {
  const { engineer } = profile.identity;

  return (
    <HeroRise active={active} delay={0.58} className={className}>
      <IdentityLabel label={engineer.label} tagline={engineer.tagline} side="engineer" />
    </HeroRise>
  );
}
