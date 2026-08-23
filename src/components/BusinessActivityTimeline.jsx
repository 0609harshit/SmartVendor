import { useState, useMemo } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Box,
  Stack,
  Button,
} from '@mui/material'
import { motion } from 'framer-motion'
import { Activity, CheckCircle2, AlertTriangle, CreditCard, Sparkles } from 'lucide-react'
import { StaggerGroup, StaggerItem, AnimatedCounter } from '../AnimatedComponents'
import { hover, tap } from '../motion'

export function BusinessActivityTimeline({
  lending = [],
  paymentStats = {},
  notifications = [],
}) {
  const [filter, setFilter] = useState('all')

  const timelineItems = useMemo(() => {
    const items = []

    // Add transactions
    if (paymentStats?.transactions) {
      paymentStats.transactions.forEach((tx) => {
        items.push({
          id: `tx-${tx.id}`,
          type: 'payment',
          title: `Payment Received from ${tx.customer}`,
          subtitle: `${tx.mode} • ${tx.category}`,
          time: tx.time,
          amount: tx.amount,
          amountType: 'credit',
          icon: CheckCircle2,
          color: '#10b981',
        })
      })
    }

    // Add lending activities
    if (lending) {
      lending.forEach((lend) => {
        items.push({
          id: `lend-${lend.id}`,
          type: 'lending',
          title: `Store Credit Issued: ${lend.customer}`,
          subtitle: lend.items,
          time: `Due: ${lend.dueDate}`,
          amount: lend.amount,
          amountType: lend.status === 'overdue' ? 'overdue' : 'pending',
          icon: CreditCard,
          color: lend.status === 'overdue' ? '#ef4444' : '#f59e0b',
        })
      })
    }

    // Add notifications
    if (notifications) {
      notifications.forEach((notif) => {
        items.push({
          id: `notif-${notif.id}`,
          type: 'notification',
          title: notif.title,
          subtitle: notif.message,
          time: notif.time,
          icon: notif.type === 'critical' ? AlertTriangle : Sparkles,
          color: notif.type === 'critical' ? '#ef4444' : '#38bdf8',
        })
      })
    }

    return items
  }, [lending, paymentStats, notifications])

  const filteredItems = timelineItems.filter((item) => {
    if (filter === 'all') return true
    return item.type === filter
  })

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
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            sx={{
              alignItems: { xs: 'flex-start', sm: 'center' },
              justifyContent: 'space-between',
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Activity size={19} color="#818cf8" />
              <Typography variant="h3" sx={{ color: '#f8fafc', fontSize: '1.2rem', fontWeight: 700 }}>
                Live Business Activity Stream
              </Typography>
            </Stack>

            <Stack direction="row" spacing={0.5} sx={{ gap: 0.5, flexWrap: 'wrap' }}>
              {[
                { id: 'all', label: 'All Activity' },
                { id: 'payment', label: 'Payments' },
                { id: 'lending', label: 'Khata Credit' },
                { id: 'notification', label: 'Alerts' },
              ].map((tab) => (
                <Button
                  key={tab.id}
                  size="small"
                  onClick={() => setFilter(tab.id)}
                  sx={{
                    fontSize: '0.72rem',
                    py: 0.3,
                    px: 1.2,
                    borderRadius: '8px',
                    backgroundColor: filter === tab.id ? 'rgba(99, 102, 241, 0.18)' : 'transparent',
                    color: filter === tab.id ? '#818cf8' : '#94a3b8',
                    border: filter === tab.id ? '1px solid rgba(99, 102, 241, 0.35)' : '1px solid transparent',
                  }}
                >
                  {tab.label}
                </Button>
              ))}
            </Stack>
          </Stack>
        }
        subheader={
          <Typography variant="body2" sx={{ color: '#94a3b8', mt: 0.25 }}>
            Unified chronological audit trail of sales, credit, and supplier milestones
          </Typography>
        }
        sx={{ pb: 1.5 }}
      />

      <CardContent sx={{ pt: 0 }}>
        <StaggerGroup stagger={0.04} delay={0.02}>
          <Box sx={{ position: 'relative', pl: 2, '&::before': {
            content: '""',
            position: 'absolute',
            left: 17,
            top: 10,
            bottom: 10,
            width: '2px',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
          } }}>
            <Stack spacing={2}>
              {filteredItems.slice(0, 7).map((item) => {
                const Icon = item.icon

                return (
                  <StaggerItem key={item.id}>
                    <motion.div whileHover={hover.card} whileTap={tap.card}>
                      <Box
                        sx={{
                          position: 'relative',
                          p: 1.75,
                          borderRadius: '12px',
                          backgroundColor: 'rgba(255, 255, 255, 0.02)',
                          border: '1px solid rgba(255, 255, 255, 0.06)',
                          ml: 2.5,
                          transition: 'all 0.15s ease',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 0.04)',
                            borderColor: `${item.color}40`,
                          },
                        }}
                      >
                        {/* Timeline Node Dot */}
                        <Box
                          sx={{
                            position: 'absolute',
                            left: -29,
                            top: 18,
                            width: 22,
                            height: 22,
                            borderRadius: '50%',
                            backgroundColor: '#131826',
                            border: `2px solid ${item.color}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: item.color,
                          }}
                        >
                          <Icon size={11} />
                        </Box>

                        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="body2" sx={{ color: '#f8fafc', fontWeight: 600, fontSize: '0.85rem' }}>
                              {item.title}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '0.75rem', display: 'block', mt: 0.25 }}>
                              {item.subtitle}
                            </Typography>
                          </Box>

                          <Box sx={{ textAlign: 'right', flexShrink: 0 }}>
                            {item.amount !== undefined && (
                              <Typography
                                variant="body2"
                                sx={{
                                  fontWeight: 700,
                                  color: item.amountType === 'credit' ? '#34d399' : item.amountType === 'overdue' ? '#f87171' : '#fbbf24',
                                }}
                              >
                                {item.amountType === 'credit' ? '+' : ''}
                                <AnimatedCounter value={item.amount} prefix="₹" />
                              </Typography>
                            )}
                            <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.7rem' }}>
                              {item.time}
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>
                    </motion.div>
                  </StaggerItem>
                )
              })}
            </Stack>
          </Box>
        </StaggerGroup>
      </CardContent>
    </Card>
  )
}
