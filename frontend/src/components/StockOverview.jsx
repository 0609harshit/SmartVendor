import { Card, CardHeader, CardContent, Typography, Box, Stack } from '@mui/material';
import {
  BuildOutlined,
  BoltOutlined,
  FlashOnOutlined,
  EngineeringOutlined,
  HandymanOutlined,
} from '@mui/icons-material';
import { stockOverviewData } from '../mockData';
import { AnimatedProgressBar, StaggerGroup, StaggerItem } from '../AnimatedComponents';
import { motion } from 'framer-motion';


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
        <StaggerGroup>
          <Stack spacing={2.5}>
            {stockOverviewData.map((item) => {
              const progressColor = getStatusColor(item.status);
              const barColor = progressColor === 'success' ? '#10b981' : progressColor === 'warning' ? '#fbbf24' : '#f87171';
              
              return (
                <StaggerItem key={item.id}>
                  <motion.div whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }} style={{ borderRadius: 8, padding: 4 }}>
                    <Box>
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
                    <AnimatedProgressBar
                      value={item.percentage}
                      color={barColor}
                      bgColor="#f1f5f9"
                    />
                  </Box>
                </Box>
                    </Box>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </Stack>
        </StaggerGroup>
      </CardContent>
    </Card>
  );
}
