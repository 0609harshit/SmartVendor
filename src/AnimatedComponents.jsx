import { useEffect, useState } from 'react'
import { motion, useReducedMotion, animate } from 'framer-motion'
import { variants, timing, ease } from './motion'

// Helper to filter out known non-DOM / MUI layout props before spreading
const NON_DOM_PROPS = new Set([
  'alignItems',
  'justifyContent',
  'flexWrap',
  'flexDirection',
  'InputProps',
  'slotProps',
  'spacing',
  'direction',
  'sx',
  'item',
  'container',
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
  'size',
])

function filterDomProps(props) {
  if (!props) return {}
  const clean = {}
  for (const key of Object.keys(props)) {
    if (!NON_DOM_PROPS.has(key)) {
      clean[key] = props[key]
    }
  }
  return clean
}

/**
 * AnimatedSection - Section wrapper with viewport-triggered entrance animation.
 * Features once: true to prevent re-triggering on repeated scrolling.
 */
export function AnimatedSection({
  children,
  delay = 0,
  variant = 'fadeUp',
  className = '',
  style = {},
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()
  const selectedVariant = variants[variant] || variants.fadeUp
  const domProps = filterDomProps(props)

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style} {...domProps}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={{
        hidden: selectedVariant.hidden,
        visible: {
          ...selectedVariant.visible,
          transition: {
            ...selectedVariant.visible.transition,
            delay,
          },
        },
      }}
      className={className}
      style={style}
      {...domProps}
    >
      {children}
    </motion.div>
  )
}

/**
 * StaggerGroup - Container for cascading child elements
 */
export function StaggerGroup({
  children,
  delay = 0,
  stagger = 0.06,
  className = '',
  style = {},
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()
  const domProps = filterDomProps(props)

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style} {...domProps}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
        exit: {
          opacity: 0,
          transition: { staggerChildren: stagger / 2, staggerDirection: -1 },
        },
      }}
      className={className}
      style={style}
      {...domProps}
    >
      {children}
    </motion.div>
  )
}

/**
 * StaggerItem - Item rendered inside a StaggerGroup
 */
export function StaggerItem({
  children,
  className = '',
  style = {},
  variant = 'staggerChild',
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()
  const itemVariant = variants[variant] || variants.staggerChild
  const domProps = filterDomProps(props)

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style} {...domProps}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      variants={itemVariant}
      className={className}
      style={style}
      {...domProps}
    >
      {children}
    </motion.div>
  )
}

/**
 * PageTransition - Route-level transition wrapper
 */
export function PageTransition({
  children,
  className = '',
  style = {},
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()
  const domProps = filterDomProps(props)

  if (shouldReduceMotion) {
    return (
      <div className={`page-transition-wrapper ${className}`} style={style} {...domProps}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={variants.pageTransition}
      className={`page-transition-wrapper ${className}`}
      style={{ width: '100%', ...style }}
      {...domProps}
    >
      {children}
    </motion.div>
  )
}

/**
 * AnimatedCounter - Smooth numerical count-up animation
 * Supports prefixes (e.g. '$', '₹'), suffixes ('%', 'k', '+'), and decimals
 */
export function AnimatedCounter({
  value = 0,
  prefix = '',
  suffix = '',
  duration = timing.emphasis,
  decimals = 0,
  className = '',
  formatNumbers = true,
}) {
  const shouldReduceMotion = useReducedMotion()
  const [displayValue, setDisplayValue] = useState(shouldReduceMotion ? value : 0)

  useEffect(() => {
    if (shouldReduceMotion) {
      return
    }

    const controls = animate(0, value, {
      duration,
      ease: ease.out,
      onUpdate: (latest) => {
        setDisplayValue(latest)
      },
    })

    return () => controls.stop()
  }, [value, duration, shouldReduceMotion])

  const targetValue = shouldReduceMotion ? value : displayValue

  const formatted = decimals > 0
    ? targetValue.toFixed(decimals)
    : Math.round(targetValue)

  const finalString = formatNumbers && !decimals
    ? Number(formatted).toLocaleString()
    : formatted

  return (
    <span className={`counter-number ${className}`} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {prefix}
      {finalString}
      {suffix}
    </span>
  )
}

/**
 * AnimatedProgressBar - Visual progress indicator with ease-out expansion
 */
export function AnimatedProgressBar({
  value = 0,
  max = 100,
  height = 8,
  color = '#6366f1',
  backgroundColor = 'rgba(255, 255, 255, 0.08)',
  borderRadius = 9999,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion()
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div
      className={`animated-progress-track ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        height,
        backgroundColor,
        borderRadius,
        overflow: 'hidden',
      }}
    >
      <motion.div
        className="animated-progress-fill"
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{
          duration: shouldReduceMotion ? 0 : timing.emphasis,
          ease: ease.out,
        }}
        style={{
          height: '100%',
          backgroundColor: color,
          borderRadius,
        }}
      />
    </div>
  )
}
