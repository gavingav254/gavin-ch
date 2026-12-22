import { ArrowUpRight } from 'lucide-react';
import { SectionHeader, Reveal } from '@/components/common/Reveal';
import { ContactForm } from '@/components/forms/ContactForm';
import { GitHubIcon, LinkedInIcon } from '@/components/common/BrandIcons';
import { profile } from '@/data/profile';

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="06"
          eyebrow="Contact"
          title={profile.contact.headline}
          description={profile.contact.supporting}
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="space-y-8">
              <div className="panel p-6 sm:p-8">
                <p className="tech-label">Direct</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-4 block break-words font-display text-xl text-soft underline decoration-soft/25 transition-colors hover:text-accent sm:text-2xl"
                >
                  {profile.email}
                </a>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Email is the most reliable route. The form delivers to the same inbox through a server-side handler.
                </p>
              </div>

              <div className="panel p-6 sm:p-8">
                <p className="tech-label">Elsewhere</p>
                <ul className="mt-5 space-y-4">
                  <li>
                    <a
                      href={profile.github.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-center justify-between gap-3 text-sm text-soft transition-colors hover:text-accent"
                    >
                      <span className="inline-flex items-center gap-3">
                        <GitHubIcon className="h-4 w-4 text-muted transition-colors group-hover:text-accent" />
                        {profile.github.label}
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                          {profile.github.handle}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={profile.linkedin.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-center justify-between gap-3 text-sm text-soft transition-colors hover:text-accent"
                    >
                      <span className="inline-flex items-center gap-3">
                        <LinkedInIcon className="h-4 w-4 text-muted transition-colors group-hover:text-accent" />
                        {profile.linkedin.label}
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                          {profile.linkedin.handle}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="panel p-6 sm:p-8">
                <p className="tech-label">What to include</p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                  <li>What you are building or exploring.</li>
                  <li>What kind of collaboration you have in mind.</li>
                  <li>Any timeline worth knowing about.</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
