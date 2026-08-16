import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  Box,
  Grid,
  Snackbar,
  Alert,
  Stack,
} from '@mui/material'
import {
  AnimatedSection,
  PageTransition,
} from '../AnimatedComponents'
import { WelcomeBanner } from '../components/WelcomeBanner'
import { OverviewCards } from '../components/OverviewCards'
import { InventoryOverview } from '../components/InventoryOverview'
import { LendingActivity } from '../components/LendingActivity'
import { PaymentOverview } from '../components/PaymentOverview'
import { SchemeSuggestions } from '../components/SchemeSuggestions'
import { QuickActions } from '../components/QuickActions'
import { SmartSuggestions } from '../components/SmartSuggestions'
import { NotificationsPanel } from '../components/NotificationsPanel'
import { StockOverview } from '../components/StockOverview'
import { BusinessActivityTimeline } from '../components/BusinessActivityTimeline'
import { AddProductModal } from '../components/AddProductModal'
import { CommandPalette } from '../components/CommandPalette'

import {
  vendorProfile,
  overviewStats as initialOverviewStats,
  initialInventory,
  lendingActivities as initialLending,
  paymentStats as initialPaymentStats,
  festivalSchemes,
  initialNotifications,
  smartSuggestions as initialSuggestions,
  stockOverviewCategories,
} from '../mockData'

