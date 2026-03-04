/**
 * useInView.js
 * ─────────────────────────────────────────────────────────────
 * Returns a [ref, isInView] pair. When the ref'd element enters
 * the viewport, isInView flips to true (and stays true — for
 * scroll-reveal "play once" behaviour).
 *
 * Usage:
 *   const [ref, isInView] = useInView({ threshold: 0.1 });
 *   <div ref={ref} className={isInView ? 'visible' : 'hidden'} />
 */

import { useEffect, useRef, useState } from 'react';

/**
 * @param {IntersectionObserverInit} [options]
 * @param {boolean} [triggerOnce=true] - stop observing after first entry
 * @returns {[React.RefObject, boolean]}
 */
export function useInView(options = {}, triggerOnce = true) {
  const ref     = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        if (triggerOnce) observer.unobserve(element);
      }
    }, {
      threshold:   0.1,
      rootMargin: '0px 0px -40px 0px',
      ...options,
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [options, triggerOnce]);

  return [ref, isInView];
}
