import { SectionHeader } from '@/components/common/Reveal';
import { ProjectExplorer } from '@/features/project-explorer/ProjectExplorer';
import { projects } from '@/data/projects';

export function Projects() {
  return (
    <section id="work" className="relative border-b border-soft/10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="03"
          eyebrow="Work"
          title="THE WORKSHOP."
          description="Projects at every stage, from concept to deployed. Each case study separates what exists from what is proposed, because a portfolio that blurs the two is not worth much."
        />
        <ProjectExplorer projects={projects} />
      </div>
    </section>
  );
}
