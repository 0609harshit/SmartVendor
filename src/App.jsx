import { useState, useEffect, useCallback } from 'react'
import {
  Routes,
  Route,
  useLocation,
  useNavigate,
  Navigate,
} from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import {
  Box,
  Typography,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Stack,
  Chip,
  Tooltip,
} from '@mui/material'
import {
  Store,
  LayoutDashboard,
  Package,
  CreditCard,
  Sparkles,
  BarChart3,
  Search,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu as MenuIcon,
} from 'lucide-react'

import { Dashboard } from './pages/Dashboard'
import { Login } from './pages/login'
import { CommandPalette } from './components/CommandPalette'
import { Logo } from './components/Logo'
import { ThemeToggle } from './components/ThemeToggle'
import { StoreStatusToggle } from './components/StoreStatusToggle'
import { StoreOfflineModal } from './components/StoreOfflineModal'
import { vendorProfile, initialInventory, lendingActivities, festivalSchemes } from './mockData'
import './App.css'

export function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const isLoginPage = location.pathname === '/login'

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isCommandOpen, setIsCommandOpen] = useState(false)
  const [profileAnchorEl, setProfileAnchorEl] = useState(null)
  const [scrollSection, setScrollSection] = useState('')

  const navItems = [
    { id: 'overview', label: 'Dashboard', path: '/dashboard#overview', icon: LayoutDashboard },
    { id: 'inventory', label: 'Inventory & Stock', path: '/dashboard#inventory', icon: Package },
    { id: 'lending', label: 'Credit / Khata', path: '/dashboard#lending', icon: CreditCard },
    { id: 'schemes', label: 'Festival Schemes', path: '/dashboard#schemes', icon: Sparkles },
    { id: 'analytics', label: 'Store Analytics', path: '/dashboard#analytics', icon: BarChart3 },
  ]

  const hashSection = location.hash ? location.hash.replace('#', '') : 'overview'
  const activeSection = scrollSection || (location.pathname === '/dashboard' ? hashSection : 'overview')

  // Scroll listener on dashboard to update active sidebar section dynamically
  useEffect(() => {
    if (location.pathname !== '/dashboard') return

    const handleScroll = () => {
      const sectionIds = ['overview', 'inventory', 'lending', 'schemes', 'analytics']
      const scrollPos = window.scrollY + 160

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i]
        const el = document.getElementById(`${id}-section`) || document.getElementById(id)
        if (el) {
          const top = el.offsetTop
          if (scrollPos >= top) {
            setScrollSection(id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  // Navigation click handler with smooth/instant scrolling & reduced-motion support
  const handleNavClick = useCallback(
    (item) => {
      setMobileMenuOpen(false)
      setScrollSection(item.id)

      const scrollToElement = () => {
        const targetId = `${item.id}-section`
        const el = document.getElementById(targetId) || document.getElementById(item.id)
        if (el) {
          const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
          el.scrollIntoView({
            behavior: prefersReduced ? 'auto' : 'smooth',
            block: 'start',
          })
        }
      }

      if (location.pathname !== '/dashboard') {
        navigate(item.path)
        setTimeout(scrollToElement, 120)
      } else {
        window.history.replaceState(null, '', `#${item.id}`)
        scrollToElement()
      }
    },
    [location.pathname, navigate]
  )

  const handleOpenProfileMenu = (event) => {
    setProfileAnchorEl(event.currentTarget)
  }

  const handleCloseProfileMenu = () => {
    setProfileAnchorEl(null)
  }

  const handleLogout = () => {
    handleCloseProfileMenu()
    navigate('/login')
  }

  return (
    <Box className="app-shell">
      {/* Sidebar (Rendered on non-login pages) */}
      {!isLoginPage && (
        <Box
          className={`sidebar-container ${sidebarCollapsed ? 'collapsed' : ''}`}
          sx={{
            display: { xs: mobileMenuOpen ? 'flex' : 'none', md: 'flex' },
            position: { xs: 'fixed', md: 'relative' },
            top: 0,
            bottom: 0,
            left: 0,
          }}
        >
          <Box sx={{ p: 2.5 }}>
            {/* Brand Logo Component */}
            <Stack
              direction="row"
              sx={{
                alignItems: 'center',
                justifyContent: sidebarCollapsed ? 'center' : 'space-between',
                mb: 3.5,
              }}
            >
              <Logo
                collapsed={sidebarCollapsed}
                size={sidebarCollapsed ? 'small' : 'medium'}
                subtitle="MERCHANT SUITE"
                onClick={() => handleNavClick(navItems[0])}
              />

              {!sidebarCollapsed && (
                <IconButton
                  size="small"
                  onClick={() => setSidebarCollapsed(true)}
                  aria-label="Collapse sidebar"
                  sx={{
                    color: 'text.secondary',
                    display: { xs: 'none', md: 'inline-flex' },
                    '&:hover': {
                      color: 'text.primary',
                      backgroundColor: (theme) =>
                        theme.palette.mode === 'dark'
                          ? 'rgba(255, 255, 255, 0.06)'
                          : 'rgba(0, 0, 0, 0.05)',
                    },
                  }}
                >
                  <ChevronLeft size={18} />
                </IconButton>
              )}
            </Stack>

            {sidebarCollapsed && (
              <Box sx={{ textAlign: 'center', mb: 2 }}>
                <IconButton
                  size="small"
                  onClick={() => setSidebarCollapsed(false)}
                  aria-label="Expand sidebar"
                  sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
                >
                  <ChevronRight size={18} />
                </IconButton>
              </Box>
            )}

            {/* Navigation links with section scroll support & active highlighting */}
            <Stack spacing={0.5}>
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = activeSection === item.id

                return (
                  <Tooltip
                    key={item.id}
                    title={sidebarCollapsed ? item.label : ''}
                    placement="right"
                    arrow
                  >
                    <button
                      type="button"
                      className={`nav-item ${isActive ? 'active' : ''}`}
                      onClick={() => handleNavClick(item)}
                      style={{ border: 'none' }}
                    >
                      <Icon
                        size={19}
                        color={isActive ? 'var(--primary-color)' : 'currentColor'}
                      />
                      {!sidebarCollapsed && <span>{item.label}</span>}
                    </button>
                  </Tooltip>
                )
              })}
            </Stack>
          </Box>

          {/* Sidebar Footer: Theme Toggle & Vendor Profile Card */}
          <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
            {/* Theme Toggle & Store Status quick bar in sidebar */}
            <Stack
              direction="row"
              spacing={1}
              sx={{
                justifyContent: sidebarCollapsed ? 'center' : 'space-between',
                alignItems: 'center',
                mb: 1.5,
              }}
            >
              <ThemeToggle size="small" />
              {!sidebarCollapsed && (
                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>
                  Theme Mode
                </Typography>
              )}
            </Stack>

            {!sidebarCollapsed ? (
              <Box
                sx={{
                  p: 1.25,
                  borderRadius: '12px',
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark'
                      ? 'rgba(255, 255, 255, 0.03)'
                      : 'rgba(0, 0, 0, 0.03)',
                  border: '1px solid',
                  borderColor: 'divider',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', minWidth: 0 }}>
                  <Avatar
                    src={vendorProfile.avatar}
                    sx={{ width: 32, height: 32, border: '1px solid', borderColor: 'primary.main' }}
                  />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.primary',
                        fontWeight: 700,
                        fontSize: '0.8rem',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {vendorProfile.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
                      {vendorProfile.vendorId}
                    </Typography>
                  </Box>
                </Stack>

                <IconButton
                  size="small"
                  onClick={handleLogout}
                  aria-label="Log out"
                  sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}
                >
                  <LogOut size={16} />
                </IconButton>
              </Box>
            ) : (
              <Box sx={{ textAlign: 'center' }}>
                <IconButton
                  onClick={handleLogout}
                  aria-label="Log out"
                  sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}
                >
                  <LogOut size={18} />
                </IconButton>
              </Box>
            )}
          </Box>
        </Box>
      )}

      {/* Main Content Area */}
      <Box className="main-content-wrapper">
        {/* Top Navbar */}
        {!isLoginPage && (
          <Box className="top-navbar">
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <IconButton
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle mobile menu"
                sx={{ display: { xs: 'inline-flex', md: 'none' }, color: 'text.primary' }}
              >
                <MenuIcon size={20} />
              </IconButton>

              {/* Quick Command Trigger Bar */}
              <Box
                onClick={() => setIsCommandOpen(true)}
                sx={{
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  p: '6px 14px',
                  borderRadius: '10px',
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark'
                      ? 'rgba(255, 255, 255, 0.04)'
                      : 'rgba(0, 0, 0, 0.04)',
                  border: '1px solid',
                  borderColor: 'divider',
                  minWidth: { xs: 150, sm: 260, md: 320 },
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    borderColor: 'primary.main',
                  },
                }}
              >
                <Search size={15} color="var(--primary-color)" />
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.82rem',
                    flex: 1,
                    display: { xs: 'none', sm: 'block' },
                  }}
                >
                  Search products, khata dues...
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.82rem',
                    flex: 1,
                    display: { xs: 'block', sm: 'none' },
                  }}
                >
                  Search...
                </Typography>
                <Chip
                  label="⌘K"
                  size="small"
                  sx={{
                    height: '20px',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    backgroundColor: 'divider',
                    color: 'text.secondary',
                  }}
                />
              </Box>
            </Stack>

            {/* Right Nav Actions: Store Status Toggle + Dark/Light Mode + Profile */}
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
              {/* Store Status Toggle (Online / Offline) */}
              <StoreStatusToggle />

              {/* Theme Mode Toggle (Sun/Moon) */}
              <ThemeToggle />

              {/* Profile Avatar Button */}
              <IconButton
                onClick={handleOpenProfileMenu}
                aria-label="Open profile menu"
                sx={{ p: 0.5, border: '1.5px solid', borderColor: 'divider' }}
              >
                <Avatar
                  src={vendorProfile.avatar}
                  sx={{ width: 34, height: 34 }}
                />
              </IconButton>

              {/* Profile Dropdown Menu */}
              <Menu
                anchorEl={profileAnchorEl}
                open={Boolean(profileAnchorEl)}
                onClose={handleCloseProfileMenu}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              >
                <Box sx={{ p: 1.5 }}>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {vendorProfile.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {vendorProfile.email}
                  </Typography>
                </Box>
                <Divider sx={{ my: 0.5 }} />
                <MenuItem onClick={handleCloseProfileMenu}>
                  <ListItemIcon sx={{ color: 'primary.main' }}>
                    <Store size={16} />
                  </ListItemIcon>
                  <ListItemText primary="Store Profile & Settings" />
                </MenuItem>
                <MenuItem onClick={handleCloseProfileMenu}>
                  <ListItemIcon sx={{ color: 'secondary.main' }}>
                    <BarChart3 size={16} />
                  </ListItemIcon>
                  <ListItemText primary="Sales Statements" />
                </MenuItem>
                <Divider sx={{ my: 0.5 }} />
                <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                  <ListItemIcon sx={{ color: 'error.main' }}>
                    <LogOut size={16} />
                  </ListItemIcon>
                  <ListItemText primary="Sign Out" />
                </MenuItem>
              </Menu>
            </Stack>
          </Box>
        )}

        {/* Dynamic Route Pages with AnimatePresence */}
        <Box className={isLoginPage ? '' : 'content-body'}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </AnimatePresence>
        </Box>
      </Box>

      {/* Global Store Offline Confirmation Modal */}
      <StoreOfflineModal />

      {/* Global Command Palette */}
      <CommandPalette
        open={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        inventory={initialInventory}
        lending={lendingActivities}
        schemes={festivalSchemes}
        onSelectAction={(act) => {
          if (act.id === 'act-1') {
            // Handled via dashboard
          }
        }}
      />
    </Box>
  )
}

export default App
