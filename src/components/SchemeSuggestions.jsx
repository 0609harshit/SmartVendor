import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Chip,
  Button,
  Grid,
  Box,
  Stack,
} from '@mui/material'
import { motion } from 'framer-motion'
import { Calendar, ArrowRight, Gift } from 'lucide-react'
import { StaggerGroup, StaggerItem } from '../AnimatedComponents'
import { hover, tap } from '../motion'

export function SchemeSuggestions({ schemes = [], onApplyScheme }) {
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
            spacing={1}
            sx={{
              alignItems: { xs: 'flex-start', sm: 'center' },
              justifyContent: 'space-between',
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Gift size={20} color="#14b8a6" />
              <Typography variant="h3" sx={{ color: '#f8fafc', fontSize: '1.25rem', fontWeight: 700 }}>
                Wholesale Margin & Festival Schemes
              </Typography>
            </Stack>

            <Chip
              label="Distributor Verified"
              size="small"
              sx={{
                backgroundColor: 'rgba(20, 184, 166, 0.14)',
                color: '#5eead4',
                fontWeight: 700,
                fontSize: '0.7rem',
                border: '1px solid rgba(20, 184, 166, 0.3)',
              }}
            />
          </Stack>
        }
        subheader={
          <Typography variant="body2" sx={{ color: '#94a3b8', mt: 0.25 }}>
            Exclusive FMCG margin boosts, seasonal distributor rebates, and bulk purchase tiers
          </Typography>
        }
        sx={{ pb: 1 }}
      />

      <CardContent sx={{ pt: 1 }}>
        <StaggerGroup stagger={0.06} delay={0.02}>
          <Grid container spacing={2}>
            {schemes.map((scheme) => (
              <Grid size={{ xs: 12, md: 4 }} key={scheme.id}>
                <StaggerItem>
                  <motion.div
                    whileHover={hover.card}
                    whileTap={tap.card}
                    style={{ height: '100%' }}
                  >
                    <Box
                      sx={{
                        p: 2.25,
                        borderRadius: '14px',
                        backgroundColor: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.07)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        height: '100%',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.04)',
                          borderColor: `${scheme.color}50`,
                        },
                      }}
                    >
                      <Box>
                        {/* Top Category + Discount Pill */}
                        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                          <Chip
                            label={scheme.category}
                            size="small"
                            sx={{
                              backgroundColor: 'rgba(255, 255, 255, 0.05)',
                              color: '#cbd5e1',
                              fontSize: '0.68rem',
                              fontWeight: 600,
                              height: '20px',
                            }}
                          />

                          <Chip
                            label={scheme.discount}
                            size="small"
                            sx={{
                              backgroundColor: `${scheme.color}20`,
                              color: scheme.color,
                              fontWeight: 800,
                              fontSize: '0.72rem',
                              height: '22px',
                              border: `1px solid ${scheme.color}40`,
                            }}
                          />
                        </Stack>

                        <Typography variant="h4" sx={{ color: '#f8fafc', fontWeight: 700, fontSize: '1rem', mb: 0.75 }}>
                          {scheme.title}
                        </Typography>

                        <Typography variant="body2" sx={{ color: '#94a3b8', fontSize: '0.8rem', lineHeight: 1.5, mb: 2 }}>
                          {scheme.description}
                        </Typography>
                      </Box>

                      {/* Bottom: Supplier info + Code + Action Button */}
                      <Box sx={{ pt: 1.5, borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                            <Calendar size={12} color="#64748b" />
                            <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.7rem' }}>
                              Expires {scheme.expiry}
                            </Typography>
                          </Stack>

                          <Box
                            sx={{
                              px: 1,
                              py: 0.2,
                              borderRadius: '6px',
                              backgroundColor: 'rgba(255, 255, 255, 0.06)',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.7rem',
                              color: '#818cf8',
                              fontWeight: 700,
                            }}
                          >
                            {scheme.code}
                          </Box>
                        </Stack>

                        <Button
                          fullWidth
                          size="small"
                          variant="outlined"
                          onClick={() => onApplyScheme && onApplyScheme(scheme)}
                          endIcon={<ArrowRight size={13} />}
                          sx={{
                            fontSize: '0.75rem',
                            py: 0.6,
                            borderColor: `${scheme.color}40`,
                            color: scheme.color,
                            '&:hover': {
                              borderColor: scheme.color,
                              backgroundColor: `${scheme.color}15`,
                            },
                          }}
                        >
                          Claim Scheme Rebate
                        </Button>
                      </Box>
                    </Box>
                  </motion.div>
                </StaggerItem>
              </Grid>
            ))}
          </Grid>
        </StaggerGroup>
      </CardContent>
    </Card>
  )
}
