import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SITE_IDENTITY, SOCIAL_LINKS } from '../../data/socialLinks';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-borderline bg-warm">
      <div className="editorial-container py-14 sm:py-20">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-display text-2xl font-bold tracking-tightest text-charcoal"
            >
              {SITE_IDENTITY.brandName}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {SITE_IDENTITY.tagline}
            </p>
            <p className="mt-4 text-xs font-medium uppercase tracking-widest text-muted">
              {SITE_IDENTITY.location}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Experiences
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              <li>
                <Link to="/" className="text-charcoal transition-colors hover:text-electric">
                  Main Landing
                </Link>
              </li>
              <li>
                <Link
                  to="/professional"
                  className="text-charcoal transition-colors hover:text-electric"
                >
                  Professional Portfolio
                </Link>
              </li>
              <li>
                <Link
                  to="/creative"
                  className="text-charcoal transition-colors hover:text-electric"
                >
                  Creative Studio
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target={link.id === 'email' ? undefined : '_blank'}
                    rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="inline-flex items-center gap-1.5 text-charcoal transition-colors hover:text-electric"
                  >
                    <span>{link.label}</span>
                    {link.handle && (
                      <span className="text-xs font-normal text-muted">({link.handle})</span>
                    )}
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-borderline pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>&copy; {year} {SITE_IDENTITY.brandName} All rights reserved.</p>
          <p>Professional Engineering &amp; Creative Visual Storytelling</p>
        </div>
      </div>
    </footer>
  );
}
