/**
 * Smart Vendor — Global Motion System
 *
 * A consistent set of timing tokens, easing curves, and reusable
 * Framer Motion variants. Every animated component in the app should
 * reference these constants instead of hard-coding durations/easings.
 *
 * Speed tiers:
 *   fast     → 0.15 – 0.2s   buttons, icons, hover states, toggles
 *   standard → 0.25 – 0.35s  cards, dropdowns, tooltips, small panels
 *   emphasis → 0.4  – 0.6s   page transitions, modals, dashboard entrance
 */

/* ------------------------------------------------------------------ */
/*  Timing Tokens                                                      */
/* ------------------------------------------------------------------ */
export const timing = {
  fast: 0.15,
  standard: 0.3,
  emphasis: 0.45,
};

/* ------------------------------------------------------------------ */
/*  Easing Curves                                                      */
/* ------------------------------------------------------------------ */
export const ease = {
  // Default smooth ease-out — good for entrances
  out: [0.22, 1, 0.36, 1],
  // Smooth ease-in-out — good for transitions
  inOut: [0.65, 0, 0.35, 1],
  // Gentle spring-like overshoot — good for emphasis
  spring: { type: 'spring', stiffness: 300, damping: 30 },
  // Quick spring — good for micro-interactions
  quickSpring: { type: 'spring', stiffness: 500, damping: 35 },
};

/* ------------------------------------------------------------------ */
/*  Reusable Motion Variants                                           */
/* ------------------------------------------------------------------ */

/** Fade + slide up — most common entrance */
export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: timing.standard, ease: ease.out },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: timing.fast, ease: ease.out },
  },
};

/** Fade only — for overlays, backdrops */
export const fadeOnly = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: timing.standard, ease: ease.out },
  },
  exit: {
    opacity: 0,
    transition: { duration: timing.fast },
  },
};

/** Scale + fade — for modals, dialogs */
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: timing.standard, ease: ease.out },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 8,
    transition: { duration: timing.fast, ease: ease.out },
  },
};

/** Slide from left — for sidebar */
export const slideRight = {
  hidden: { x: -20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: timing.standard, ease: ease.out },
  },
};

/** Stagger container — wraps children that each use their own variants */
export const staggerContainer = (staggerDelay = 0.06) => ({
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.05,
    },
  },
});

/** Stagger child — used inside a stagger container */
export const staggerChild = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: timing.standard, ease: ease.out },
  },
};

/** Page transition — for route changes */
export const pageTransition = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: timing.emphasis, ease: ease.out },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: timing.fast, ease: ease.out },
  },
};

/* ------------------------------------------------------------------ */
/*  Hover / Tap presets (passed to whileHover / whileTap)              */
/* ------------------------------------------------------------------ */
export const hover = {
  /** Primary card lift */
  card: {
    y: -3,
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.08)',
    transition: { duration: timing.fast, ease: ease.out },
  },
  /** Button micro-lift */
  button: {
    y: -1,
    transition: { duration: 0.12 },
  },
  /** Quick-action icon card */
  action: {
    y: -2,
    scale: 1.02,
    transition: { duration: timing.fast, ease: ease.out },
  },
};

export const tap = {
  button: { scale: 0.98, transition: { duration: 0.08 } },
  card: { scale: 0.995, transition: { duration: 0.08 } },
};

/* ------------------------------------------------------------------ */
/*  Viewport-triggered settings                                        */
/* ------------------------------------------------------------------ */
export const viewport = {
  once: true,
  amount: 0.15,
  margin: '-40px',
};

/* ------------------------------------------------------------------ */
/*  CSS transition string helpers (for non-framer elements / sx prop)   */
/* ------------------------------------------------------------------ */
export const cssTransition = {
  fast: 'all 0.15s cubic-bezier(0.22, 1, 0.36, 1)',
  standard: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
  emphasis: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
  color: 'color 0.2s ease, background-color 0.2s ease',
};
