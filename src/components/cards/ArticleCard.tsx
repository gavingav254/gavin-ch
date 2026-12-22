import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArticleStatusBadge } from '@/components/common/StatusBadge';
import { TechTag } from '@/components/common/Button';
import type { Article } from '@/types';

export function ArticleCard({ article }: { article: Article }) {
  const isExternal = article.status === 'external' && Boolean(article.externalUrl);

  const meta = (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="tech-label">{article.category}</span>
        <ArticleStatusBadge status={article.status} />
      </div>

      <h3 className="mt-5 font-display text-xl leading-snug text-soft transition-colors group-hover:text-accent sm:text-2xl">
        {article.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{article.subtitle}</p>
      <p className="mt-4 text-sm leading-relaxed text-soft/80">{article.excerpt}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {article.themes.map((theme) => (
          <TechTag key={theme}>{theme}</TechTag>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-soft/10 pt-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          {article.publishedAt ? article.publishedAt : 'Not published'}
          {article.readingTimeMinutes ? ` · ${article.readingTimeMinutes} min read` : ''}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          {isExternal ? 'Read elsewhere' : article.body ? 'Read' : 'Outline'}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </>
  );

  const className =
    'panel group block h-full p-6 transition-colors hover:border-accent/60 focus-visible:border-accent';

  if (isExternal) {
    return (
      <a href={article.externalUrl} target="_blank" rel="noreferrer noopener" className={className}>
        {meta}
      </a>
    );
  }

  return (
    <Link to={`/writing/${article.slug}`} className={className}>
      {meta}
    </Link>
  );
}
