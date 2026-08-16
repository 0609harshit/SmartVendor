import { Grid, Card, CardContent, Typography, Box, Stack } from '@mui/material'
import { motion } from 'framer-motion'
import {
  PlusCircle,
  MessageCircle,
  Receipt,
  Sparkles,
  BarChart2,
  Command,
} from 'lucide-react'
import { StaggerGroup, StaggerItem } from '../AnimatedComponents'
import { hover, tap } from '../motion'

export function QuickActions({
  onAddProduct,
  onOpenKhataReminder,
  onNewSale,
  onOpenSchemes,
  onOpenAnalytics,
  onOpenCommandPalette,
}) {
  const actions = [
    {
      id: 'add-product',
      title: 'Add SKU',
      sub: 'New inventory item',
      icon: PlusCircle,
      color: '#6366f1',
      action: onAddProduct,
    },
    {
      id: 'new-sale',
      title: 'Quick POS Bill',
      sub: 'Scan & checkout',
      icon: Receipt,
      color: '#10b981',
      action: onNewSale,
    },
    {
      id: 'khata-reminder',
      title: 'Khata WhatsApp',
      sub: 'Bulk payment links',
      icon: MessageCircle,
      color: '#f59e0b',
      action: onOpenKhataReminder,
    },
    {
      id: 'schemes',
      title: 'Wholesale Schemes',
      sub: 'Active rebate codes',
      icon: Sparkles,
      color: '#14b8a6',
      action: onOpenSchemes,
    },
    {
      id: 'analytics',
      title: 'Margin Report',
      sub: 'Daily profits & P&L',
      icon: BarChart2,
      color: '#ec4899',
      action: onOpenAnalytics,
    },
    {
      id: 'command-palette',
      title: 'Search Palette',
      sub: 'Shortcut: ⌘K',
      icon: Command,
      color: '#38bdf8',
      action: onOpenCommandPalette,
    },
  ]

  return (
    <StaggerGroup stagger={0.04} delay={0.02}>
      <Grid container spacing={2}>
        {actions.map((act) => {
          const Icon = act.icon

          return (
            <Grid size={{ xs: 6, sm: 4, md: 2 }} key={act.id}>
              <StaggerItem>
                <motion.div
                  whileHover={hover.card}
                  whileTap={tap.card}
                  onClick={act.action}
                  style={{ cursor: 'pointer', height: '100%' }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      borderRadius: '14px',
                      backgroundColor: '#131826',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      transition: 'all 0.15s ease',
                      '&:hover': {
                        borderColor: `${act.color}60`,
                        backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                      <Stack spacing={1.25} sx={{ alignItems: 'flex-start' }}>
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: `${act.color}18`,
                            color: act.color,
                            border: `1px solid ${act.color}30`,
                          }}
                        >
                          <Icon size={18} />
                        </Box>

                        <Box>
                          <Typography variant="body2" sx={{ color: '#f8fafc', fontWeight: 700, fontSize: '0.82rem', lineHeight: 1.2 }}>
                            {act.title}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '0.7rem', display: 'block', mt: 0.25 }}>
                            {act.sub}
                          </Typography>
                        </Box>
                      </Stack>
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
