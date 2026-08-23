import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Chip,
  Button,
  Box,
  Stack,
  IconButton,
  Tooltip,
} from '@mui/material'
import { motion } from 'framer-motion'
import { Bell, AlertTriangle, CheckCircle2, Info, AlertCircle, CheckCheck, Trash2 } from 'lucide-react'
import { StaggerGroup, StaggerItem } from '../AnimatedComponents'
import { hover, tap } from '../motion'

const notifIcons = {
  critical: AlertCircle,
  warning: AlertTriangle,
  success: CheckCircle2,
  info: Info,
}

const notifColors = {
  critical: '#ef4444',
  warning: '#f59e0b',
  success: '#10b981',
  info: '#38bdf8',
}

export function NotificationsPanel({
  notifications = [],
  onMarkAllAsRead,
  onDismissNotification,
  onNotificationClick,
}) {
  const unreadCount = notifications.filter((n) => n.unread).length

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
              <Box sx={{ position: 'relative' }}>
                <Bell size={19} color="#6366f1" />
                {unreadCount > 0 && (
                  <motion.div
                    animate={{ scale: [1, 1.25, 1], opacity: [1, 0.8, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      position: 'absolute',
                      top: -2,
                      right: -2,
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: '#ef4444',
                      border: '1.5px solid #131826',
                    }}
                  />
                )}
              </Box>
              <Typography variant="h3" sx={{ color: '#f8fafc', fontSize: '1.2rem', fontWeight: 700 }}>
                Store Activity & Alerts
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              {unreadCount > 0 && (
                <Chip
                  label={`${unreadCount} New`}
                  size="small"
                  sx={{
                    backgroundColor: 'rgba(239, 68, 68, 0.14)',
                    color: '#f87171',
                    fontWeight: 700,
                    fontSize: '0.68rem',
                    height: '22px',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                  }}
                />
              )}

              {unreadCount > 0 && (
                <Button
                  size="small"
                  onClick={onMarkAllAsRead}
                  startIcon={<CheckCheck size={13} />}
                  sx={{
                    fontSize: '0.72rem',
                    color: '#94a3b8',
                    py: 0.2,
                    px: 1,
                    '&:hover': { color: '#f8fafc', backgroundColor: 'rgba(255, 255, 255, 0.05)' },
                  }}
                >
                  Mark read
                </Button>
              )}
            </Stack>
          </Stack>
        }
        subheader={
          <Typography variant="body2" sx={{ color: '#94a3b8', mt: 0.25 }}>
            Automated alerts from suppliers, POS registers, and Khata books
          </Typography>
        }
        sx={{ pb: 1.5 }}
      />

      <CardContent sx={{ pt: 0 }}>
        {notifications.length === 0 ? (
          <Box sx={{ py: 4, textAlign: 'center', color: '#64748b' }}>
            <CheckCircle2 size={32} color="#10b981" style={{ margin: '0 auto 8px', opacity: 0.8 }} />
            <Typography variant="body2">All caught up! No active store alerts.</Typography>
          </Box>
        ) : (
          <StaggerGroup stagger={0.04} delay={0.02}>
            <Stack spacing={1.25}>
              {notifications.map((notif) => {
                const Icon = notifIcons[notif.type] || Info
                const color = notifColors[notif.type] || '#38bdf8'

                return (
                  <StaggerItem key={notif.id}>
                    <motion.div
                      whileHover={hover.card}
                      whileTap={tap.card}
                      onClick={() => onNotificationClick && onNotificationClick(notif)}
                      style={{ cursor: 'pointer' }}
                    >
                      <Box
                        sx={{
                          p: 1.75,
                          borderRadius: '12px',
                          backgroundColor: notif.unread ? 'rgba(99, 102, 241, 0.04)' : 'rgba(255, 255, 255, 0.015)',
                          border: `1px solid ${notif.unread ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.05)'}`,
                          borderLeft: `3.5px solid ${color}`,
                          display: 'flex',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          gap: 1.5,
                          transition: 'all 0.15s ease',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 0.04)',
                            borderColor: `${color}40`,
                          },
                        }}
                      >
                        <Stack direction="row" spacing={1.5} sx={{ flex: 1 }}>
                          <Box
                            sx={{
                              width: 32,
                              height: 32,
                              borderRadius: '8px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              backgroundColor: `${color}18`,
                              color: color,
                              flexShrink: 0,
                              mt: 0.25,
                            }}
                          >
                            <Icon size={16} />
                          </Box>

                          <Box sx={{ flex: 1 }}>
                            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 0.25 }}>
                              <Typography
                                variant="body2"
                                sx={{
                                  color: notif.unread ? '#f8fafc' : '#cbd5e1',
                                  fontWeight: notif.unread ? 700 : 600,
                                  fontSize: '0.85rem',
                                }}
                              >
                                {notif.title}
                              </Typography>
                              {notif.unread && (
                                <Box
                                  sx={{
                                    width: 6,
                                    height: 6,
                                    borderRadius: '50%',
                                    backgroundColor: '#6366f1',
                                  }}
                                />
                              )}
                            </Stack>

                            <Typography
                              variant="body2"
                              sx={{
                                color: '#94a3b8',
                                fontSize: '0.78rem',
                                lineHeight: 1.45,
                                mb: 0.75,
                              }}
                            >
                              {notif.message}
                            </Typography>

                            <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.7rem' }}>
                              {notif.time}
                            </Typography>
                          </Box>
                        </Stack>

                        <Tooltip title="Dismiss alert" arrow>
                          <IconButton
                            size="small"
                            onClick={(e) => {
                              e.stopPropagation()
                              onDismissNotification && onDismissNotification(notif.id)
                            }}
                            sx={{
                              color: '#64748b',
                              p: 0.5,
                              '&:hover': { color: '#f87171', backgroundColor: 'rgba(239, 68, 68, 0.1)' },
                            }}
                          >
                            <Trash2 size={13} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </motion.div>
                  </StaggerItem>
                )
              })}
            </Stack>
          </StaggerGroup>
        )}
      </CardContent>
    </Card>
  )
}
