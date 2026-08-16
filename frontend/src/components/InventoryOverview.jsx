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
  Typography,
  Box,
} from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { motion } from 'framer-motion';

import { inventoryItems } from '../mockData';

// Helper to determine chip colors
const getStatusChip = (status) => {
  switch (status) {
    case 'Available':
      return <Chip label="Available" color="success" size="small" variant="outlined" sx={{ borderWidth: 1.5 }} />;
    case 'Low Stock':
      return <Chip label="Low Stock" color="warning" size="small" variant="outlined" sx={{ borderWidth: 1.5 }} />;
    case 'Critical':
      return <Chip label="Critical" color="error" size="small" variant="outlined" sx={{ borderWidth: 1.5 }} />;
    default:
      return <Chip label={status} size="small" />;
  }
};

export default function InventoryOverview({ setActiveTab }) {
  // Show only first 4 items on the dashboard view
  const displayItems = inventoryItems.slice(0, 4);

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardHeader
        title={
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Inventory Overview
          </Typography>
        }
        subheader="Current stock and equipment levels"
        sx={{ pb: 1 }}
      />
      <CardContent sx={{ p: 0, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <TableContainer sx={{ flexGrow: 1, overflowX: 'auto' }}>
          <Table sx={{ minWidth: 400 }} aria-label="inventory table">
            <TableHead>
              <TableRow>
                <TableCell>Product</TableCell>
                <TableCell>Category</TableCell>
                <TableCell align="right">Available</TableCell>
                <TableCell align="right">Lent</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {displayItems.map((item, index) => (
                <TableRow
                  key={item.id}
                  component={motion.tr}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ backgroundColor: '#f8fafc' }}
                  sx={{
                    '&:last-child td, &:last-child th': { border: 0 },
                  }}
                >
                  <TableCell component="th" scope="row" sx={{ fontWeight: 600 }}>
                    {item.name}
                  </TableCell>
                  <TableCell sx={{ color: 'text.secondary', fontWeight: 500 }}>
                    {item.category}
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    {item.available}
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600, color: item.lent > 0 ? 'primary.main' : 'text.secondary' }}>
                    {item.lent}
                  </TableCell>
                  <TableCell>{getStatusChip(item.status)}</TableCell>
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
            onClick={() => setActiveTab('Inventory')}
            sx={{
              fontWeight: 600,
              '&:hover': {
                backgroundColor: 'rgba(79, 70, 229, 0.04)',
                transform: 'translateX(4px)',
              },
              transition: 'transform 0.2s, background-color 0.2s',
            }}
          >
            View All Inventory
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
