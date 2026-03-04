/**
 * Navbar.jsx
 * ─────────────────────────────────────────────────────────────
 * Sticky top navigation with:
 *  - Logo (profile image)
 *  - Desktop nav links with active-section highlight
 *  - Subscribe CTA button
 *  - Animated hamburger for mobile
 *  - Mobile slide-down menu
 */

import { useNavbar } from '@/hooks/useNavbar';
import clsx from 'clsx';
import profileImg from '@/assets/images/profile.jpg';

const NAV_LINKS = [
  { href: '#home',       label: 'Home' },
  { href: '#videos',     label: 'Videos' },
  { href: '#categories', label: 'Categories' },
  { href: '#about',      label: 'About' },
  { href: '#contact',    label: 'Contact' },
];

const YT_SUBSCRIBE_URL = 'https://www.youtube.com/@genius_7606?sub_confirmation=1';

export function Navbar() {
  const { scrolled, activeSection, menuOpen, toggleMenu, closeMenu } = useNavbar();

  return (
    <header
      id="navbar"
      role="banner"
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 h-[70px]',
        'transition-all duration-300',
        'backdrop-blur-xl -webkit-backdrop-filter: blur(16px)',
        scrolled
          ? 'bg-bg/95 border-b border-border shadow-[0_2px_20px_rgba(0,0,0,0.4)]'
          : 'bg-bg/80 border-b border-transparent',
      )}
    >
      <div className="section-container h-full flex items-center justify-between gap-6">

        {/* ── Logo ─────────────────────────────────────────── */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-xl font-extrabold text-white shrink-0 focus-visible:outline-accent"
          aria-label="Genius 7606 — go to home"
          onClick={closeMenu}
        >
          <img
            src={profileImg}
            alt="Genius 7606 logo"
            width={40}
            height={40}
            className="w-10 h-10 rounded-xl object-cover shadow-[0_2px_12px_rgba(56,189,248,0.35)]"
          />
          <span>
            Genius <span className="text-accent">7606</span>
          </span>
        </a>

        {/* ── Desktop nav ───────────────────────────────────── */}
        <nav
          className="hidden md:flex items-center gap-1 flex-1 justify-center"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map(({ href, label }) => {
            const sectionId = href.replace('#', '');
            const isActive  = activeSection === sectionId;
            return (
              <a
                key={href}
                href={href}
                className={clsx(
                  'px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'text-white bg-white/8'
                    : 'text-muted hover:text-white hover:bg-white/5',
                )}
                aria-current={isActive ? 'page' : undefined}
              >
                {label}
              </a>
            );
          })}
        </nav>

        {/* ── Subscribe CTA ─────────────────────────────────── */}
        <div className="hidden md:block shrink-0">
          <a
            href={YT_SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm py-2 px-5"
            aria-label="Subscribe to Genius 7606 on YouTube"
          >
            <YoutubeIcon />
            Subscribe
          </a>
        </div>

        {/* ── Hamburger ─────────────────────────────────────── */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] p-1 bg-transparent border-none cursor-pointer"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span className={clsx(
            'block w-6 h-0.5 bg-white rounded transition-transform duration-300',
            menuOpen && 'translate-y-[7px] rotate-45',
          )} />
          <span className={clsx(
            'block w-6 h-0.5 bg-white rounded transition-opacity duration-300',
            menuOpen && 'opacity-0',
          )} />
          <span className={clsx(
            'block w-6 h-0.5 bg-white rounded transition-transform duration-300',
            menuOpen && '-translate-y-[7px] -rotate-45',
          )} />
        </button>
      </div>

      {/* ── Mobile menu ───────────────────────────────────── */}
      <nav
        className={clsx(
          'md:hidden flex flex-col bg-bg/98 border-t border-border',
          'transition-all duration-300 overflow-hidden',
          menuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0',
        )}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            onClick={closeMenu}
            className="px-6 py-3.5 text-base font-medium text-muted hover:text-accent transition-colors"
          >
            {label}
          </a>
        ))}
        <div className="px-6 py-4">
          <a
            href={YT_SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full justify-center"
            onClick={closeMenu}
          >
            <YoutubeIcon />
            Subscribe on YouTube
          </a>
        </div>
      </nav>
    </header>
  );
}

/* ── Inline icon components ─────────────────────────────────── */
function YoutubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M10 15l5.19-3L10 9v6zm11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9C2.07 14.13 2 13.44 2 12.84L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
    </svg>
  );
}
