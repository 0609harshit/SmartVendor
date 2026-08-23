import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Chip,
  Box,
  Stack,
} from '@mui/material'
import { motion } from 'framer-motion'
import { CheckCircle2, Wallet } from 'lucide-react'
import { StaggerGroup, StaggerItem, AnimatedCounter, AnimatedProgressBar } from '../AnimatedComponents'
import { hover, tap } from '../motion'

export function PaymentOverview({ paymentStats = {} }) {
  const { methods = [], transactions = [] } = paymentStats

  return (
    <Card
      sx={{
        borderRadius: '16px',
        backgroundColor: '#131826',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.35)',
      }}
    >
      <CardHeader
        title={
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Wallet size={19} color="#14b8a6" />
              <Typography variant="h3" sx={{ color: '#f8fafc', fontSize: '1.2rem', fontWeight: 700 }}>
                Payment Mix & Settlements
              </Typography>
            </Stack>
            <Chip
              label="Real-time UPI/POS"
              size="small"
              sx={{
                backgroundColor: 'rgba(20, 184, 166, 0.12)',
                color: '#5eead4',
                fontWeight: 600,
                fontSize: '0.7rem',
                height: '22px',
              }}
            />
          </Stack>
        }
        subheader={
          <Typography variant="body2" sx={{ color: '#94a3b8', mt: 0.25 }}>
            Omnichannel revenue collection and reconciliation
          </Typography>
        }
        sx={{ pb: 1.5 }}
      />

      <CardContent sx={{ pt: 0 }}>
        {/* Method Distribution Progress Bars */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', mb: 1.5 }}>
            Payment Method Split
          </Typography>
          <Stack spacing={1.5}>
            {methods.map((m) => (
              <Box key={m.mode}>
                <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: m.color,
                      }}
                    />
                    <Typography variant="body2" sx={{ color: '#f8fafc', fontSize: '0.8rem', fontWeight: 600 }}>
                      {m.mode}
                    </Typography>
                  </Stack>

                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                      ₹{m.amount.toLocaleString()}
                    </Typography>
                    <Typography variant="caption" sx={{ color: m.color, fontWeight: 700 }}>
                      {m.share}%
                    </Typography>
                  </Stack>
                </Stack>

                <AnimatedProgressBar
                  value={m.share}
                  max={100}
                  height={5}
                  color={m.color}
                />
              </Box>
            ))}
          </Stack>
        </Box>

        {/* Recent Transactions List */}
        <Box>
          <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', mb: 1 }}>
            Recent Clearances
          </Typography>

          <StaggerGroup stagger={0.04} delay={0.02}>
            <Stack spacing={1}>
              {transactions.slice(0, 4).map((tx) => (
                <StaggerItem key={tx.id}>
                  <motion.div whileHover={hover.card} whileTap={tap.card}>
                    <Box
                      sx={{
                        p: 1.25,
                        borderRadius: '10px',
                        backgroundColor: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        transition: 'all 0.15s ease',
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.04)',
                        },
                      }}
                    >
                      <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                        <Box
                          sx={{
                            width: 28,
                            height: 28,
                            borderRadius: '50%',
                            backgroundColor: 'rgba(16, 185, 129, 0.12)',
                            color: '#34d399',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <CheckCircle2 size={15} />
                        </Box>
                        <Box>
                          <Typography variant="body2" sx={{ color: '#f8fafc', fontWeight: 600, fontSize: '0.8rem' }}>
                            {tx.customer}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.7rem' }}>
                            {tx.mode} • {tx.time}
                          </Typography>
                        </Box>
                      </Stack>

                      <Typography variant="body2" sx={{ color: '#34d399', fontWeight: 700, fontSize: '0.85rem' }}>
                        +<AnimatedCounter value={tx.amount} prefix="₹" />
                      </Typography>
                    </Box>
                  </motion.div>
                </StaggerItem>
              ))}
            </Stack>
          </StaggerGroup>
        </Box>
      </CardContent>
    </Card>
  )
}
