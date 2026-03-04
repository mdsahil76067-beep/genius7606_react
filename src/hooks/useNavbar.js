/**
 * useNavbar.js
 * ─────────────────────────────────────────────────────────────
 * Tracks scroll position and returns whether the navbar should
 * display its "scrolled" (opaque) state.
 * Also tracks which section is currently in view to highlight
 * the correct nav link.
 */

import { useState, useEffect } from 'react';

const SECTIONS = ['home', 'videos', 'categories', 'about', 'contact'];

export function useNavbar() {
  const [scrolled,       setScrolled]       = useState(false);
  const [activeSection,  setActiveSection]  = useState('home');
  const [menuOpen,       setMenuOpen]       = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Determine which section is in view
      let current = 'home';
      SECTIONS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          current = id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run once on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const toggleMenu  = () => setMenuOpen((prev) => !prev);
  const closeMenu   = () => setMenuOpen(false);

  return { scrolled, activeSection, menuOpen, toggleMenu, closeMenu };
}
