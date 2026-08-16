import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import {
  Inventory2Outlined,
  SwapHorizOutlined,
  AccountBalanceOutlined,
  HourglassEmptyOutlined,
  TrendingUpOutlined,
  ArrowUpward,
  ArrowDownward,
} from '@mui/icons-material';
import { overviewStats } from '../mockData';

const iconMap = {
  'products-listed': <Inventory2Outlined sx={{ fontSize: 24 }} />,
  'currently-lent': <SwapHorizOutlined sx={{ fontSize: 24 }} />,
  'inventory-value': <AccountBalanceOutlined sx={{ fontSize: 24 }} />,
  'pending-payments': <HourglassEmptyOutlined sx={{ fontSize: 24 }} />,
  'total-revenue': <TrendingUpOutlined sx={{ fontSize: 24 }} />,
};

export default function OverviewCards() {
  return (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      {overviewStats.map((stat) => {
        const isTrendUp = stat.trend === 'up';
        const isPendingPayments = stat.id === 'pending-payments';
        // Note: For pending payments, a downward trend is positive, upward is negative
        const trendColor = isTrendUp 
          ? (isPendingPayments ? 'warning.main' : 'success.main') 
          : (isPendingPayments ? 'success.main' : 'error.main');
        
        return (
          <Grid item xs={12} sm={6} md={4} lg={2.4} key={stat.id}>
            <Card
              sx={{
                height: '100%',
                position: 'relative',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 12px 20px -10px rgba(15, 23, 42, 0.08)',
                  borderColor: 'primary.light',
                },
              }}
            >
              <CardContent sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  {/* Icon Container with subtle background tint */}
                  <Box
                    sx={{
                      p: 1.25,
                      borderRadius: 2.5,
                      backgroundColor: `${stat.color}0a`, // 10% opacity
                      color: stat.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {iconMap[stat.id] || <Inventory2Outlined />}
                  </Box>
                  
                  {/* Trend Indicator */}
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      px: 1,
                      py: 0.25,
                      borderRadius: 1.5,
                      backgroundColor: `${trendColor}0e`, // 14% opacity
                      color: trendColor,
                    }}
                  >
                    {isTrendUp ? (
                      <ArrowUpward sx={{ fontSize: 12, mr: 0.25 }} />
                    ) : (
                      <ArrowDownward sx={{ fontSize: 12, mr: 0.25 }} />
                    )}
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>
                      {stat.id === 'pending-payments' ? 'Active' : (isTrendUp ? 'Up' : 'Down')}
                    </Typography>
                  </Box>
                </Box>

                {/* Metric values */}
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600, mb: 0.5 }}>
                  {stat.title}
                </Typography>
                
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    color: 'text.primary',
                    lineHeight: 1.1,
                    mb: 1,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {stat.value}
                </Typography>

                <Typography
                  variant="caption"
                  sx={{
                    color: isTrendUp ? 'success.dark' : 'text.secondary',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  {stat.subtitle}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}
