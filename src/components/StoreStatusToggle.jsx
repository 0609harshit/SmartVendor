import { Box, Typography, Switch, Stack, Tooltip } from '@mui/material'
import { motion } from 'framer-motion'
import { useStoreStatus } from '../context/StoreStatusContext'
import { timing, ease } from '../motion'

export function StoreStatusToggle({ compact = false }) {
  const { isOnline, toggleStoreStatus } = useStoreStatus()

  return (
    <Tooltip
      title={isOnline ? 'Click to toggle store offline' : 'Click to re-activate store online'}
      arrow
    >
      <Box
        onClick={toggleStoreStatus}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.25,
          py: 0.5,
          px: 1.25,
          borderRadius: '24px',
          backgroundColor: isOnline
            ? 'rgba(16, 185, 129, 0.08)'
            : 'rgba(239, 68, 68, 0.08)',
          border: '1px solid',
          borderColor: isOnline
            ? 'rgba(16, 185, 129, 0.25)'
            : 'rgba(239, 68, 68, 0.25)',
          cursor: 'pointer',
          userSelect: 'none',
          transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
          '&:hover': {
            backgroundColor: isOnline
              ? 'rgba(16, 185, 129, 0.14)'
              : 'rgba(239, 68, 68, 0.14)',
            borderColor: isOnline
              ? 'rgba(16, 185, 129, 0.4)'
              : 'rgba(239, 68, 68, 0.4)',
          },
        }}
      >
        {/* Animated Status Indicator Dot */}
        <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
          <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div
              animate={{
                scale: isOnline ? [1, 1.4, 1] : 1,
                opacity: isOnline ? [0.6, 0.1, 0.6] : 0,
              }}
              transition={{
                duration: 2,
                repeat: isOnline ? Infinity : 0,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: isOnline ? '#10b981' : 'transparent',
              }}
            />
            <motion.div
              animate={{
                backgroundColor: isOnline ? '#10b981' : '#f87171',
              }}
              transition={{ duration: timing.fast, ease: ease.out }}
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
              }}
            />
          </Box>

          {/* Status Text Label */}
          {!compact && (
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                fontSize: '0.75rem',
                color: isOnline ? 'success.main' : 'error.main',
                lineHeight: 1,
                whiteSpace: 'nowrap',
                transition: 'color 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {isOnline ? 'Online' : 'Offline'}
            </Typography>
          )}
        </Stack>

        {/* MUI Switch */}
        <Switch
          checked={isOnline}
          onChange={(e) => {
            e.stopPropagation()
            toggleStoreStatus()
          }}
          size="small"
          color="success"
          aria-label="Store online or offline status switch"
          sx={{
            m: 0,
            '& .MuiSwitch-switchBase': {
              padding: '3px',
              '&.Mui-checked': {
                transform: 'translateX(16px)',
                color: '#ffffff',
                '& + .MuiSwitch-track': {
                  backgroundColor: '#10b981',
                  opacity: 1,
                },
              },
            },
            '& .MuiSwitch-thumb': {
              width: 14,
              height: 14,
            },
            '& .MuiSwitch-track': {
              borderRadius: 10,
              backgroundColor: 'rgba(239, 68, 68, 0.5)',
              opacity: 0.8,
            },
          }}
        />
      </Box>
    </Tooltip>
  )
}

export default StoreStatusToggle
