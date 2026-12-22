import { ButtonLink } from '@/components/common/Button';
import { profile } from '@/data/profile';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export function NotFound() {
  useDocumentMeta({
    title: `Page not found | ${profile.fullName}`,
    description: 'The page you were looking for does not exist. The rest of the portfolio is still available.',
    path: '/404',
  });

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-5 pb-24 pt-32 sm:px-8">
      <p className="tech-label text-accent">Error 404</p>
      <h1 className="display-section mt-5 text-5xl text-soft sm:text-7xl">SIGNAL LOST.</h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
        The page you were looking for does not exist, or it has moved. Everything else is still where you left it.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <ButtonLink to="/">Back to home</ButtonLink>
        <ButtonLink to="/#work" variant="secondary">
          Browse the work
        </ButtonLink>
      </div>
    </section>
  );
}
