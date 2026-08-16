/**
 * Smart Vendor — Reusable Animated Components
 *
 * Provides viewport-triggered section reveals, stagger containers,
 * animated number counters, and a smooth page-transition wrapper.
 *
 * All animation tokens come from motion.js.
 */
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  staggerChild,
  pageTransition,
  timing,
  ease,
} from './motion';

/* ------------------------------------------------------------------ */
/*  AnimatedSection                                                    */
/*  Fades + slides up when scrolled into view. Use once per section.   */
/* ------------------------------------------------------------------ */
export function AnimatedSection({ children, delay = 0, className, style }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.12, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: timing.standard,
            ease: ease.out,
            delay,
          },
        },
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  StaggerGroup                                                       */
/*  Staggers children when scrolled into view.                         */
/* ------------------------------------------------------------------ */
export function StaggerGroup({
  children,
  staggerDelay = 0.06,
  delay = 0,
  className,
  style,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: { opacity: 1 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: delay,
          },
        },
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, style }) {
  return (
    <motion.div variants={staggerChild} className={className} style={style}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  PageTransition                                                     */
/*  Wrap page content for smooth route transitions.                    */
/* ------------------------------------------------------------------ */
export function PageTransition({ children, className }) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={pageTransition}
      className={className}
      style={{ width: '100%' }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  AnimatedCounter                                                    */
/*  Counts from 0 to `value` when scrolled into view.                  */
/*  Supports formatted output via `formatter` prop.                    */
/* ------------------------------------------------------------------ */
export function AnimatedCounter({
  value,
  duration = 1.2,
  formatter,
  style,
  className,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);
  const animRef = useRef(null);

  useEffect(() => {
    if (!isInView) return;
    const start = performance.now();
    const numValue = typeof value === 'number' ? value : parseFloat(value) || 0;

    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(eased * numValue);

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        setDisplay(numValue);
      }
    };

    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isInView, value, duration]);

  const formatted = formatter ? formatter(display) : Math.round(display);

  return (
    <span ref={ref} className={className} style={style}>
      {formatted}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  AnimatedProgressBar                                                */
/*  Smoothly grows a progress bar from 0 to `value`%.                  */
/* ------------------------------------------------------------------ */
export function AnimatedProgressBar({
  value,
  color = '#4f46e5',
  bgColor = '#e2e8f0',
  height = 8,
  borderRadius = 4,
  delay = 0,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div
      ref={ref}
      style={{
        width: '100%',
        height,
        borderRadius,
        backgroundColor: bgColor,
        overflow: 'hidden',
      }}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={isInView ? { width: `${Math.min(value, 100)}%` } : { width: 0 }}
        transition={{
          duration: 0.8,
          ease: ease.out,
          delay,
        }}
        style={{
          height: '100%',
          borderRadius,
          backgroundColor: color,
        }}
      />
    </div>
  );
}
