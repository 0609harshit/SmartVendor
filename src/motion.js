// Motion token system for Smart Vendor
// Centralized timing, easings, variants, and interactive presets

export const timing = {
  instant: 0.1,
  fast: 0.2,
  standard: 0.35,
  emphasis: 0.55,
  slow: 0.8,
}

export const ease = {
  out: [0.16, 1, 0.3, 1], // easeOutExpo-like smooth decel
  inOut: [0.65, 0, 0.35, 1],
  spring: { type: 'spring', stiffness: 320, damping: 28 },
  quickSpring: { type: 'spring', stiffness: 450, damping: 24 },
  gentleSpring: { type: 'spring', stiffness: 200, damping: 22 },
  bounce: { type: 'spring', stiffness: 600, damping: 15 },
}

export const variants = {
  fadeUp: {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: timing.standard, ease: ease.out },
    },
    exit: {
      opacity: 0,
      y: -10,
      transition: { duration: timing.fast, ease: ease.inOut },
    },
  },
  fadeOnly: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: timing.standard, ease: ease.out },
    },
    exit: {
      opacity: 0,
      transition: { duration: timing.fast, ease: ease.inOut },
    },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: timing.standard, ease: ease.out },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: timing.fast, ease: ease.inOut },
    },
  },
  slideRight: {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: timing.standard, ease: ease.out },
    },
    exit: {
      opacity: 0,
      x: 20,
      transition: { duration: timing.fast, ease: ease.inOut },
    },
  },
  slideLeft: {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: timing.standard, ease: ease.out },
    },
    exit: {
      opacity: 0,
      x: -20,
      transition: { duration: timing.fast, ease: ease.inOut },
    },
  },
  staggerContainer: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.02,
      },
    },
    exit: {
      opacity: 0,
      transition: { staggerChildren: 0.03, staggerDirection: -1 },
    },
  },
  staggerChild: {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: timing.standard, ease: ease.out },
    },
  },
  pageTransition: {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: timing.standard,
        ease: ease.out,
        when: 'beforeChildren',
      },
    },
    exit: {
      opacity: 0,
      y: -8,
      transition: { duration: timing.fast, ease: ease.inOut },
    },
  },
}

export const hover = {
  card: {
    y: -3,
    transition: { duration: timing.fast, ease: ease.out },
  },
  button: {
    scale: 1.02,
    transition: { duration: timing.fast, ease: ease.out },
  },
  action: {
    scale: 1.06,
    y: -2,
    transition: { duration: timing.fast, ease: ease.out },
  },
  subtle: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    transition: { duration: timing.fast },
  },
}

export const tap = {
  card: {
    scale: 0.99,
    transition: { duration: timing.instant },
  },
  button: {
    scale: 0.97,
    transition: { duration: timing.instant },
  },
  action: {
    scale: 0.94,
    transition: { duration: timing.instant },
  },
}

export const cssTransition = {
  fast: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
  standard: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
  transformOnly: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
  opacityOnly: 'opacity 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
}
