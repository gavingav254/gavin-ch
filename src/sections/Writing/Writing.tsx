import { SectionHeader, Reveal } from '@/components/common/Reveal';
import { ArticleCard } from '@/components/cards/ArticleCard';
import { TechTag } from '@/components/common/Button';
import { articles } from '@/data/articles';
import { profile } from '@/data/profile';

export function Writing() {
  const { writing } = profile;
  const publishedCount = articles.filter((article) => article.status === 'published').length;

  return (
    <section id="writing" className="relative border-b border-soft/10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          eyebrow="Writing"
          title="MENTALIST."
          description="A publication on what it means to be human in a technological world: psychology, behaviour, relationships, philosophy of mind and the way people meet intelligent systems."
        />

        <Reveal className="mt-12">
          <div className="panel corner-ticks grid gap-8 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="tech-label">{writing.publication}</p>
              <h3 className="display-section mt-4 text-3xl text-soft sm:text-5xl">{writing.title}</h3>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">
                By {writing.byline}
              </p>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">{writing.note}</p>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-soft/10 lg:pl-8">
              <p className="tech-label">Themes</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {writing.themes.map((theme) => (
                  <TechTag key={theme}>{theme}</TechTag>
                ))}
              </div>
              <p className="mt-6 border-t border-soft/10 pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {publishedCount} published · {articles.length - publishedCount} planned
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="tech-label">Planned essays</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Outlines, not finished pieces
            </p>
          </div>

          <ul className="mt-6 grid gap-6 lg:grid-cols-2">
            {articles.map((article) => (
              <li key={article.slug}>
                <ArticleCard article={article} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
