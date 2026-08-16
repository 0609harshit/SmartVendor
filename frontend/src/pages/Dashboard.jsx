import { Grid, Box, Stack } from '@mui/material';
import WelcomeBanner from '../components/WelcomeBanner';
import OverviewCards from '../components/OverviewCards';
import InventoryOverview from '../components/InventoryOverview';
import LendingActivity from '../components/LendingActivity';
import PaymentOverview from '../components/PaymentOverview';
import SchemeSuggestions from '../components/SchemeSuggestions';
import QuickActions from '../components/QuickActions';
import SmartSuggestions from '../components/SmartSuggestions';
import NotificationsPanel from '../components/NotificationsPanel';
import StockOverview from '../components/StockOverview';
import { PageTransition, AnimatedSection } from '../AnimatedComponents';

export default function Dashboard({
  setActiveTab,
  notifications,
  onMarkRead,
  onMarkAllRead,
  onApplyScheme,
  onAddProduct,
  onLendProduct,
  onRecordPayment,
  onUpdateStock,
  onCreateScheme,
  onSendNotification,
}) {
  return (
    <PageTransition>
    <Box sx={{ width: '100%' }}>
      {/* 1. Welcome / Hero Section */}
      <AnimatedSection delay={0}>
        <WelcomeBanner onAddProduct={onAddProduct} onLendProduct={onLendProduct} />
      </AnimatedSection>

      {/* 2. Business Overview Summary Cards */}
      <AnimatedSection delay={0.08}>
        <OverviewCards />
      </AnimatedSection>

      {/* 3. Main Dashboard Columns */}
      <Grid container spacing={3}>
        
        {/* Left Side: Inventory, Lending, Payments and Schemes */}
        <Grid item xs={12} lg={8}>
          <AnimatedSection delay={0.15} style={{ height: '100%' }}>
          <Stack spacing={3}>
            
            {/* Inventory Table Widget */}
            <InventoryOverview setActiveTab={setActiveTab} />
            
            {/* Recent Lending Activities Widget */}
            <LendingActivity setActiveTab={setActiveTab} />
            
            {/* Payments Trends & Schemes Grid */}
            <Grid container spacing={3}>
              <Grid item xs={12} md={5.5}>
                <PaymentOverview setActiveTab={setActiveTab} />
              </Grid>
              <Grid item xs={12} md={6.5}>
                <SchemeSuggestions onApplyScheme={onApplyScheme} setActiveTab={setActiveTab} />
              </Grid>
            </Grid>

          </Stack>
          </AnimatedSection>
        </Grid>

        {/* Right Side: Quick Actions, AI Smart Suggestions, Alerts, Stock Glance */}
        <Grid item xs={12} lg={4}>
          <AnimatedSection delay={0.22} style={{ height: '100%' }}>
          <Stack spacing={3}>
            
            {/* Quick Actions Panel */}
            <QuickActions
              onAddProduct={onAddProduct}
              onLendProduct={onLendProduct}
              onRecordPayment={onRecordPayment}
              onUpdateStock={onUpdateStock}
              onCreateScheme={onCreateScheme}
              onSendNotification={onSendNotification}
            />

            {/* Smart AI Suggestions Panel */}
            <SmartSuggestions />

            {/* Live Alerts & Messages Tabs Panel */}
            <NotificationsPanel
              notifications={notifications}
              onMarkRead={onMarkRead}
              onMarkAllRead={onMarkAllRead}
            />

            {/* Stock capacities and progress bars */}
            <StockOverview />

          </Stack>
          </AnimatedSection>
        </Grid>

      </Grid>
    </Box>
    </PageTransition>
  );
}
