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
import { Layers } from 'lucide-react'
import { StaggerGroup, StaggerItem, AnimatedCounter, AnimatedProgressBar } from '../AnimatedComponents'
import { hover, tap } from '../motion'

export function StockOverview({ categories = [] }) {
  return (
    <Card
      sx={{
        borderRadius: '16px',
        backgroundColor: '#131826',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.35)',
        height: '100%',
      }}
    >
      <CardHeader
        title={
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Layers size={19} color="#38bdf8" />
              <Typography variant="h3" sx={{ color: '#f8fafc', fontSize: '1.2rem', fontWeight: 700 }}>
                Category Capacity & Health
              </Typography>
            </Stack>
            <Chip
              label="Optimal > 70%"
              size="small"
              sx={{
                backgroundColor: 'rgba(56, 189, 248, 0.12)',
                color: '#7dd3fc',
                fontWeight: 600,
                fontSize: '0.7rem',
                height: '22px',
              }}
            />
          </Stack>
        }
        subheader={
          <Typography variant="body2" sx={{ color: '#94a3b8', mt: 0.25 }}>
            Departmental inventory fulfillment and safety stock margins
          </Typography>
        }
        sx={{ pb: 1.5 }}
      />

      <CardContent sx={{ pt: 0 }}>
        <StaggerGroup stagger={0.05} delay={0.02}>
          <Stack spacing={2}>
            {categories.map((cat) => {
              const isWarning = cat.utilization < 70

              return (
                <StaggerItem key={cat.category}>
                  <motion.div whileHover={hover.card} whileTap={tap.card}>
                    <Box
                      sx={{
                        p: 1.75,
                        borderRadius: '12px',
                        backgroundColor: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.06)',
                        transition: 'all 0.15s ease',
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.04)',
                          borderColor: `${cat.color}40`,
                        },
                      }}
                    >
                      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Box>
                          <Typography variant="body2" sx={{ color: '#f8fafc', fontWeight: 700 }}>
                            {cat.category}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '0.72rem' }}>
                            {cat.healthyStock} healthy •{' '}
                            <span style={{ color: cat.lowStock > 0 ? '#f87171' : '#94a3b8', fontWeight: 600 }}>
                              {cat.lowStock} low stock
                            </span>
                          </Typography>
                        </Box>

                        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ color: cat.color, fontWeight: 800 }}>
                            <AnimatedCounter value={cat.utilization} suffix="%" />
                          </Typography>
                          {isWarning ? (
                            <Chip
                              size="small"
                              label="Low"
                              sx={{
                                height: '18px',
                                fontSize: '0.65rem',
                                fontWeight: 700,
                                backgroundColor: 'rgba(245, 158, 11, 0.15)',
                                color: '#fbbf24',
                              }}
                            />
                          ) : (
                            <Chip
                              size="small"
                              label="Good"
                              sx={{
                                height: '18px',
                                fontSize: '0.65rem',
                                fontWeight: 700,
                                backgroundColor: 'rgba(16, 185, 129, 0.15)',
                                color: '#34d399',
                              }}
                            />
                          )}
                        </Stack>
                      </Stack>

                      <AnimatedProgressBar
                        value={cat.utilization}
                        max={100}
                        height={6}
                        color={cat.color}
                      />
                    </Box>
                  </motion.div>
                </StaggerItem>
              )
            })}
          </Stack>
        </StaggerGroup>
      </CardContent>
    </Card>
  )
}
