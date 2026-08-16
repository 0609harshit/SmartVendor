import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Box,
  Typography,
  Divider,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from '@mui/material';
import {
  ArrowForward,
  TrendingUp,
  AddCircleOutlined,
  RemoveCircleOutlined,
  MonetizationOnOutlined,
  HourglassEmptyOutlined,
  ReportProblemOutlined,
} from '@mui/icons-material';
import { paymentStats } from '../mockData';

export default function PaymentOverview({ setActiveTab }) {
  const { totalReceived, pendingAmount, overdueAmount, transactions, chartData } = paymentStats;

  const svgRef = useRef(null);
  const isInView = useInView(svgRef, { once: true, margin: "-50px" });

  // Render SVG chart path coordinates
  // Width of viewBox is 500, Height is 150
  // X values: Mar=50, Apr=130, May=210, Jun=290, Jul=370, Aug=450
  // Y values are mapped: 120 (max height) is mapped to 400,000, 0 is at bottom (Y=130)
  // Formula: Y = 130 - (received / 400000) * 110
  const points = chartData.map((d, index) => {
    const x = 50 + index * 80;
    const y = 130 - (d.received / 400000) * 100;
    return { x, y, label: d.label, val: d.received };
  });

  const pathD = points.reduce((acc, p, index) => {
    return index === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  const areaD = `${pathD} L ${points[points.length - 1].x} 130 L ${points[0].x} 130 Z`;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardHeader
        title={
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Payment Overview
          </Typography>
        }
        subheader="Collections, settlements, and refund streams"
        sx={{ pb: 1 }}
      />
      <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
        
        {/* Metric Boxes Grid */}
        <Grid container spacing={2}>
          <Grid item xs={4}>
            <Box sx={{ p: 2, borderRadius: 3, backgroundColor: 'success.light' + '0c', border: '1px solid', borderColor: 'success.light' + '1e', textAlign: 'center' }}>
              <MonetizationOnOutlined sx={{ color: 'success.main', mb: 0.5, fontSize: 20 }} />
              <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', fontWeight: 600 }}>
                Total Received
              </Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'success.dark' }}>
                {totalReceived}
              </Typography>
            </Box>
          </Grid>
          
          <Grid item xs={4}>
            <Box sx={{ p: 2, borderRadius: 3, backgroundColor: 'warning.light' + '0c', border: '1px solid', borderColor: 'warning.light' + '1e', textAlign: 'center' }}>
              <HourglassEmptyOutlined sx={{ color: 'warning.main', mb: 0.5, fontSize: 20 }} />
              <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', fontWeight: 600 }}>
                Pending
              </Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'warning.dark' }}>
                {pendingAmount}
              </Typography>
            </Box>
          </Grid>
          
          <Grid item xs={4}>
            <Box sx={{ p: 2, borderRadius: 3, backgroundColor: 'error.light' + '0c', border: '1px solid', borderColor: 'error.light' + '1e', textAlign: 'center' }}>
              <ReportProblemOutlined sx={{ color: 'error.main', mb: 0.5, fontSize: 20 }} />
              <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', fontWeight: 600 }}>
                Overdue
              </Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'error.dark' }}>
                {overdueAmount}
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Custom SVG Line Chart */}
        <Box sx={{ width: '100%', mt: 1, position: 'relative' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <TrendingUp sx={{ color: 'primary.main', fontSize: 18 }} />
              Revenue Growth (6 Months)
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
              Max: ₹4.0L
            </Typography>
          </Box>
          
          <Box
            ref={svgRef}
            sx={{
              height: 160,
              width: '100%',
              backgroundColor: '#f8fafc',
              borderRadius: 3,
              p: 1,
              border: '1px solid #f1f5f9',
            }}
          >
            <svg viewBox="0 0 500 150" width="100%" height="100%" style={{ overflow: 'visible' }}>
              <defs>
                <linearGradient id="chart-area-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.00" />
                </linearGradient>
              </defs>

              {/* Horizontal grid lines */}
              <line x1="40" y1="30" x2="460" y2="30" stroke="#e2e8f0" strokeDasharray="3,3" />
              <line x1="40" y1="80" x2="460" y2="80" stroke="#e2e8f0" strokeDasharray="3,3" />
              <line x1="40" y1="130" x2="460" y2="130" stroke="#cbd5e1" strokeWidth="1" />

              {/* Gradient Shaded Area */}
              <motion.path 
                d={areaD} 
                fill="url(#chart-area-grad)" 
                initial={{ opacity: 0 }} 
                animate={isInView ? { opacity: 1 } : { opacity: 0 }} 
                transition={{ duration: 0.8, delay: 0.5 }} 
              />

              {/* Connecting Line */}
              <motion.path 
                d={pathD} 
                fill="none" 
                stroke="#4f46e5" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                initial={{ pathLength: 0 }} 
                animate={isInView ? { pathLength: 1 } : { pathLength: 0 }} 
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} 
              />

              {/* Data points */}
              {points.map((p, idx) => (
                <g key={idx} className="chart-marker">
                  <motion.circle 
                    cx={p.x} 
                    cy={p.y} 
                    r="5" 
                    fill="#ffffff" 
                    stroke="#4f46e5" 
                    strokeWidth="2.5" 
                    initial={{ r: 0, opacity: 0 }} 
                    animate={isInView ? { r: 5, opacity: 1 } : { r: 0 }} 
                    transition={{ delay: 0.8 + idx * 0.1 }} 
                  />
                  {/* Tooltip value */}
                  <text
                    x={p.x}
                    y={p.y - 12}
                    textAnchor="middle"
                    fill="#1e293b"
                    fontSize="9px"
                    fontWeight="700"
                  >
                    ₹{(p.val / 1000).toFixed(0)}k
                  </text>
                  {/* X Axis Label */}
                  <text
                    x={p.x}
                    y="146"
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="10px"
                    fontWeight="600"
                  >
                    {p.label}
                  </text>
                </g>
              ))}
            </svg>
          </Box>
        </Box>

        <Divider />

        {/* Recent Transactions List */}
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary', mb: 1 }}>
            Recent Transactions
          </Typography>
          
          <List disablePadding>
            {transactions.map((tx, index) => {
              const isReceived = tx.type === 'received';
              return (
                <ListItem
                  key={tx.id}
                  component={motion.li}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  disableGutters
                  sx={{
                    py: 1,
                    px: 1.5,
                    borderRadius: 2,
                    mb: 0.75,
                    '&:hover': { backgroundColor: '#f8fafc' },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    {isReceived ? (
                      <AddCircleOutlined sx={{ color: 'success.main', fontSize: 18 }} />
                    ) : (
                      <RemoveCircleOutlined sx={{ color: 'error.main', fontSize: 18 }} />
                    )}
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                          {tx.description}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 700,
                            color: isReceived ? 'success.dark' : 'error.dark',
                          }}
                        >
                          {tx.amount}
                        </Typography>
                      </Box>
                    }
                    secondary={
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                        {tx.time}
                      </Typography>
                    }
                  />
                </ListItem>
              );
            })}
          </List>
        </Box>

        {/* View All Button */}
        <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            size="small"
            color="primary"
            endIcon={<ArrowForward />}
            onClick={() => setActiveTab('Payments')}
            sx={{
              fontWeight: 600,
              '&:hover': {
                backgroundColor: 'rgba(79, 70, 229, 0.04)',
                transform: 'translateX(4px)',
              },
              transition: 'transform 0.2s, background-color 0.2s',
            }}
          >
            Manage Payments
          </Button>
        </Box>

      </CardContent>
    </Card>
  );
}
