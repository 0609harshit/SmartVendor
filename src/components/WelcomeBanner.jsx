import { Box, Card, CardContent, Typography, Button, Stack, Chip, Avatar } from '@mui/material'
import { motion } from 'framer-motion'
import { Plus, Download, Sparkles, Store, ShieldAlert, Zap } from 'lucide-react'
import { useStoreStatus } from '../context/StoreStatusContext'
import { hover, tap } from '../motion'

export function WelcomeBanner({ vendor = {}, onAddProduct, onExportReport }) {
  const { isOnline, requestSetStatus } = useStoreStatus()
  const currentHour = new Date().getHours()
  const greeting =
    currentHour < 12
      ? 'Good morning'
      : currentHour < 18
      ? 'Good afternoon'
      : 'Good evening'

  return (
    <Card
      sx={{
        borderRadius: '20px',
        backgroundColor: 'background.paper',
        border: '1px solid',
        borderColor: isOnline ? 'divider' : 'rgba(239, 68, 68, 0.3)',
        background: (theme) =>
          theme.palette.mode === 'dark'
            ? isOnline
              ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(20, 184, 166, 0.05) 50%, rgba(19, 24, 38, 0.95) 100%)'
              : 'linear-gradient(135deg, rgba(239, 68, 68, 0.12) 0%, rgba(245, 158, 11, 0.05) 50%, rgba(19, 24, 38, 0.95) 100%)'
            : isOnline
            ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(20, 184, 166, 0.04) 50%, rgba(255, 255, 255, 0.95) 100%)'
            : 'linear-gradient(135deg, rgba(239, 68, 68, 0.08) 0%, rgba(245, 158, 11, 0.04) 50%, rgba(255, 255, 255, 0.95) 100%)',
        boxShadow: (theme) =>
          theme.palette.mode === 'dark'
            ? '0 8px 32px -4px rgba(0, 0, 0, 0.45)'
            : '0 4px 20px -2px rgba(0, 0, 0, 0.06)',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.25s ease',
      }}
    >
      {/* Subtle background glow effect */}
      <Box
        sx={{
          position: 'absolute',
          top: -60,
          right: -60,
          width: 220,
          height: 220,
          borderRadius: '50%',
          backgroundColor: isOnline
            ? 'rgba(99, 102, 241, 0.15)'
            : 'rgba(239, 68, 68, 0.15)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }}
      />

      <CardContent sx={{ p: { xs: 2.5, md: 3.5 }, '&:last-child': { pb: { xs: 2.5, md: 3.5 } } }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2.5}
          sx={{
            alignItems: { xs: 'flex-start', md: 'center' },
            justifyContent: 'space-between',
          }}
        >
          {/* Left Info Column */}
          <Stack direction="row" spacing={2.5} sx={{ alignItems: 'center' }}>
            <Avatar
              src={vendor.avatar}
              alt={vendor.name}
              sx={{
                width: 60,
                height: 60,
                border: '2px solid',
                borderColor: isOnline ? 'primary.main' : 'error.main',
                boxShadow: (theme) =>
                  theme.palette.mode === 'dark'
                    ? '0 4px 12px rgba(99, 102, 241, 0.25)'
                    : '0 2px 8px rgba(0, 0, 0, 0.1)',
              }}
            />
            <Box>
              <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', flexWrap: 'wrap', rowGap: 0.5 }}>
                <Typography
                  variant="h2"
                  sx={{
                    fontSize: { xs: '1.35rem', sm: '1.65rem' },
                    fontWeight: 800,
                    color: 'text.primary',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {greeting}, {vendor.name}
                </Typography>
                <Chip
                  icon={<Sparkles size={13} />}
                  label="PRO VENDOR"
                  size="small"
                  sx={{
                    backgroundColor: 'rgba(99, 102, 241, 0.14)',
                    color: 'primary.light',
                    fontWeight: 700,
                    fontSize: '0.7rem',
                    border: '1px solid rgba(99, 102, 241, 0.28)',
                    height: '24px',
                  }}
                />

                {/* Offline Status Badge Banner */}
                {!isOnline && (
                  <Chip
                    icon={<ShieldAlert size={13} color="#ef4444" />}
                    label="STORE OFFLINE — ORDERS PAUSED"
                    size="small"
                    sx={{
                      backgroundColor: 'rgba(239, 68, 68, 0.14)',
                      color: '#f87171',
                      fontWeight: 800,
                      fontSize: '0.68rem',
                      border: '1px solid rgba(239, 68, 68, 0.35)',
                      height: '24px',
                      letterSpacing: '0.03em',
                    }}
                  />
                )}
              </Stack>

              <Stack direction="row" spacing={1.5} sx={{ mt: 0.5, alignItems: 'center', flexWrap: 'wrap' }}>
                <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                  <Store size={14} />
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>
                    {vendor.storeName} ({vendor.storeType})
                  </Typography>
                </Stack>
                <Typography variant="caption" sx={{ color: 'text.disabled' }}>•</Typography>
                
                {isOnline ? (
                  <Typography variant="caption" sx={{ color: 'success.main', fontWeight: 700, fontSize: '0.78rem' }}>
                    ● Live Terminal Active
                  </Typography>
                ) : (
                  <Button
                    size="small"
                    variant="text"
                    startIcon={<Zap size={13} />}
                    onClick={() => requestSetStatus('online')}
                    sx={{
                      p: 0,
                      minWidth: 'auto',
                      color: 'error.main',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                      textDecoration: 'underline',
                      '&:hover': {
                        backgroundColor: 'transparent',
                        color: 'success.main',
                      },
                    }}
                  >
                    Click to Resume Live Terminal
                  </Button>
                )}
              </Stack>
            </Box>
          </Stack>

          {/* Right Actions Column */}
          <Stack direction="row" spacing={1.5} sx={{ width: { xs: '100%', sm: 'auto' } }}>
            <motion.div whileHover={hover.button} whileTap={tap.button} style={{ width: '100%' }}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Download size={16} />}
                onClick={onExportReport}
                sx={{
                  py: 1,
                  px: 2,
                  fontSize: '0.85rem',
                }}
              >
                Export Ledger
              </Button>
            </motion.div>

            <motion.div whileHover={hover.button} whileTap={tap.button} style={{ width: '100%' }}>
              <Button
                fullWidth
                variant="contained"
                color="primary"
                startIcon={<Plus size={16} />}
                onClick={onAddProduct}
                sx={{
                  py: 1,
                  px: 2.25,
                  fontSize: '0.85rem',
                }}
              >
                Add SKU
              </Button>
            </motion.div>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default WelcomeBanner
