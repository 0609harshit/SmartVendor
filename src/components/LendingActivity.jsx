import { useState } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Chip,
  Button,
  Box,
  Stack,
  Avatar,
  Tooltip,
} from '@mui/material'
import { motion } from 'framer-motion'
import {
  Send,
  CheckCircle2,
  Calendar,
  Phone,
  BookOpen,
} from 'lucide-react'
import { StaggerGroup, StaggerItem, AnimatedCounter } from '../AnimatedComponents'
import { hover, tap } from '../motion'

const statusConfig = {
  active: {
    label: 'Current',
    color: '#38bdf8',
    bgColor: 'rgba(56, 189, 248, 0.12)',
  },
  pending: {
    label: 'Due Soon',
    color: '#f59e0b',
    bgColor: 'rgba(245, 158, 11, 0.12)',
  },
  overdue: {
    label: 'Overdue',
    color: '#ef4444',
    bgColor: 'rgba(239, 68, 68, 0.12)',
  },
}

export function LendingActivity({
  lending = [],
  onSendReminder,
  onRecordPayment,
}) {
  const [filter, setFilter] = useState('ALL')

  const totalOutstanding = lending.reduce((acc, curr) => acc + curr.amount, 0)

  const filteredLending = lending.filter((item) => {
    if (filter === 'ALL') return true
    return item.status === filter.toLowerCase()
  })

  return (
    <Card
      id="lending"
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
              <BookOpen size={20} color="#f59e0b" />
              <Typography variant="h3" sx={{ color: '#f8fafc', fontSize: '1.25rem', fontWeight: 700 }}>
                Khata & Store Credit Ledger
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                Total Due:
              </Typography>
              <Typography variant="body2" sx={{ color: '#f87171', fontWeight: 800 }}>
                <AnimatedCounter value={totalOutstanding} prefix="₹" />
              </Typography>
            </Stack>
          </Stack>
        }
        subheader={
          <Typography variant="body2" sx={{ color: '#94a3b8', mt: 0.25 }}>
            Customer receivables, WhatsApp repayment links, and Khata settlement
          </Typography>
        }
        sx={{ pb: 1 }}
      />

      <CardContent sx={{ pt: 1 }}>
        {/* Filter Pills */}
        <Stack direction="row" spacing={1} sx={{ mb: 2.5 }}>
          {['ALL', 'PENDING', 'OVERDUE', 'ACTIVE'].map((f) => (
            <Chip
              key={f}
              label={f}
              size="small"
              onClick={() => setFilter(f)}
              sx={{
                cursor: 'pointer',
                fontSize: '0.72rem',
                fontWeight: 600,
                backgroundColor:
                  filter === f ? 'rgba(245, 158, 11, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                color: filter === f ? '#fbbf24' : '#94a3b8',
                border:
                  filter === f
                    ? '1px solid rgba(245, 158, 11, 0.4)'
                    : '1px solid rgba(255, 255, 255, 0.06)',
                '&:hover': {
                  backgroundColor: 'rgba(245, 158, 11, 0.1)',
                },
              }}
            />
          ))}
        </Stack>

        {/* Lending items with StaggerGroup */}
        <StaggerGroup stagger={0.05} delay={0.02}>
          <Stack spacing={1.5}>
            {filteredLending.map((item) => {
              const status = statusConfig[item.status] || statusConfig.active

              return (
                <StaggerItem key={item.id}>
                  <motion.div whileHover={hover.card} whileTap={tap.card}>
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: '12px',
                        backgroundColor: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.06)',
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        alignItems: { xs: 'flex-start', sm: 'center' },
                        justifyContent: 'space-between',
                        gap: 2,
                        transition: 'all 0.15s ease',
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.04)',
                          borderColor: 'rgba(245, 158, 11, 0.3)',
                        },
                      }}
                    >
                      {/* Customer Info */}
                      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                        <Avatar
                          sx={{
                            width: 38,
                            height: 38,
                            fontSize: '0.85rem',
                            fontWeight: 700,
                            backgroundColor: 'rgba(245, 158, 11, 0.15)',
                            color: '#fbbf24',
                            border: '1px solid rgba(245, 158, 11, 0.3)',
                          }}
                        >
                          {item.customer.charAt(0)}
                        </Avatar>

                        <Box>
                          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ color: '#f8fafc', fontWeight: 700 }}>
                              {item.customer}
                            </Typography>
                            <Chip
                              label={status.label}
                              size="small"
                              sx={{
                                height: '18px',
                                fontSize: '0.65rem',
                                fontWeight: 700,
                                backgroundColor: status.bgColor,
                                color: status.color,
                                border: `1px solid ${status.color}30`,
                              }}
                            />
                          </Stack>

                          <Stack direction="row" spacing={1.5} sx={{ mt: 0.25, alignItems: 'center' }}>
                            <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                              <Phone size={11} color="#64748b" />
                              <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '0.72rem' }}>
                                {item.phone}
                              </Typography>
                            </Stack>
                            <Typography variant="caption" sx={{ color: '#64748b' }}>•</Typography>
                            <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '0.72rem' }}>
                              {item.items}
                            </Typography>
                          </Stack>
                        </Box>
                      </Stack>

                      {/* Due Date & Amount & Actions */}
                      <Stack
                        direction="row"
                        spacing={2.5}
                        sx={{
                          alignItems: 'center',
                          justifyContent: { xs: 'space-between', sm: 'flex-end' },
                          width: { xs: '100%', sm: 'auto' },
                        }}
                      >
                        <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                          <Typography variant="body2" sx={{ color: '#f87171', fontWeight: 800, fontSize: '0.95rem' }}>
                            <AnimatedCounter value={item.amount} prefix="₹" />
                          </Typography>
                          <Stack direction="row" spacing={0.5} sx={{ mt: 0.2, alignItems: 'center' }}>
                            <Calendar size={11} color="#64748b" />
                            <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.7rem' }}>
                              Due: {item.dueDate}
                            </Typography>
                          </Stack>
                        </Box>

                        {/* Action buttons */}
                        <Stack direction="row" spacing={1}>
                          <Tooltip title="Send WhatsApp Payment Link" arrow>
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => onSendReminder && onSendReminder(item)}
                              startIcon={<Send size={12} />}
                              sx={{
                                fontSize: '0.72rem',
                                py: 0.4,
                                px: 1.2,
                                borderColor: 'rgba(37, 211, 102, 0.3)',
                                color: '#4ade80',
                                '&:hover': {
                                  borderColor: '#22c55e',
                                  backgroundColor: 'rgba(34, 197, 94, 0.08)',
                                },
                              }}
                            >
                              Remind
                            </Button>
                          </Tooltip>

                          <Tooltip title="Mark Khata Settled" arrow>
                            <Button
                              size="small"
                              variant="contained"
                              onClick={() => onRecordPayment && onRecordPayment(item)}
                              startIcon={<CheckCircle2 size={12} />}
                              sx={{
                                fontSize: '0.72rem',
                                py: 0.4,
                                px: 1.2,
                                backgroundColor: '#10b981',
                                color: '#ffffff',
                                '&:hover': {
                                  backgroundColor: '#059669',
                                },
                              }}
                            >
                              Paid
                            </Button>
                          </Tooltip>
                        </Stack>
                      </Stack>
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
