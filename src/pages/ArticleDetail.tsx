import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ButtonLink, TechTag } from '@/components/common/Button';
import { ArticleStatusBadge } from '@/components/common/StatusBadge';
import { articles, getArticle } from '@/data/articles';
import { profile } from '@/data/profile';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { NotFound } from '@/pages/NotFound';

export function ArticleDetail() {
  const { slug = '' } = useParams();
  const article = getArticle(slug);

  useDocumentMeta({
    title: article ? `${article.title} | ${profile.writing.publication}` : `Not found | ${profile.fullName}`,
    description: article ? article.subtitle : 'The requested piece could not be found.',
    path: `/writing/${slug}`,
  });

  if (!article) return <NotFound />;

  const currentIndex = articles.findIndex((candidate) => candidate.slug === article.slug);
  const next = articles[(currentIndex + 1) % articles.length];
  const hasBody = Array.isArray(article.body) && article.body.length > 0;

  return (
    <article className="mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-8">
      <Link
        to="/#writing"
        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to writing
      </Link>

      <header className="mt-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="tech-label text-accent">{profile.writing.publication}</span>
          <ArticleStatusBadge status={article.status} />
        </div>

        <h1 className="display-section mt-5 text-4xl text-soft sm:text-6xl">{article.title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft/85">{article.subtitle}</p>

        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          {profile.writing.byline} · {article.category}
          {article.publishedAt ? ` · ${article.publishedAt}` : ' · not published'}
          {article.readingTimeMinutes ? ` · ${article.readingTimeMinutes} min read` : ''}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {article.themes.map((theme) => (
            <TechTag key={theme}>{theme}</TechTag>
          ))}
        </div>
      </header>

      {article.status === 'external' && article.externalUrl ? (
        <div className="panel corner-ticks mt-12 p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-muted">
            This piece is published elsewhere. It opens on the original site.
          </p>
          <ButtonLink to={article.externalUrl} className="mt-6">
            Read on the original site
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </ButtonLink>
        </div>
      ) : null}

      {hasBody ? (
        <div className="mt-14 max-w-3xl space-y-6">
          {article.body?.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-base leading-relaxed text-soft/85">
              {paragraph}
            </p>
          ))}
        </div>
      ) : null}

      {!hasBody && article.status !== 'external' ? (
        <section className="mt-12">
          <div className="panel corner-ticks p-6 sm:p-8">
            <p className="tech-label text-accent">Outline</p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
              This essay is not written yet. What follows is the planned structure, published here so the argument
              can be judged before the prose exists.
            </p>
            <ol className="mt-8 space-y-4">
              {article.outline.map((item, index) => (
                <li key={item} className="flex gap-4 text-base leading-relaxed text-soft/85">
                  <span className="tech-label text-accent">{String(index + 1).padStart(2, '0')}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>

          <p className="mt-8 text-sm leading-relaxed text-muted">{article.excerpt}</p>
        </section>
      ) : null}

      <nav
        aria-label="Article navigation"
        className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-soft/10 pt-8"
      >
        <Link
          to="/#writing"
          className="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
        >
          All writing
        </Link>
        <Link
          to={`/writing/${next.slug}`}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent transition-colors hover:text-soft"
        >
          Next: {next.title}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </nav>
    </article>
  );
}
