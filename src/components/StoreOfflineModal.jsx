import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Box,
  Stack,
} from '@mui/material'
import { motion, AnimatePresence } from 'framer-motion'
import { Store, AlertTriangle, ShieldAlert } from 'lucide-react'
import { useStoreStatus } from '../context/StoreStatusContext'
import { variants, timing, ease, hover, tap } from '../motion'

export function StoreOfflineModal() {
  const { isConfirmDialogOpen, confirmSetOffline, cancelSetOffline } = useStoreStatus()

  return (
    <AnimatePresence>
      {isConfirmDialogOpen && (
        <Dialog
          open={isConfirmDialogOpen}
          onClose={cancelSetOffline}
          maxWidth="xs"
          fullWidth
          slotProps={{
            paper: {
              component: motion.div,
              variants: variants.scaleIn,
              initial: 'hidden',
              animate: 'visible',
              exit: 'exit',
              transition: { duration: timing.fast, ease: ease.out },
              sx: {
                borderRadius: '18px',
                p: 1,
              },
            },
          }}
        >
          <DialogTitle sx={{ pb: 1, pt: 2 }}>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: '12px',
                  backgroundColor: 'rgba(245, 158, 11, 0.15)',
                  color: 'warning.main',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                }}
              >
                <AlertTriangle size={22} />
              </Box>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 800, fontSize: '1.15rem', color: 'text.primary' }}>
                  Take Storefront Offline?
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                  Temporary operational closure
                </Typography>
              </Box>
            </Stack>
          </DialogTitle>

          <DialogContent sx={{ py: 2 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 2 }}>
              When your store is marked as <strong>Offline</strong>, incoming online orders and customer portal bookings will be paused.
            </Typography>

            <Box
              sx={{
                p: 1.75,
                borderRadius: '12px',
                backgroundColor: 'rgba(239, 68, 68, 0.08)',
                border: '1px solid rgba(239, 68, 68, 0.2)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 1.25,
              }}
            >
              <ShieldAlert size={18} color="#f87171" style={{ marginTop: 2, flexShrink: 0 }} />
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.78rem' }}>
                Your local inventory, active Khata ledgers, and sales reports will remain fully accessible for staff and accounting.
              </Typography>
            </Box>
          </DialogContent>

          <DialogActions sx={{ p: 2, pt: 1, gap: 1 }}>
            <motion.div whileHover={hover.button} whileTap={tap.button} style={{ flex: 1 }}>
              <Button
                fullWidth
                variant="outlined"
                onClick={cancelSetOffline}
                sx={{
                  py: 1,
                  fontSize: '0.85rem',
                }}
              >
                Keep Store Online
              </Button>
            </motion.div>

            <motion.div whileHover={hover.button} whileTap={tap.button} style={{ flex: 1 }}>
              <Button
                fullWidth
                variant="contained"
                onClick={confirmSetOffline}
                startIcon={<Store size={15} />}
                sx={{
                  py: 1,
                  fontSize: '0.85rem',
                  backgroundColor: '#dc2626',
                  color: '#ffffff',
                  '&:hover': {
                    backgroundColor: '#b91c1c',
                  },
                }}
              >
                Set Offline
              </Button>
            </motion.div>
          </DialogActions>
        </Dialog>
      )}
    </AnimatePresence>
  )
}

export default StoreOfflineModal
