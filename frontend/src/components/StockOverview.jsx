import { Card, CardHeader, CardContent, Typography, Box, LinearProgress, Stack } from '@mui/material';
import {
  BuildOutlined,
  BoltOutlined,
  FlashOnOutlined,
  EngineeringOutlined,
  HandymanOutlined,
} from '@mui/icons-material';
import { stockOverviewData } from '../mockData';

const iconMap = {
  'Build': <BuildOutlined fontSize="small" />,
  'Power': <BoltOutlined fontSize="small" />,
  'Flash': <FlashOnOutlined fontSize="small" />,
  'Engineering': <EngineeringOutlined fontSize="small" />,
  'Handyman': <HandymanOutlined fontSize="small" />,
};

const getStatusColor = (status) => {
  switch (status) {
    case 'Available':
      return 'success';
    case 'Low Stock':
      return 'warning';
    case 'Critical':
      return 'error';
    default:
      return 'primary';
  }
};

export default function StockOverview() {
  return (
    <Card sx={{ height: '100%' }}>
      <CardHeader
        title={
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Stock at a Glance
          </Typography>
        }
        subheader="Capacity utilization & availability"
        sx={{ pb: 1 }}
      />
      <CardContent sx={{ p: 2.5 }}>
        <Stack spacing={2.5}>
          {stockOverviewData.map((item) => {
            const progressColor = getStatusColor(item.status);
            
            return (
              <Box key={item.id}>
                {/* Header info */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                      sx={{
                        p: 1,
                        borderRadius: 2,
                        backgroundColor: 'background.default',
                        color: 'text.secondary',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid #f1f5f9',
                      }}
                    >
                      {iconMap[item.iconName] || <BuildOutlined fontSize="small" />}
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        {item.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                        {item.status}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                      {item.available} / {item.total} available
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                      {item.lent} lent ({item.percentage.toFixed(0)}% available)
                    </Typography>
                  </Box>
                </Box>

                {/* Progress bar */}
                <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ flexGrow: 1 }}>
                    <LinearProgress
                      variant="determinate"
                      value={item.percentage}
                      color={progressColor}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: '#f1f5f9',
                        '& .MuiLinearProgress-bar': {
                          borderRadius: 4,
                          background: progressColor === 'success' 
                            ? 'linear-gradient(90deg, #10b981 0%, #059669 100%)'
                            : progressColor === 'warning'
                            ? 'linear-gradient(90deg, #fbbf24 0%, #d97706 100%)'
                            : 'linear-gradient(90deg, #f87171 0%, #dc2626 100%)',
                        },
                      }}
                    />
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Stack>
      </CardContent>
    </Card>
  );
}
