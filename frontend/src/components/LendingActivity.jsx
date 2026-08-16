import {
  Card,
  CardHeader,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Box,
  Typography,
  Alert,
} from '@mui/material';
import { ArrowForward, WarningAmber } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { lendingActivities } from '../mockData';

// Helper to style lending status chips
const getLendingStatusChip = (status) => {
  switch (status) {
    case 'Active':
      return <Chip label="Active" color="info" size="small" variant="filled" sx={{ color: '#ffffff' }} />;
    case 'Returned':
      return <Chip label="Returned" color="success" size="small" variant="outlined" sx={{ borderWidth: 1.5 }} />;
    case 'Overdue':
      return <Chip label="Overdue" color="error" size="small" variant="filled" sx={{ color: '#ffffff' }} />;
    case 'Pending':
      return <Chip label="Pending" color="warning" size="small" variant="outlined" sx={{ borderWidth: 1.5 }} />;
    default:
      return <Chip label={status} size="small" />;
  }
};

export default function LendingActivity({ setActiveTab }) {
  // Check if there is any overdue activity
  const overdueActivity = lendingActivities.find((act) => act.status === 'Overdue');
  
  // Slice to show first 4 items in dashboard preview
  const displayActivities = lendingActivities.slice(0, 4);

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardHeader
        title={
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Recent Lending Activity
          </Typography>
        }
        subheader="Active hire agreements and status updates"
        sx={{ pb: 1 }}
      />
      
      <CardContent sx={{ p: 0, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Proactive Overdue Alert Panel */}
        <AnimatePresence>
          {overdueActivity && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.4 }}
              exit={{ opacity: 0, height: 0 }}
            >
              <Box sx={{ px: 2, pb: 2 }}>
            <Alert
              severity="error"
              icon={<WarningAmber fontSize="small" />}
              sx={{
                borderRadius: 2.5,
                border: '1px solid rgba(239, 68, 68, 0.2)',
                backgroundColor: 'rgba(239, 68, 68, 0.04)',
                '& .MuiAlert-message': { width: '100%' },
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, color: 'error.dark' }}>
                  Attention: "{overdueActivity.productName}" lent to {overdueActivity.customerName} is {overdueActivity.overdueDays} days overdue.
                </Typography>
                <Button
                  size="small"
                  color="error"
                  variant="contained"
                  onClick={() => setActiveTab('Lending')}
                  sx={{
                    py: 0.25,
                    px: 1.5,
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    borderRadius: 1.5,
                  }}
                >
                  Resolve
                </Button>
              </Box>
            </Alert>
          </Box>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Lending Table */}
        <TableContainer sx={{ flexGrow: 1, overflowX: 'auto' }}>
          <Table sx={{ minWidth: 500 }} aria-label="lending table">
            <TableHead>
              <TableRow>
                <TableCell>Product</TableCell>
                <TableCell>Customer / Vendor</TableCell>
                <TableCell>Lend Date</TableCell>
                <TableCell>Return Date</TableCell>
                <TableCell align="right">Amount</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {displayActivities.map((act, index) => (
                <TableRow
                  key={act.id}
                  component={motion.tr}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ backgroundColor: '#f8fafc' }}
                  sx={{
                    '&:last-child td, &:last-child th': { border: 0 },
                    backgroundColor: act.status === 'Overdue' ? 'rgba(239, 68, 68, 0.01)' : 'transparent',
                  }}
                >
                  <TableCell component="th" scope="row" sx={{ fontWeight: 600 }}>
                    {act.productName}
                  </TableCell>
                  <TableCell sx={{ color: 'text.primary', fontWeight: 500 }}>
                    {act.customerName}
                  </TableCell>
                  <TableCell sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                    {act.lendDate}
                  </TableCell>
                  <TableCell
                    sx={{
                      color: act.status === 'Overdue' ? 'error.main' : 'text.secondary',
                      fontSize: '0.8rem',
                      fontWeight: act.status === 'Overdue' ? 600 : 400,
                    }}
                  >
                    {act.returnDate}
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>
                    {act.amount}
                  </TableCell>
                  <TableCell>{getLendingStatusChip(act.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid #f1f5f9' }}>
          <Button
            size="small"
            color="primary"
            endIcon={<ArrowForward />}
            onClick={() => setActiveTab('Lending')}
            sx={{
              fontWeight: 600,
              '&:hover': {
                backgroundColor: 'rgba(79, 70, 229, 0.04)',
                transform: 'translateX(4px)',
              },
              transition: 'transform 0.2s, background-color 0.2s',
            }}
          >
            View All Lending
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
