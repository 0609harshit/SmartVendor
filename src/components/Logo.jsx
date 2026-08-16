import { Box, Typography, Stack } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { variants, timing, ease, hover, tap } from '../motion'

/**
 * Modern geometric Logo & Wordmark for Smart Vendor SaaS.
 * Features an intertwined geometric trade/exchange badge paired with clean typographic hierarchy.
 * Adapts dynamically to light/dark theme tokens.
 */
export function Logo({
  collapsed = false,
  hideWordmark = false,
  size = 'medium', // 'small' | 'medium' | 'large'
  subtitle = 'MERCHANT SUITE',
  onClick,
  animated = true,
}) {
  const navigate = useNavigate()

  const handleClick = (e) => {
    if (onClick) {
      onClick(e)
    } else {
      navigate('/dashboard')
    }
  }

  // Dimensions based on size prop
  const iconDimensions = {
    small: 32,
    medium: 40,
    large: 48,
  }[size] || 40

  const titleFontSize = {
    small: '0.95rem',
    medium: '1.15rem',
    large: '1.45rem',
  }[size] || '1.15rem'

  const subtitleFontSize = {
    small: '0.62rem',
    medium: '0.68rem',
    large: '0.75rem',
  }[size] || '0.68rem'

  const content = (
    <Stack
      direction="row"
      spacing={1.5}
      sx={{
        alignItems: 'center',
        cursor: 'pointer',
        userSelect: 'none',
      }}
      onClick={handleClick}
    >
      {/* Geometric SVG Icon Mark */}
      <Box
        sx={{
          width: iconDimensions,
          height: iconDimensions,
          borderRadius: size === 'large' ? '14px' : '10px',
          backgroundColor: 'primary.main',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ffffff',
          boxShadow: (theme) =>
            theme.palette.mode === 'dark'
              ? '0 4px 16px rgba(99, 102, 241, 0.35)'
              : '0 4px 12px rgba(99, 102, 241, 0.25)',
          flexShrink: 0,
          transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease',
          '&:hover': {
            transform: 'scale(1.04)',
          },
        }}
      >
        <svg
          width={iconDimensions * 0.65}
          height={iconDimensions * 0.65}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Geometric Faceted Hexagonal / Rhombus Exchange Nodes */}
          <path
            d="M12 2.5L20.5 7.5V16.5L12 21.5L3.5 16.5V7.5L12 2.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M12 2.5V12M12 12L20.5 16.5M12 12L3.5 16.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.6"
          />
          <circle cx="12" cy="12" r="2.75" fill="currentColor" />
          <path
            d="M8.5 7.5L12 5.5L15.5 7.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Box>

      {/* Wordmark (hidden when sidebar is collapsed or explicitly requested) */}
      {!collapsed && !hideWordmark && (
        <Box sx={{ minWidth: 0 }}>
          <Stack direction="row" spacing={0.6} sx={{ alignItems: 'baseline' }}>
            <Typography
              component="span"
              sx={{
                fontWeight: 800,
                fontSize: titleFontSize,
                lineHeight: 1.15,
                color: 'text.primary',
                letterSpacing: '-0.02em',
              }}
            >
              Smart
            </Typography>
            <Typography
              component="span"
              sx={{
                fontWeight: 800,
                fontSize: titleFontSize,
                lineHeight: 1.15,
                color: 'primary.main',
                letterSpacing: '-0.02em',
              }}
            >
              Vendor
            </Typography>
          </Stack>
          {subtitle && (
            <Typography
              variant="caption"
              sx={{
                display: 'block',
                color: 'text.secondary',
                fontWeight: 700,
                fontSize: subtitleFontSize,
                letterSpacing: '0.06em',
                lineHeight: 1.2,
                mt: 0.2,
                textTransform: 'uppercase',
              }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>
      )}
    </Stack>
  )

  if (animated) {
    return (
      <motion.div
        variants={variants.scaleIn}
        initial="hidden"
        animate="visible"
        whileHover={hover.button}
        whileTap={tap.button}
        transition={{ duration: timing.standard, ease: ease.out }}
        style={{ display: 'inline-block' }}
      >
        {content}
      </motion.div>
    )
  }

  return content
}

export default Logo
