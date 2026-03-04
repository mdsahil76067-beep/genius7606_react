/**
 * RevealOnScroll.jsx
 * Wraps children with a Framer Motion fade-up reveal
 * that triggers when the element scrolls into view.
 */

import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';

const variants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

/**
 * @param {{ children: React.ReactNode, delay?: number, className?: string }} props
 */
export function RevealOnScroll({ children, delay = 0, className = '' }) {
  const [ref, isInView] = useInView();

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
