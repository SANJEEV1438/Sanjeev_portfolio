import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ArrowLeft, Sun, Moon } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface NavLinkItem {
  label: string;
  href: string;
}

const PROFESSIONAL_NAV: NavLinkItem[] = [
  { label: 'Home', href: '#pro-home' },
  { label: 'About', href: '#pro-about' },
  { label: 'Projects', href: '#pro-projects' },
  { label: 'Skills', href: '#pro-skills' },
  { label: 'Experience', href: '#pro-experience' },
  { label: 'Achievements', href: '#pro-achievements' },
  { label: 'Contact', href: '#pro-contact' },
];

const CREATIVE_NAV: NavLinkItem[] = [
  { label: 'Studio Home', href: '#studio-home' },
  { label: 'Showreel', href: '#studio-showreel' },
  { label: 'Video Portfolio', href: '#studio-video-portfolio' },
  { label: 'Thumbnails', href: '#studio-thumbnails' },
  { label: 'Contact', href: '#studio-contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isProfessional = pathname.startsWith('/professional');
  const isCreative = pathname.startsWith('/creative');
  const isProjectDetail = pathname.startsWith('/professional/projects/');

  const sectionLinks = isProfessional ? PROFESSIONAL_NAV : isCreative ? CREATIVE_NAV : [];

  const handleAnchorClick = (href: string) => {
    setMobileOpen(false);
    if (isProjectDetail) {
      window.location.href = `/professional${href}`;
      return;
    }
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-borderline bg-canvas/90 backdrop-blur-md">
      <div className="editorial-container flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        {/* Brand / Return to Main Landing */}
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="group flex items-center gap-2 font-display text-base font-bold tracking-tightest text-charcoal sm:text-lg"
            aria-label="SANJEEV S. Main Landing Page"
          >
            {(isProfessional || isCreative) && (
              <ArrowLeft className="h-4 w-4 text-muted transition-transform duration-300 group-hover:-translate-x-1 group-hover:text-electric" />
            )}
            <span>SANJEEV S.</span>
          </Link>

          {isProfessional && (
            <span className="hidden rounded-full border border-borderline bg-warm px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal sm:inline-block">
              Professional
            </span>
          )}
          {isCreative && (
            <span className="hidden rounded-full border border-electric/20 bg-softblue/25 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-electric sm:inline-block">
              Creative Studio
            </span>
          )}
        </div>

        {/* Desktop Section Links */}
        {sectionLinks.length > 0 ? (
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Section navigation">
            {sectionLinks.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleAnchorClick(item.href)}
                className="text-xs font-medium uppercase tracking-wider text-muted transition-colors hover:text-charcoal"
              >
                {item.label}
              </button>
            ))}
          </nav>
        ) : (
          <nav className="hidden items-center gap-6 sm:flex" aria-label="Primary portfolio sections">
            <Link
              to="/professional"
              className="text-xs font-semibold uppercase tracking-wider text-muted transition-colors hover:text-electric"
            >
              Professional
            </Link>
            <Link
              to="/creative"
              className="text-xs font-semibold uppercase tracking-wider text-muted transition-colors hover:text-electric"
            >
              Creative Studio
            </Link>
          </nav>
        )}

        {/* Cross-Navigation CTA, Theme Switcher & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {isProfessional && (
            <Link
              to="/creative"
              className="hidden items-center gap-1.5 rounded-full border border-borderline bg-warm px-3.5 py-1.5 text-xs font-semibold text-charcoal transition-all hover:border-electric hover:text-electric sm:inline-flex"
            >
              <span>Creative Studio</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
          {isCreative && (
            <Link
              to="/professional"
              className="hidden items-center gap-1.5 rounded-full border border-borderline bg-warm px-3.5 py-1.5 text-xs font-semibold text-charcoal transition-all hover:border-electric hover:text-electric sm:inline-flex"
            >
              <span>Professional</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-borderline bg-warm/70 text-charcoal transition-all duration-300 hover:border-electric hover:text-electric"
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-borderline text-charcoal transition-colors hover:border-charcoal lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-borderline bg-canvas lg:hidden"
          >
            <div className="editorial-container flex flex-col gap-3 py-5">
              {(isProfessional || isCreative) && (
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-1.5 text-sm font-semibold text-electric"
                >
                  <span>Return to Main Landing</span>
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              )}

              {sectionLinks.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleAnchorClick(item.href)}
                  className="py-1.5 text-left text-sm font-medium text-charcoal hover:text-electric"
                >
                  {item.label}
                </button>
              ))}

              <div className="mt-2 flex flex-wrap gap-2 border-t border-borderline pt-3">
                {!isProfessional && (
                  <Link
                    to="/professional"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-1 rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-canvas"
                  >
                    Professional Portfolio <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
                {!isCreative && (
                  <Link
                    to="/creative"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-1 rounded-full bg-electric px-4 py-2 text-xs font-semibold text-white"
                  >
                    Creative Studio <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
