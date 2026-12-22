import { profile } from '@/data/profile';
import { HeroRise } from './HeroRise';
import { IdentityLabel } from './IdentityLabel';

export function CreatorIdentity({ active, className }: { active: boolean; className?: string }) {
  const { creator } = profile.identity;

  return (
    <HeroRise active={active} delay={0.5} className={className}>
      <IdentityLabel label={creator.label} tagline={creator.tagline} side="creator" />
    </HeroRise>
  );
}
