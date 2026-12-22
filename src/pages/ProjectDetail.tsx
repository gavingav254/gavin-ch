import { Suspense, lazy } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ButtonLink, TechTag } from '@/components/common/Button';
import { ProjectMedia } from '@/components/common/ProjectMedia';
import { ProjectStatusBadge } from '@/components/common/StatusBadge';
import { SceneFallback } from '@/scenes/SceneFallback';
import { getProject, projects } from '@/data/projects';
import { profile } from '@/data/profile';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { NotFound } from '@/pages/NotFound';

const WorkshopScene = lazy(() => import('@/scenes/WorkshopScene'));

export function ProjectDetail() {
  const { slug = '' } = useParams();
  const project = getProject(slug);

  useDocumentMeta({
    title: project ? `${project.name} | ${profile.fullName}` : `Project not found | ${profile.fullName}`,
    description: project ? project.summary : 'The requested project could not be found.',
    path: `/work/${slug}`,
  });

  if (!project) return <NotFound />;

  const currentIndex = projects.findIndex((candidate) => candidate.slug === project.slug);
  const next = projects[(currentIndex + 1) % projects.length];
  const motif = project.media[0]?.motif ?? 'assistant';

  return (
    <article className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8">
      <Link
        to="/#work"
        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to work
      </Link>

      <header className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="tech-label text-accent">{project.index}</span>
            <ProjectStatusBadge status={project.status} />
          </div>

          <h1 className="display-section mt-5 text-4xl text-soft sm:text-6xl lg:text-7xl">{project.name}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft/85">{project.tagline}</p>
          <p className="tech-label mt-6">{project.category}</p>

          <p className="mt-6 max-w-2xl border-l-2 border-accent/50 pl-4 text-sm leading-relaxed text-muted">
            {project.statusNote}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <ButtonLink to={project.liveUrl}>
                Visit live site
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            ) : null}
            {project.repoUrl ? (
              <ButtonLink to={project.repoUrl} variant="secondary">
                Source code
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            ) : null}
            {project.links?.map((link) => (
              <ButtonLink key={link.url} to={link.url} variant="ghost">
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-square w-full border border-soft/10 bg-graphite">
            <Suspense fallback={<SceneFallback variant="detail" className="absolute inset-0" />}>
              <WorkshopScene motif={motif} className="absolute inset-0" />
            </Suspense>
          </div>
          <p className="tech-label mt-3">Decorative 3D artefact. The content of this page does not depend on it.</p>
        </div>
      </header>

      {project.media.length > 0 ? (
        <section aria-label="Project media" className="mt-16">
          <div className="grid gap-6 sm:grid-cols-2">
            {project.media.map((media) => (
              <ProjectMedia key={media.caption} media={media} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-16 grid gap-6 lg:grid-cols-2">
        <div className="panel p-6 sm:p-7">
          <h2 className="tech-label">Problem</h2>
          <p className="mt-4 text-base leading-relaxed text-soft/85">{project.problem}</p>
        </div>
        <div className="panel p-6 sm:p-7">
          <h2 className="tech-label">Proposed solution</h2>
          <p className="mt-4 text-base leading-relaxed text-soft/85">{project.solution}</p>
        </div>
      </section>

      <section className="mt-16 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="tech-label text-accent">What exists today</h2>
          {project.implemented.length > 0 ? (
            <ul className="mt-5 space-y-3">
              {project.implemented.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-soft/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Nothing is built yet. Everything described on this page is proposed.
            </p>
          )}
        </div>

        <div>
          <h2 className="tech-label">What is proposed</h2>
          {project.proposed.length > 0 ? (
            <ul className="mt-5 space-y-3">
              {project.proposed.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full border border-soft/40"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-5 text-sm leading-relaxed text-muted">Nothing is queued beyond the current build.</p>
          )}
        </div>
      </section>

      <section className="mt-16 grid gap-10 border-t border-soft/10 pt-12 lg:grid-cols-2">
        <div>
          <h2 className="tech-label">Technology</h2>
          {project.stack.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((technology) => (
                <TechTag key={technology}>{technology}</TechTag>
              ))}
            </div>
          ) : (
            <p className="mt-5 text-sm leading-relaxed text-muted">
              No stack has been committed to yet. That decision comes after the concept is tested.
            </p>
          )}
        </div>

        {project.architecture ? (
          <div>
            <h2 className="tech-label">Architecture</h2>
            <ol className="mt-5 space-y-3">
              {project.architecture.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="tech-label text-accent">0{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </section>

      <section className="mt-20 max-w-3xl">
        <h2 className="display-section text-3xl text-soft sm:text-4xl">Case study</h2>
        <div className="mt-10 space-y-12">
          {project.caseStudy.map((section) => (
            <div key={section.heading}>
              <h3 className="font-display text-2xl text-soft">{section.heading}</h3>
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="mt-4 text-base leading-relaxed text-soft/85">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <nav
        aria-label="Project navigation"
        className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-soft/10 pt-8"
      >
        <Link
          to="/#work"
          className="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
        >
          All projects
        </Link>
        <Link
          to={`/work/${next.slug}`}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent transition-colors hover:text-soft"
        >
          Next: {next.name}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </nav>
    </article>
  );
}
