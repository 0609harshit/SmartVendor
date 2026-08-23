import { Grid, Card, CardContent, Typography, Box, Stack } from '@mui/material'
import { motion } from 'framer-motion'
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  ShoppingBag,
  CreditCard,
  Percent,
} from 'lucide-react'
import { StaggerGroup, StaggerItem, AnimatedCounter } from '../AnimatedComponents'
import { hover, tap } from '../motion'

const iconMap = {
  DollarSign,
  ShoppingBag,
  CreditCard,
  Percent,
}

export function OverviewCards({ stats = [] }) {
  return (
    <StaggerGroup stagger={0.06} delay={0.02}>
      <Grid container spacing={2.5}>
        {stats.map((item) => {
          const Icon = iconMap[item.icon] || DollarSign
          const isPositive = item.trend >= 0

          return (
            <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={item.id}>
              <StaggerItem>
                <motion.div
                  whileHover={hover.card}
                  whileTap={tap.card}
                  style={{ height: '100%' }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      borderRadius: '16px',
                      backgroundColor: '#131826',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.35)',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        borderColor: `${item.color}50`,
                      },
                    }}
                  >
                    <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
                      {/* Top Row: Icon + Change Badge */}
                      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box
                          sx={{
                            width: 42,
                            height: 42,
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: `${item.color}18`,
                            color: item.color,
                            border: `1px solid ${item.color}35`,
                          }}
                        >
                          <Icon size={20} />
                        </Box>

                        <Stack
                          direction="row"
                          spacing={0.5}
                          sx={{
                            alignItems: 'center',
                            px: 1,
                            py: 0.4,
                            borderRadius: '20px',
                            backgroundColor: isPositive ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)',
                            color: isPositive ? '#34d399' : '#f87171',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            border: `1px solid ${isPositive ? 'rgba(16, 185, 129, 0.25)' : 'rgba(239, 68, 68, 0.25)'}`,
                          }}
                        >
                          {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                          <span>
                            {isPositive ? '+' : ''}
                            {item.trend}%
                          </span>
                        </Stack>
                      </Stack>

                      {/* Middle: Number Counter */}
                      <Typography
                        variant="h2"
                        sx={{
                          fontSize: '1.75rem',
                          fontWeight: 800,
                          color: '#f8fafc',
                          letterSpacing: '-0.02em',
                          mb: 0.5,
                        }}
                      >
                        <AnimatedCounter
                          value={item.value}
                          prefix={item.prefix || ''}
                          suffix={item.suffix || ''}
                          decimals={item.suffix === '%' ? 1 : 0}
                        />
                      </Typography>

                      {/* Bottom: Label & Subtext */}
                      <Typography variant="body2" sx={{ color: '#cbd5e1', fontWeight: 600, fontSize: '0.875rem' }}>
                        {item.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.72rem', display: 'block', mt: 0.25 }}>
                        {item.subtext}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </StaggerItem>
            </Grid>
          )
        })}
      </Grid>
    </StaggerGroup>
  )
}
