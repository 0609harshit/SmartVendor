import { IconButton, Tooltip } from '@mui/material'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useThemeMode } from '../context/ThemeContext'
import { timing, ease } from '../motion'

export function ThemeToggle({ size = 'medium', sx = {} }) {
  const { mode, isDark, toggleTheme } = useThemeMode()

  return (
    <Tooltip
      title={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
      arrow
      placement="bottom"
    >
      <IconButton
        onClick={toggleTheme}
        size={size}
        aria-label="Toggle light and dark theme"
        sx={{
          color: 'text.secondary',
          borderRadius: '10px',
          border: '1px solid',
          borderColor: 'divider',
          backgroundColor: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)',
          transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
          '&:hover': {
            color: 'text.primary',
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
            borderColor: 'primary.main',
          },
          overflow: 'hidden',
          position: 'relative',
          width: size === 'small' ? 34 : 38,
          height: size === 'small' ? 34 : 38,
          ...sx,
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mode}
            initial={{ opacity: 0, rotate: isDark ? -45 : 45, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: isDark ? 45 : -45, scale: 0.7 }}
            transition={{ duration: timing.fast, ease: ease.out }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {isDark ? (
              <Sun size={18} color="#fbbf24" />
            ) : (
              <Moon size={18} color="#6366f1" />
            )}
          </motion.div>
        </AnimatePresence>
      </IconButton>
    </Tooltip>
  )
}

export default ThemeToggle
