/**
 * App.jsx
 * ─────────────────────────────────────────────────────────────
 * Root component. Renders:
 *  - Skip-to-content link (accessibility)
 *  - Navbar (always visible)
 *  - Main page content (Home)
 *  - Footer
 */

import { Navbar } from '@/components/Navbar/Navbar';
import { Footer } from '@/components/Footer/Footer';
import { Home }   from '@/pages/Home';

export default function App() {
  return (
    <>
      {/* Skip to main content — keyboard / screen-reader accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4
                   focus:z-[9999] focus:px-4 focus:py-2 focus:bg-accent focus:text-bg
                   focus:rounded-lg focus:font-semibold focus:text-sm"
      >
        Skip to main content
      </a>

      <Navbar />
      <Home />
      <Footer />
    </>
  );
}
