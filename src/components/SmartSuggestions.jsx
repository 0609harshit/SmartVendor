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
} from '@mui/material'
import { motion } from 'framer-motion'
import {
  Sparkles,
  TrendingUp,
  AlertTriangle,
  Zap,
  ArrowRight,
  Trash2,
} from 'lucide-react'
import { StaggerGroup, StaggerItem } from '../AnimatedComponents'
import { hover, tap } from '../motion'

const typeConfig = {
  inventory: {
    color: '#ef4444',
    bgColor: 'rgba(239, 68, 68, 0.15)',
    icon: AlertTriangle,
  },
  lending: {
    color: '#f59e0b',
    bgColor: 'rgba(245, 158, 11, 0.15)',
    icon: Zap,
  },
  margin: {
    color: '#10b981',
    bgColor: 'rgba(16, 185, 129, 0.15)',
    icon: TrendingUp,
  },
}

export function SmartSuggestions({
  suggestions = [],
  onApplySuggestion,
  onDismissSuggestion,
}) {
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
              <Sparkles size={19} color="#818cf8" />
              <Typography variant="h3" sx={{ color: '#f8fafc', fontSize: '1.2rem', fontWeight: 700 }}>
                Smart Store Insights
              </Typography>
            </Stack>
            <Chip
              label="AI Co-Pilot"
              size="small"
              sx={{
                backgroundColor: 'rgba(99, 102, 241, 0.15)',
                color: '#a5b4fc',
                fontWeight: 700,
                fontSize: '0.7rem',
                height: '22px',
                border: '1px solid rgba(99, 102, 241, 0.3)',
              }}
            />
          </Stack>
        }
        subheader={
          <Typography variant="body2" sx={{ color: '#94a3b8', mt: 0.25 }}>
            Automated recommendations to prevent stockouts and recover revenue
          </Typography>
        }
        sx={{ pb: 1.5 }}
      />

      <CardContent sx={{ pt: 0 }}>
        {suggestions.length === 0 ? (
          <Box sx={{ py: 4, textAlign: 'center', color: '#64748b' }}>
            <Typography variant="body2">No pending recommendations. Store is running at peak efficiency!</Typography>
          </Box>
        ) : (
          <StaggerGroup stagger={0.05} delay={0.02}>
            <Stack spacing={1.5}>
              {suggestions.map((sug) => {
                const config = typeConfig[sug.type] || typeConfig.margin
                const Icon = config.icon

                return (
                  <StaggerItem key={sug.id}>
                    <motion.div whileHover={hover.card} whileTap={tap.card}>
                      <Box
                        sx={{
                          p: 2,
                          borderRadius: '12px',
                          backgroundColor: 'rgba(255, 255, 255, 0.02)',
                          border: '1px solid rgba(255, 255, 255, 0.06)',
                          borderLeft: `3px solid ${config.color}`,
                          transition: 'all 0.15s ease',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 0.04)',
                            borderColor: `${config.color}40`,
                          },
                        }}
                      >
                        {/* Title & Type Icon */}
                        <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between', mb: 1 }}>
                          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                            <Box
                              sx={{
                                width: 28,
                                height: 28,
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: config.bgColor,
                                color: config.color,
                              }}
                            >
                              <Icon size={15} />
                            </Box>
                            <Typography variant="body2" sx={{ color: '#f8fafc', fontWeight: 700, fontSize: '0.85rem' }}>
                              {sug.title}
                            </Typography>
                          </Stack>

                          <IconButton
                            size="small"
                            onClick={() => onDismissSuggestion && onDismissSuggestion(sug.id)}
                            sx={{ color: '#64748b', p: 0.5, '&:hover': { color: '#f87171' } }}
                          >
                            <Trash2 size={13} />
                          </IconButton>
                        </Stack>

                        <Typography variant="body2" sx={{ color: '#94a3b8', fontSize: '0.78rem', lineHeight: 1.45, mb: 1.5 }}>
                          {sug.description}
                        </Typography>

                        {/* Impact + Action Button */}
                        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                          <Chip
                            label={sug.impact}
                            size="small"
                            sx={{
                              height: '20px',
                              fontSize: '0.68rem',
                              fontWeight: 700,
                              backgroundColor: `${config.color}15`,
                              color: config.color,
                            }}
                          />

                          <Button
                            size="small"
                            variant="contained"
                            color="primary"
                            onClick={() => onApplySuggestion && onApplySuggestion(sug)}
                            endIcon={<ArrowRight size={12} />}
                            sx={{
                              fontSize: '0.72rem',
                              py: 0.3,
                              px: 1.2,
                            }}
                          >
                            {sug.actionLabel}
                          </Button>
                        </Stack>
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
