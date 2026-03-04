/**
 * Footer.jsx
 * ─────────────────────────────────────────────────────────────
 * Site-wide footer with logo, nav columns, social links,
 * and copyright.
 */

import profileImg from '@/assets/images/profile.jpg';

const YT_SUBSCRIBE = 'https://www.youtube.com/@genius_7606?sub_confirmation=1';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      className="bg-[#060d1b] border-t border-border pt-16 pb-8"
    >
      <div className="section-container">

        {/* ── Grid ──────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1.2fr] gap-10 mb-14">

          {/* Brand col */}
          <div>
            <a
              href="#home"
              className="flex items-center gap-2.5 text-xl font-extrabold text-white mb-4"
              aria-label="Genius 7606 Home"
            >
              <img
                src={profileImg}
                alt="Genius 7606 logo"
                width={40}
                height={40}
                loading="lazy"
                className="w-10 h-10 rounded-xl object-cover"
              />
              <span>Genius <span className="text-accent">7606</span></span>
            </a>
            <p className="text-sm text-muted leading-relaxed max-w-[260px]">
              Smart Facts. Fast Knowledge. Making learning exciting, accessible, and addictive
              for curious minds worldwide.
            </p>

            {/* Social links */}
            <div
              className="flex gap-2.5 mt-5"
              aria-label="Social media links"
            >
              {SOCIAL_LINKS.map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 bg-surface border border-border rounded-lg
                             flex items-center justify-center text-base
                             hover:bg-accent hover:border-accent transition-all duration-200
                             focus-visible:outline-accent"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {QUICK_LINKS.map(({ href, label }) => (
                <li key={label}>
                  <a href={href} className="text-sm text-muted hover:text-accent transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories */}
          <nav aria-label="Category links">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-5">
              Categories
            </h4>
            <ul className="flex flex-col gap-2.5">
              {CATEGORY_LINKS.map((label) => (
                <li key={label}>
                  <a href="#categories" className="text-sm text-muted hover:text-accent transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-5">
              Connect
            </h4>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="https://www.youtube.com/@genius_7606"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted hover:text-accent transition-colors"
                >
                  YouTube Channel
                </a>
              </li>
              <li><a href="#newsletter" className="text-sm text-muted hover:text-accent transition-colors">Newsletter</a></li>
              <li><a href="#contact"    className="text-sm text-muted hover:text-accent transition-colors">Collaboration</a></li>
              <li><a href="#contact"    className="text-sm text-muted hover:text-accent transition-colors">Feedback</a></li>
            </ul>

            {/* Subscribe CTA */}
            <a
              href={YT_SUBSCRIBE}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6 text-sm py-2.5 w-full justify-center"
            >
              Subscribe on YouTube
            </a>
          </div>
        </div>

        {/* ── Bottom bar ────────────────────────────────── */}
        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted">
            © {year} <span className="text-accent font-semibold">Genius 7606</span>. All rights reserved.
          </p>
          <p className="text-xs text-muted italic">
            "Smart Facts. Fast Knowledge." 🚀
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ── Data ───────────────────────────────────────────────────── */

const SOCIAL_LINKS = [
  { href: 'https://www.youtube.com/@genius_7606?sub_confirmation=1', label: 'YouTube', icon: '▶' },
  { href: 'https://instagram.com/invites/contact/?igsh=1rdr2jq4dkk3v&utm_content=nrk9wy0', label: 'Instagram', icon: '📸' },
  { href: 'https://www.facebook.com/profile.php?id=100081288320855&mibextid=ZbWKwL', label: 'Facebook', icon: '👥' },
  { href: 'mailto:mdsahil76067@gmail.com', label: 'Email', icon: '✉️' },
];

const QUICK_LINKS = [
  { href: '#home',       label: 'Home' },
  { href: '#videos',     label: 'Latest Videos' },
  { href: '#categories', label: 'Categories' },
  { href: '#about',      label: 'About Us' },
  { href: '#contact',    label: 'Contact' },
];

const CATEGORY_LINKS = [
  'Science Facts', 'History Facts', 'Space Facts',
  'Psychology Facts', 'Trending News',
];
