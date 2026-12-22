import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { navigation, profile } from '@/data/profile';
import { useSectionNavigation } from '@/features/navigation/useSectionNavigation';
import { GitHubIcon, LinkedInIcon } from '@/components/common/BrandIcons';

export function Footer() {
  const { goToSection } = useSectionNavigation();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-soft/10 bg-obsidian">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-sm tracking-[0.24em] text-soft">
              GAVIN<span className="text-accent">.CH</span>
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">{profile.coreStatement}</p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              No analytics. No cookies. Preferences stay in this browser.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="tech-label">Navigate</h2>
            <ul className="mt-4 space-y-2">
              {navigation.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => goToSection(item.id)}
                    className="font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="tech-label">Connect</h2>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
                >
                  Email
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profile.github.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  {profile.github.handle}
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  {profile.linkedin.label}
                </a>
              </li>
              <li>
                <Link
                  to="/work/errands-service"
                  className="font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
                >
                  Live project
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-soft/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            &copy; {year} {profile.fullName}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            Built with React, TypeScript, Three.js &amp; GSAP
          </p>
        </div>
      </div>
    </footer>
  );
}