export function Dashboard() {
  const location = useLocation()

  // Application State
  const [vendor, setVendor] = useState(vendorProfile)
  const [inventory, setInventory] = useState(initialInventory)
  const [lending, setLending] = useState(initialLending)
  const [paymentStats, setPaymentStats] = useState(initialPaymentStats)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [suggestions, setSuggestions] = useState(initialSuggestions)

  // Dialog & Toast States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isCommandOpen, setIsCommandOpen] = useState(false)
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' })

  // Handle URL hash changes and smooth scroll to section
  useEffect(() => {
    const hash = location.hash ? location.hash.replace('#', '') : ''
    if (hash) {
      const targetId = `${hash}-section`
      const el = document.getElementById(targetId) || document.getElementById(hash)
      if (el) {
        const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
        setTimeout(() => {
          el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
        }, 80)
      }
    }
  }, [location.hash])

  const showToast = (message, severity = 'success') => {
    setToast({ open: true, message, severity })
  }

  const handleCloseToast = () => {
    setToast((prev) => ({ ...prev, open: false }))
  }

  // Action Handlers
  const handleAddProduct = (newProduct) => {
    setInventory((prev) => [newProduct, ...prev])
    showToast(`Added "${newProduct.name}" to inventory!`, 'success')
  }

  const handleRestockItem = (itemId, amount = 20) => {
    setInventory((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          const newStock = item.stock + amount
          const newStatus = newStock <= item.minStock ? 'low_stock' : 'in_stock'
          return { ...item, stock: newStock, status: newStatus }
        }
        return item
      })
    )
    showToast(`Restocked +${amount} units successfully!`, 'success')
  }

  const handleSendReminder = (item) => {
    showToast(`WhatsApp reminder sent to ${item.customer} (${item.phone})`, 'info')
  }

  const handleRecordPayment = (item) => {
    setLending((prev) => prev.filter((l) => l.id !== item.id))
    setVendor((prev) => ({
      ...prev,
      currentBalance: prev.currentBalance + item.amount,
    }))
    setPaymentStats((prev) => ({
      ...prev,
      totalReceived: prev.totalReceived + item.amount,
      totalPending: Math.max(0, prev.totalPending - item.amount),
      transactions: [
        {
          id: `TXN-${Date.now().toString().slice(-4)}`,
          customer: item.customer,
          mode: 'Khata Repayment',
          amount: item.amount,
          time: 'Just now',
          status: 'success',
          category: 'Store Credit Settlement',
        },
        ...prev.transactions,
      ],
    }))
    showToast(`Recorded ₹${item.amount.toLocaleString()} payment from ${item.customer}!`, 'success')
  }

  const handleApplyScheme = (scheme) => {
    showToast(`Wholesale scheme "${scheme.title}" applied with code ${scheme.code}!`, 'success')
  }

  const handleApplySuggestion = (suggestion) => {
    if (suggestion.type === 'inventory') {
      handleRestockItem('INV-103', 25)
      handleRestockItem('INV-106', 30)
    } else if (suggestion.type === 'lending') {
      showToast('Automated WhatsApp payment links dispatched to all 3 pending customers!', 'success')
    } else {
      showToast('Combo promotion bundle activated at POS checkout counter!', 'success')
    }
    setSuggestions((prev) => prev.filter((s) => s.id !== suggestion.id))
  }

  const handleDismissSuggestion = (id) => {
    setSuggestions((prev) => prev.filter((s) => s.id !== id))
    showToast('Suggestion dismissed', 'info')
  }

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
    showToast('All notifications marked as read', 'info')
  }

  const handleDismissNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const handleExportReport = () => {
    showToast('Financial ledger and stock report exported (CSV)', 'success')
  }

  const handleSelectCommand = (action) => {
    if (action.type === 'toggle_palette') {
      setIsCommandOpen((prev) => !prev)
    } else if (action.id === 'act-1') {
      setIsAddModalOpen(true)
    } else if (action.id === 'act-2') {
      showToast('Opened POS register terminal', 'info')
    } else if (action.id === 'act-3') {
      handleExportReport()
    } else if (action.type === 'product') {
      showToast(`Selected product: ${action.item.name}`, 'info')
    } else if (action.type === 'lending') {
      showToast(`Selected khata customer: ${action.item.customer}`, 'info')
    } else if (action.type === 'scheme') {
      handleApplyScheme(action.item)
    }
  }

  return (
    <PageTransition>
      <Box sx={{ pb: 6, pt: 1 }}>
        <Stack spacing={3}>
          {/* 1. Overview Section: Welcome Banner, Metrics & Quick Actions */}
          <Box id="overview-section">
            <Stack spacing={3}>
              <AnimatedSection delay={0}>
                <WelcomeBanner
                  vendor={vendor}
                  onAddProduct={() => setIsAddModalOpen(true)}
                  onExportReport={handleExportReport}
                />
              </AnimatedSection>

              <AnimatedSection delay={0.08}>
                <OverviewCards stats={initialOverviewStats} />
              </AnimatedSection>

              <AnimatedSection delay={0.14}>
                <QuickActions
                  onAddProduct={() => setIsAddModalOpen(true)}
                  onOpenKhataReminder={() => showToast('Opening bulk Khata WhatsApp manager', 'info')}
                  onNewSale={() => showToast('Instant POS Bill Generator Opened', 'success')}
                  onOpenSchemes={() => {
                    const el = document.getElementById('schemes-section')
                    const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    el?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
                  }}
                  onOpenAnalytics={() => {
                    const el = document.getElementById('analytics-section')
                    const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    el?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
                  }}
                  onOpenCommandPalette={() => setIsCommandOpen(true)}
                />
              </AnimatedSection>
            </Stack>
          </Box>

          {/* 2. Operations & Insights Grid Split */}
          <Grid container spacing={3}>
            {/* Left Primary Operations Column */}
            <Grid size={{ xs: 12, lg: 8 }}>
              <Stack spacing={3}>
                {/* Inventory & Stock Section */}
                <Box id="inventory-section">
                  <AnimatedSection delay={0.20}>
                    <InventoryOverview
                      inventory={inventory}
                      onRestockItem={handleRestockItem}
                      onAddProduct={() => setIsAddModalOpen(true)}
                    />
                  </AnimatedSection>
                </Box>

                {/* Lending / Khata Customer Ledger Section */}
                <Box id="lending-section">
                  <AnimatedSection delay={0.26}>
                    <LendingActivity
                      lending={lending}
                      onSendReminder={handleSendReminder}
                      onRecordPayment={handleRecordPayment}
                    />
                  </AnimatedSection>
                </Box>

                {/* Activity & Operations Stream */}
                <AnimatedSection delay={0.32}>
                  <BusinessActivityTimeline
                    lending={lending}
                    paymentStats={paymentStats}
                    notifications={notifications}
                  />
                </AnimatedSection>
              </Stack>
            </Grid>

            {/* Right Secondary Insights & Analytics Column */}
            <Grid size={{ xs: 12, lg: 4 }}>
              <Stack spacing={3}>
                <AnimatedSection delay={0.20}>
                  <SmartSuggestions
                    suggestions={suggestions}
                    onApplySuggestion={handleApplySuggestion}
                    onDismissSuggestion={handleDismissSuggestion}
                  />
                </AnimatedSection>

                {/* Store Analytics & Payment Overview Section */}
                <Box id="analytics-section">
                  <AnimatedSection delay={0.26}>
                    <PaymentOverview paymentStats={paymentStats} />
                  </AnimatedSection>
                </Box>

                <AnimatedSection delay={0.32}>
                  <StockOverview categories={stockOverviewCategories} />
                </AnimatedSection>

                <AnimatedSection delay={0.38}>
                  <NotificationsPanel
                    notifications={notifications}
                    onMarkAllAsRead={handleMarkAllNotificationsRead}
                    onDismissNotification={handleDismissNotification}
                    onNotificationClick={(n) => showToast(`Viewed alert: ${n.title}`, 'info')}
                  />
                </AnimatedSection>
              </Stack>
            </Grid>
          </Grid>

          {/* 3. Festival & Wholesale Margin Schemes Section */}
          <Box id="schemes-section">
            <AnimatedSection delay={0.44}>
              <SchemeSuggestions
                schemes={festivalSchemes}
                onApplyScheme={handleApplyScheme}
              />
            </AnimatedSection>
          </Box>
        </Stack>

        {/* Global Modals & Dialogs */}
        <AddProductModal
          open={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSave={handleAddProduct}
        />

        <CommandPalette
          open={isCommandOpen}
          onClose={() => setIsCommandOpen(false)}
          inventory={inventory}
          lending={lending}
          schemes={festivalSchemes}
          onSelectAction={handleSelectCommand}
        />

        {/* Feedback Snackbar */}
        <Snackbar
          open={toast.open}
          autoHideDuration={3500}
          onClose={handleCloseToast}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            onClose={handleCloseToast}
            severity={toast.severity}
            variant="filled"
            sx={{
              borderRadius: '12px',
              fontWeight: 600,
              fontSize: '0.85rem',
              boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
            }}
          >
            {toast.message}
          </Alert>
        </Snackbar>
      </Box>
    </PageTransition>
  )
}

export default Dashboard
