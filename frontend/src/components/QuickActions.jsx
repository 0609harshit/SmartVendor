import { Card, CardHeader, CardContent, Grid, Button, Typography, Box } from '@mui/material';
import {
  AddCircleOutlined,
  SwapHoriz,
  PaymentOutlined,
  EditNote,
  CampaignOutlined,
  SendOutlined,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { hover, tap } from '../motion';
import { StaggerGroup, StaggerItem } from '../AnimatedComponents';

const actions = [
  {
    id: 'add-product',
    title: 'Add Product',
    icon: <AddCircleOutlined sx={{ fontSize: 24 }} />,
    color: '#4f46e5', // Indigo
    handlerKey: 'onAddProduct',
    caption: 'Catalog item',
  },
  {
    id: 'lend-product',
    title: 'Lend Product',
    icon: <SwapHoriz sx={{ fontSize: 24 }} />,
    color: '#0d9488', // Teal
    handlerKey: 'onLendProduct',
    caption: 'New rental',
  },
  {
    id: 'record-payment',
    title: 'Record Payment',
    icon: <PaymentOutlined sx={{ fontSize: 24 }} />,
    color: '#10b981', // Emerald
    handlerKey: 'onRecordPayment',
    caption: 'Collect fees',
  },
  {
    id: 'update-stock',
    title: 'Update Stock',
    icon: <EditNote sx={{ fontSize: 24 }} />,
    color: '#f59e0b', // Amber
    handlerKey: 'onUpdateStock',
    caption: 'Count items',
  },
  {
    id: 'create-scheme',
    title: 'Create Scheme',
    icon: <CampaignOutlined sx={{ fontSize: 24 }} />,
    color: '#8b5cf6', // Purple
    handlerKey: 'onCreateScheme',
    caption: 'Festive offer',
  },
  {
    id: 'send-notif',
    title: 'Send Alert',
    icon: <SendOutlined sx={{ fontSize: 24 }} />,
    color: '#06b6d4', // Cyan
    handlerKey: 'onSendNotification',
    caption: 'SMS / Email',
  },
];

export default function QuickActions(props) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardHeader
        title={
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Quick Actions
          </Typography>
        }
        subheader="Common store operations"
        sx={{ pb: 1 }}
      />
      <CardContent sx={{ p: 2 }}>
        <StaggerGroup staggerDelay={0.1}>
          <Grid container spacing={2}>
            {actions.map((act) => (
              <StaggerItem key={act.id}>
                <Grid item xs={6} sm={4}>
                  <motion.div
                    whileHover={hover.action}
                    whileTap={tap.button}
                  >
                    <Button
                variant="outlined"
                fullWidth
                onClick={props[act.handlerKey]}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  p: 2,
                  height: 96,
                  borderRadius: 3.5,
                  borderColor: 'divider',
                  backgroundColor: 'background.paper',
                  color: 'text.primary',
                  '&:hover': {
                    borderColor: act.color,
                    backgroundColor: `${act.color}05`, // 2% opacity background
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
                    '& .action-icon-box': {
                      backgroundColor: `${act.color}15`,
                      color: act.color,
                    },
                  },
                  transition: 'all 0.2s',
                  textTransform: 'none',
                }}
              >
                <Box
                  className="action-icon-box"
                  sx={{
                    p: 1,
                    borderRadius: 2,
                    backgroundColor: '#f8fafc',
                    color: 'text.secondary',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 1,
                    transition: 'all 0.2s',
                  }}
                >
                  {act.icon}
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8rem', lineHeight: 1.1 }}>
                  {act.title}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500, fontSize: '0.68rem', mt: 0.25 }}>
                  {act.caption}
                </Typography>
              </Button>
                  </motion.div>
                </Grid>
              </StaggerItem>
            ))}
          </Grid>
        </StaggerGroup>
      </CardContent>
    </Card>
  );
}
