import { useState } from 'react'
import {
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  InputAdornment,
  IconButton,
  Chip,
  Alert,
} from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  CreditCard,
} from 'lucide-react'
import { PageTransition, StaggerGroup, StaggerItem } from '../AnimatedComponents'
import { Logo } from '../components/Logo'
import { ThemeToggle } from '../components/ThemeToggle'
import { hover, tap, variants } from '../motion'

export function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('vikram.sharma@smartvendor.io')
  const [password, setPassword] = useState('••••••••••••')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [authError, setAuthError] = useState('')

  const handleLogin = (e) => {
    e?.preventDefault()
    setAuthError('')

    const newErrors = {}
    if (!email.trim()) {
      newErrors.email = 'Email address is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      navigate('/dashboard')
    }, 600)
  }

  const fillDemoCredentials = (roleEmail) => {
    setEmail(roleEmail)
    setPassword('smartvendor123')
    setErrors({})
    setAuthError('')
  }

  return (
    <PageTransition>
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 2, sm: 3, md: 4 },
          backgroundColor: 'background.default',
          position: 'relative',
          overflow: 'hidden',
          transition: 'background-color 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Top Right Floating Theme Toggle */}
        <Box sx={{ position: 'absolute', top: 20, right: 20, zIndex: 10 }}>
          <ThemeToggle />
        </Box>

        {/* Subtle animated geometric background using transform and opacity */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.1, 0.18, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '-15%',
            left: '-10%',
            width: '550px',
            height: '550px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #6366f1 0%, rgba(99, 102, 241, 0) 70%)',
            pointerEvents: 'none',
          }}
        />

        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.06, 0.14, 0.06],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          style={{
            position: 'absolute',
            bottom: '-20%',
            right: '-10%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #14b8a6 0%, rgba(20, 184, 166, 0) 70%)',
            pointerEvents: 'none',
          }}
        />

        {/* Login Container Box */}
        <motion.div
          variants={variants.scaleIn}
          initial="hidden"
          animate="visible"
          style={{ width: '100%', maxWidth: '1020px', zIndex: 1 }}
        >
          <Box
            className="login-outer-div"
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' },
              borderRadius: '24px',
              backgroundColor: 'background.paper',
              border: '1px solid',
              borderColor: 'divider',
              boxShadow: (theme) =>
                theme.palette.mode === 'dark'
                  ? '0 25px 60px -15px rgba(0, 0, 0, 0.7)'
                  : '0 20px 50px -15px rgba(0, 0, 0, 0.1)',
              overflow: 'hidden',
            }}
          >
            {/* Left Panel: Brand & Value Prop */}
            <Box
              className="login-left-div"
              sx={{
                p: { xs: 3.5, md: 5 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                backgroundColor: (theme) =>
                  theme.palette.mode === 'dark'
                    ? 'rgba(99, 102, 241, 0.04)'
                    : 'rgba(99, 102, 241, 0.03)',
                borderRight: { xs: 'none', md: '1px solid' },
                borderBottom: { xs: '1px solid', md: 'none' },
                borderColor: 'divider',
                position: 'relative',
              }}
            >
              <Box>
                {/* Brand Logo Component (Reusable) */}
                <Box sx={{ mb: 4 }}>
                  <Logo size="large" subtitle="ENTERPRISE RETAIL PLATFORM" />
                </Box>

                <Typography
                  variant="h2"
                  sx={{
                    fontSize: { xs: '1.4rem', md: '1.8rem' },
                    fontWeight: 800,
                    color: 'text.primary',
                    mb: 1.5,
                    lineHeight: 1.25,
                  }}
                >
                  Empower your store with intelligent operations.
                </Typography>

                <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4, lineHeight: 1.6 }}>
                  Manage live inventory health, track Khata customer balances, automate distributor schemes, and reconcile multi-channel payments seamlessly.
                </Typography>

                {/* Feature highlights */}
                <Stack spacing={2}>
                  {[
                    { icon: TrendingUp, text: 'Real-time margin & sales velocity analytics', color: '#6366f1' },
                    { icon: CreditCard, text: '1-click WhatsApp Khata payment recovery', color: '#f59e0b' },
                    { icon: Sparkles, text: 'Distributor-verified festival rebate schemes', color: '#14b8a6' },
                  ].map((feat, i) => {
                    const Icon = feat.icon
                    return (
                      <Stack key={i} direction="row" sx={{ alignItems: 'center' }} spacing={1.5}>
                        <Box
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: '8px',
                            backgroundColor: `${feat.color}15`,
                            color: feat.color,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={16} />
                        </Box>
                        <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>
                          {feat.text}
                        </Typography>
                      </Stack>
                    )
                  })}
                </Stack>
              </Box>

              {/* Verified Merchant Badge */}
              <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
                <Stack direction="row" sx={{ alignItems: 'center' }} spacing={1}>
                  <ShieldCheck size={16} color="#10b981" />
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    Secured with 256-bit bank-grade encryption & ISO standards.
                  </Typography>
                </Stack>
              </Box>
            </Box>

            {/* Right Panel: Authentication Form */}
            <Box
              className="login-right-div"
              sx={{
                p: { xs: 3.5, md: 5 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Typography variant="h3" sx={{ color: 'text.primary', fontWeight: 700, mb: 0.75 }}>
                Sign in to your Merchant Portal
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                Enter your credentials to access live vendor controls.
              </Typography>

              {authError && (
                <Alert severity="error" sx={{ mb: 2.5, borderRadius: '10px' }}>
                  {authError}
                </Alert>
              )}

              {/* Form elements cascading with StaggerGroup */}
              <form onSubmit={handleLogin}>
                <StaggerGroup stagger={0.06} delay={0.05}>
                  <Stack spacing={2.5}>
                    <StaggerItem>
                      <TextField
                        fullWidth
                        label="Work Email Address"
                        placeholder="merchant@smartvendor.io"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          if (errors.email) setErrors((prev) => ({ ...prev, email: null }))
                        }}
                        error={Boolean(errors.email)}
                        helperText={errors.email}
                        slotProps={{
                          input: {
                            startAdornment: (
                              <InputAdornment position="start">
                                <Mail size={17} />
                              </InputAdornment>
                            ),
                          },
                        }}
                      />
                    </StaggerItem>

                    <StaggerItem>
                      <TextField
                        fullWidth
                        label="Password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value)
                          if (errors.password) setErrors((prev) => ({ ...prev, password: null }))
                        }}
                        error={Boolean(errors.password)}
                        helperText={errors.password}
                        slotProps={{
                          input: {
                            startAdornment: (
                              <InputAdornment position="start">
                                <Lock size={17} />
                              </InputAdornment>
                            ),
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton
                                  size="small"
                                  onClick={() => setShowPassword(!showPassword)}
                                  sx={{ color: 'text.secondary' }}
                                >
                                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </IconButton>
                              </InputAdornment>
                            ),
                          },
                        }}
                      />
                    </StaggerItem>

                    <StaggerItem>
                      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                        <Typography variant="caption" sx={{ color: 'text.secondary', cursor: 'pointer' }}>
                          Remember this device
                        </Typography>
                        <Button
                          variant="text"
                          size="small"
                          sx={{ color: 'primary.main', fontSize: '0.75rem', p: 0, minWidth: 'auto' }}
                          onClick={() => alert('Password reset link sent to registered phone number.')}
                        >
                          Forgot password?
                        </Button>
                      </Stack>
                    </StaggerItem>

                    <StaggerItem>
                      <motion.div whileHover={hover.button} whileTap={tap.button}>
                        <Button
                          type="submit"
                          fullWidth
                          size="large"
                          variant="contained"
                          color="primary"
                          disabled={isSubmitting}
                          endIcon={<ArrowRight size={18} />}
                          sx={{ py: 1.4, fontSize: '0.95rem' }}
                        >
                          {isSubmitting ? 'Authenticating...' : 'Sign In to Store'}
                        </Button>
                      </motion.div>
                    </StaggerItem>
                  </Stack>
                </StaggerGroup>
              </form>

              {/* Demo Account Quick Access */}
              <Box sx={{ mt: 3.5, pt: 2.5, borderTop: '1px solid', borderColor: 'divider' }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1.5, textAlign: 'center' }}>
                  QUICK DEMO ACCOUNTS
                </Typography>
                <Stack direction="row" spacing={1} sx={{ justifyContent: 'center' }}>
                  <Chip
                    label="Vikram (FMCG Vendor)"
                    clickable
                    onClick={() => fillDemoCredentials('vikram.sharma@smartvendor.io')}
                    sx={{
                      backgroundColor: 'rgba(99, 102, 241, 0.1)',
                      color: 'primary.light',
                      fontSize: '0.75rem',
                      border: '1px solid rgba(99, 102, 241, 0.25)',
                      '&:hover': { backgroundColor: 'rgba(99, 102, 241, 0.2)' },
                    }}
                  />
                  <Chip
                    label="Retail Store #402"
                    clickable
                    onClick={() => fillDemoCredentials('manager@retailstore402.com')}
                    sx={{
                      backgroundColor: 'rgba(20, 184, 166, 0.1)',
                      color: 'secondary.main',
                      fontSize: '0.75rem',
                      border: '1px solid rgba(20, 184, 166, 0.25)',
                      '&:hover': { backgroundColor: 'rgba(20, 184, 166, 0.2)' },
                    }}
                  />
                </Stack>
              </Box>
            </Box>
          </Box>
        </motion.div>
      </Box>
    </PageTransition>
  )
}

export default Login
