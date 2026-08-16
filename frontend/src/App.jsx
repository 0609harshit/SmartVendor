import { useState, forwardRef } from 'react';
import {
  ThemeProvider,
  CssBaseline,
  Box,
  Typography,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Snackbar,
  Alert as MuiAlert,
  Grid,
  Slide,
  Fade,
} from '@mui/material';
import { motion } from 'framer-motion';
import theme from './theme';
import Navigate from './components/Navigate';
import Dashboard from './pages/Dashboard';
import { initialNotifications, inventoryItems, lendingActivities, paymentStats, festivalSchemes } from './mockData';

import {
  Add,
  ArrowBack,
  CheckCircle,
  Inventory2Outlined,
  PaymentsOutlined,
  SwapHorizOutlined,
  CelebrationOutlined,
} from '@mui/icons-material';

// Premium dialog transition: Fade + subtle scale
const DialogTransition = forwardRef(function DialogTransition(props, ref) {
  return <Fade ref={ref} {...props} timeout={{ enter: 250, exit: 180 }} />;
});

// Snackbar slides up from bottom
const SnackbarTransition = forwardRef(function SnackbarTransition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} timeout={{ enter: 300, exit: 200 }} />;
});

// Helper to generate unique IDs outside the render loop
const generateUniqueId = () => {
  return `n-mock-${Math.random().toString(36).substring(2, 9)}`;
};

export default function App() {
  // Navigation Routing State
  const [activeTab, setActiveTab] = useState('Dashboard');

  // Notifications State (Interactive alert badges)
  const [notifications, setNotifications] = useState(initialNotifications);

  // Snackbar Toast notification states
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  // Modal Dialog Open/Close States
  const [dialogs, setDialogs] = useState({
    addProduct: false,
    lendProduct: false,
    recordPayment: false,
    updateStock: false,
    createScheme: false,
    sendNotification: false,
  });

  // Dialog Form Input States
  const [formInputs, setFormInputs] = useState({
    productName: '',
    category: 'Tools',
    availableQty: '',
    totalQty: '',
    lendCustomer: '',
    lendProduct: '',
    lendAmount: '',
    lendReturnDate: '',
    payCustomer: '',
    payAmount: '',
    payType: 'received',
    stockProduct: '',
    stockQty: '',
    schemeTitle: '',
    schemeDiscount: '10%',
    alertType: 'SMS',
    alertMessage: '',
  });

  // Notification count calc
  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  // Notification Handlers
  const handleMarkRead = (id) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif))
    );
    showToast('Alert marked as read');
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })));
    showToast('All notifications marked as read', 'success');
  };

  // Helper to trigger Toast
  const showToast = (message, severity = 'success') => {
    setSnackbar({
      open: true,
      message,
      severity,
    });
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') return;
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  // Dialog Trigger Handlers
  const toggleDialog = (key, isOpen) => {
    setDialogs((prev) => ({ ...prev, [key]: isOpen }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormInputs((prev) => ({ ...prev, [name]: value }));
  };

  // Action Submission Handlers
  const handleAddProductSubmit = (e) => {
    e.preventDefault();
    toggleDialog('addProduct', false);
    showToast(`Product "${formInputs.productName}" added to inventory catalog!`);
    // Reset inputs
    setFormInputs((prev) => ({ ...prev, productName: '', availableQty: '', totalQty: '' }));
  };

  const handleLendProductSubmit = (e) => {
    e.preventDefault();
    toggleDialog('lendProduct', false);
    showToast(`Rental contract created for ${formInputs.lendCustomer}!`);
    // Add custom notification mock
    const newNotif = {
      id: generateUniqueId(),
      message: `New lending active: ${formInputs.lendProduct} lent to ${formInputs.lendCustomer}`,
      time: 'Just now',
      read: false,
      type: 'notification',
      category: 'request',
    };
    setNotifications((prev) => [newNotif, ...prev]);
    setFormInputs((prev) => ({ ...prev, lendCustomer: '', lendProduct: '', lendAmount: '', lendReturnDate: '' }));
  };

  const handleRecordPaymentSubmit = (e) => {
    e.preventDefault();
    toggleDialog('recordPayment', false);
    const sign = formInputs.payType === 'received' ? '+' : '-';
    showToast(`Payment recorded: ${sign} ₹${formInputs.payAmount} from ${formInputs.payCustomer}`);
    setFormInputs((prev) => ({ ...prev, payCustomer: '', payAmount: '' }));
  };

  const handleUpdateStockSubmit = (e) => {
    e.preventDefault();
    toggleDialog('updateStock', false);
    showToast(`Stock count updated for product SKU ID: ${formInputs.stockProduct}`);
    setFormInputs((prev) => ({ ...prev, stockQty: '' }));
  };

  const handleCreateSchemeSubmit = (e) => {
    e.preventDefault();
    toggleDialog('createScheme', false);
    showToast(`Festive promotion "${formInputs.schemeTitle}" created successfully!`);
    setFormInputs((prev) => ({ ...prev, schemeTitle: '' }));
  };

  const handleSendNotificationSubmit = (e) => {
    e.preventDefault();
    toggleDialog('sendNotification', false);
    showToast(`Broadcast sent via ${formInputs.alertType}!`);
    setFormInputs((prev) => ({ ...prev, alertMessage: '' }));
  };

  const handleApplyScheme = (title) => {
    showToast(`Festival Scheme Applied: "${title}" is now active for your catalog!`, 'success');
  };

  // High-fidelity View Content switcher for non-dashboard tabs
  const renderViewContent = () => {
    if (activeTab === 'Dashboard') {
      return (
        <Dashboard
          setActiveTab={setActiveTab}
          notifications={notifications}
          onMarkRead={handleMarkRead}
          onMarkAllRead={handleMarkAllRead}
          onApplyScheme={handleApplyScheme}
          onAddProduct={() => toggleDialog('addProduct', true)}
          onLendProduct={() => toggleDialog('lendProduct', true)}
          onRecordPayment={() => toggleDialog('recordPayment', true)}
          onUpdateStock={() => toggleDialog('updateStock', true)}
          onCreateScheme={() => toggleDialog('createScheme', true)}
          onSendNotification={() => toggleDialog('sendNotification', true)}
        />
      );
    }

    // High fidelity management views
    const getPlaceholderDetails = () => {
      switch (activeTab) {
        case 'Products':
          return {
            title: 'Equipment & Product Catalog',
            desc: 'Configure listed hire rates, specifications, and warehouse stock slots.',
            icon: <Inventory2Outlined sx={{ fontSize: 40, color: 'primary.main' }} />,
            items: inventoryItems,
            headers: ['Product Name', 'Category', 'Available', 'Lent', 'Status'],
            renderRow: (item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '16px', fontWeight: 600 }}>{item.name}</td>
                <td style={{ padding: '16px', color: '#64748b' }}>{item.category}</td>
                <td style={{ padding: '16px' }}>{item.available} units</td>
                <td style={{ padding: '16px' }}>{item.lent} units</td>
                <td style={{ padding: '16px' }}>
                  <span style={{
                    padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700,
                    backgroundColor: item.status === 'Available' ? '#ecfdf5' : item.status === 'Low Stock' ? '#fffbeb' : '#fef2f2',
                    color: item.status === 'Available' ? '#047857' : item.status === 'Low Stock' ? '#b45309' : '#b91c1c'
                  }}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ),
            cta: () => toggleDialog('addProduct', true),
            ctaLabel: 'Add Product',
          };
        case 'Lending':
          return {
            title: 'Lending Agreements & Contracts',
            desc: 'Review operational leasing logs, logistics dispatches, and return dates.',
            icon: <SwapHorizOutlined sx={{ fontSize: 40, color: 'secondary.main' }} />,
            items: lendingActivities,
            headers: ['Contract', 'Equipment', 'Customer', 'Lend Date', 'Due Date', 'Value', 'Status'],
            renderRow: (item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '16px', fontWeight: 700, color: '#4f46e5' }}>{item.id}</td>
                <td style={{ padding: '16px', fontWeight: 600 }}>{item.productName}</td>
                <td style={{ padding: '16px' }}>{item.customerName}</td>
                <td style={{ padding: '16px', fontSize: '12px', color: '#64748b' }}>{item.lendDate}</td>
                <td style={{ padding: '16px', fontSize: '12px', color: item.status === 'Overdue' ? '#ef4444' : '#64748b', fontWeight: item.status === 'Overdue' ? 600 : 400 }}>{item.returnDate}</td>
                <td style={{ padding: '16px', fontWeight: 700 }}>{item.amount}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{
                    padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700,
                    backgroundColor: item.status === 'Active' ? '#eff6ff' : item.status === 'Returned' ? '#ecfdf5' : item.status === 'Overdue' ? '#fef2f2' : '#fffbeb',
                    color: item.status === 'Active' ? '#1d4ed8' : item.status === 'Returned' ? '#047857' : item.status === 'Overdue' ? '#b91c1c' : '#b45309'
                  }}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ),
            cta: () => toggleDialog('lendProduct', true),
            ctaLabel: 'Lend Product',
          };
        case 'Inventory':
          return {
            title: 'Live Inventory & Capacity Management',
            desc: 'Check live utilization ratios, damaged pieces in maintenance, and stock capacity.',
            icon: <Inventory2Outlined sx={{ fontSize: 40, color: 'info.main' }} />,
            items: inventoryItems,
            headers: ['Product Name', 'Active Stock Pool', 'Lending Rate', 'Utilization Rate'],
            renderRow: (item) => {
              const utilRate = ((item.lent / (item.available + item.lent)) * 100) || 0;
              return (
                <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '16px', fontWeight: 600 }}>{item.name}</td>
                  <td style={{ padding: '16px' }}>{item.available + item.lent} total units</td>
                  <td style={{ padding: '16px', color: '#64748b' }}>{item.lent} units in use</td>
                  <td style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: 700, fontSize: '13px' }}>{utilRate.toFixed(0)}%</span>
                      <div style={{ width: '80px', height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ width: `${utilRate}%`, height: '100%', backgroundColor: utilRate > 75 ? '#ef4444' : '#4f46e5', borderRadius: '3px' }} />
                      </div>
                    </div>
                  </td>
                </tr>
              );
            },
            cta: () => toggleDialog('updateStock', true),
            ctaLabel: 'Update Stock Count',
          };
        case 'Payments':
          return {
            title: 'Billing Ledgers & Outstanding Invoices',
            desc: 'Track accounts receivables, pending clearances, and refund credits.',
            icon: <PaymentsOutlined sx={{ fontSize: 40, color: 'success.main' }} />,
            items: paymentStats.transactions,
            headers: ['Transaction ID', 'Ledger Entry', 'Receipt Date', 'Flow Amount'],
            renderRow: (item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '16px', fontWeight: 600, color: '#64748b' }}>{item.id}</td>
                <td style={{ padding: '16px', fontWeight: 600 }}>{item.description}</td>
                <td style={{ padding: '16px', fontSize: '13px', color: '#64748b' }}>{item.time}</td>
                <td style={{ padding: '16px', fontWeight: 700, color: item.type === 'received' ? '#047857' : '#b91c1c' }}>{item.amount}</td>
              </tr>
            ),
            cta: () => toggleDialog('recordPayment', true),
            ctaLabel: 'Record New Payment',
          };
        case 'Schemes':
          return {
            title: 'Seasonal Schemes & Festive Discounts',
            desc: 'Manage promotional campaigns, adjustments, and festive pricing curves.',
            icon: <CelebrationOutlined sx={{ fontSize: 40, color: 'warning.main' }} />,
            items: festivalSchemes,
            headers: ['Scheme', 'Objective', 'Details', 'Activation Level'],
            renderRow: (item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '16px', fontWeight: 700 }}>{item.title}</td>
                <td style={{ padding: '16px', color: '#64748b' }}>{item.tagline}</td>
                <td style={{ padding: '16px', fontWeight: 500, color: '#4f46e5' }}>{item.offerText}</td>
                <td style={{ padding: '16px' }}>
                  <Button variant="contained" size="small" onClick={() => handleApplyScheme(item.title)} sx={{ borderRadius: '4px', fontSize: '11px', px: 1.5, py: 0.5 }}>
                    Activate Now
                  </Button>
                </td>
              </tr>
            ),
            cta: () => toggleDialog('createScheme', true),
            ctaLabel: 'Create Offer Scheme',
          };
        default:
          return null;
      }
    };

    const details = getPlaceholderDetails();

    if (!details) {
      // Very basic settings / reports fallback
      return (
        <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
            {activeTab} Management Screen
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
            Configuration parameters, reports, settings, and logs.
          </Typography>
          <Button variant="outlined" startIcon={<ArrowBack />} onClick={() => setActiveTab('Dashboard')}>
            Back to Dashboard
          </Button>
        </Paper>
      );
    }

    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
      <Paper sx={{ p: 4, borderRadius: 4, boxShadow: '0 4px 10px rgba(0,0,0,0.01)' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3, flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ p: 1.5, borderRadius: 3, backgroundColor: 'background.default', border: '1px solid #f1f5f9' }}>
              {details.icon}
            </Box>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '-0.02em' }}>
                {details.title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {details.desc}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <Button variant="outlined" startIcon={<ArrowBack />} onClick={() => setActiveTab('Dashboard')}>
              Dashboard
            </Button>
            <Button variant="contained" startIcon={<Add />} onClick={details.cta}>
              {details.ctaLabel}
            </Button>
          </Box>
        </Box>

        <Box sx={{ overflowX: 'auto', width: '100%', mt: 2 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                {details.headers.map((h, i) => (
                  <th key={i} style={{ padding: '16px', color: '#64748b', fontWeight: 600, fontSize: '0.85rem' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {details.items.map((item) => details.renderRow(item))}
            </tbody>
          </table>
        </Box>
      </Paper>
      </motion.div>
    );
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      {/* Navigation and layout wrapper */}
      <Navigate
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        unreadNotificationsCount={unreadNotificationsCount}
      >
        {renderViewContent()}
      </Navigate>

      {/* ==================================================== */}
      {/* 1. DIALOG MODAL: ADD PRODUCT                         */}
      {/* ==================================================== */}
      <Dialog open={dialogs.addProduct} onClose={() => toggleDialog('addProduct', false)} maxWidth="sm" fullWidth TransitionComponent={DialogTransition}>
        <form onSubmit={handleAddProductSubmit}>
          <DialogTitle sx={{ fontWeight: 800 }}>Add Product to Catalog</DialogTitle>
          <DialogContent dividers sx={{ py: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  name="productName"
                  label="Product Name"
                  placeholder="e.g. Concrete Mixer, Power Saw"
                  fullWidth
                  required
                  value={formInputs.productName}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel id="category-label">Category</InputLabel>
                  <Select
                    labelId="category-label"
                    name="category"
                    label="Category"
                    value={formInputs.category}
                    onChange={handleInputChange}
                  >
                    <MenuItem value="Tools">Tools</MenuItem>
                    <MenuItem value="Equipment">Equipment</MenuItem>
                    <MenuItem value="Construction">Construction</MenuItem>
                    <MenuItem value="Scaffolding">Scaffolding</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={6} sm={3}>
                <TextField
                  name="availableQty"
                  label="Available"
                  type="number"
                  fullWidth
                  required
                  placeholder="10"
                  value={formInputs.availableQty}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <TextField
                  name="totalQty"
                  label="Total Stock"
                  type="number"
                  fullWidth
                  required
                  placeholder="12"
                  value={formInputs.totalQty}
                  onChange={handleInputChange}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2.5 }}>
            <Button onClick={() => toggleDialog('addProduct', false)}>Cancel</Button>
            <Button type="submit" variant="contained" sx={{ px: 3 }}>
              Save Product
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* ==================================================== */}
      {/* 2. DIALOG MODAL: LEND PRODUCT                        */}
      {/* ==================================================== */}
      <Dialog open={dialogs.lendProduct} onClose={() => toggleDialog('lendProduct', false)} maxWidth="sm" fullWidth TransitionComponent={DialogTransition}>
        <form onSubmit={handleLendProductSubmit}>
          <DialogTitle sx={{ fontWeight: 800 }}>Create Lending Agreement</DialogTitle>
          <DialogContent dividers sx={{ py: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  name="lendCustomer"
                  label="Customer / Company Name"
                  placeholder="e.g. Sharma Traders, Verma Builders"
                  fullWidth
                  required
                  value={formInputs.lendCustomer}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel id="lend-prod-label">Product to Lend</InputLabel>
                  <Select
                    labelId="lend-prod-label"
                    name="lendProduct"
                    label="Product to Lend"
                    required
                    value={formInputs.lendProduct}
                    onChange={handleInputChange}
                  >
                    {inventoryItems.map((item) => (
                      <MenuItem key={item.id} value={item.name}>
                        {item.name} ({item.available} in stock)
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="lendAmount"
                  label="Lending Amount (₹)"
                  placeholder="e.g. 15,000"
                  fullWidth
                  required
                  value={formInputs.lendAmount}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  name="lendReturnDate"
                  label="Return Due Date"
                  type="date"
                  fullWidth
                  required
                  InputLabelProps={{ shrink: true }}
                  value={formInputs.lendReturnDate}
                  onChange={handleInputChange}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2.5 }}>
            <Button onClick={() => toggleDialog('lendProduct', false)}>Cancel</Button>
            <Button type="submit" variant="contained" sx={{ px: 3 }}>
              Confirm Rental
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* ==================================================== */}
      {/* 3. DIALOG MODAL: RECORD PAYMENT                      */}
      {/* ==================================================== */}
      <Dialog open={dialogs.recordPayment} onClose={() => toggleDialog('recordPayment', false)} maxWidth="xs" fullWidth TransitionComponent={DialogTransition}>
        <form onSubmit={handleRecordPaymentSubmit}>
          <DialogTitle sx={{ fontWeight: 800 }}>Record Payment Receipt</DialogTitle>
          <DialogContent dividers sx={{ py: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  name="payCustomer"
                  label="From Customer / Company"
                  placeholder="e.g. Gupta Contracts"
                  fullWidth
                  required
                  value={formInputs.payCustomer}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  name="payAmount"
                  label="Received Amount (₹)"
                  placeholder="e.g. 12,500"
                  fullWidth
                  required
                  value={formInputs.payAmount}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel id="pay-type-label">Entry Type</InputLabel>
                  <Select
                    labelId="pay-type-label"
                    name="payType"
                    label="Entry Type"
                    value={formInputs.payType}
                    onChange={handleInputChange}
                  >
                    <MenuItem value="received">Payment Received (+)</MenuItem>
                    <MenuItem value="refund">Refund Dispatched (-)</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2.5 }}>
            <Button onClick={() => toggleDialog('recordPayment', false)}>Cancel</Button>
            <Button type="submit" variant="contained" sx={{ px: 3 }}>
              Record Entry
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* ==================================================== */}
      {/* 4. DIALOG MODAL: UPDATE STOCK                        */}
      {/* ==================================================== */}
      <Dialog open={dialogs.updateStock} onClose={() => toggleDialog('updateStock', false)} maxWidth="xs" fullWidth TransitionComponent={DialogTransition}>
        <form onSubmit={handleUpdateStockSubmit}>
          <DialogTitle sx={{ fontWeight: 800 }}>Update Inventory Count</DialogTitle>
          <DialogContent dividers sx={{ py: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel id="stock-prod-label">Choose Product</InputLabel>
                  <Select
                    labelId="stock-prod-label"
                    name="stockProduct"
                    label="Choose Product"
                    required
                    value={formInputs.stockProduct}
                    onChange={handleInputChange}
                  >
                    {inventoryItems.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.name} (Current total: {item.available + item.lent})
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  name="stockQty"
                  label="New Available Quantity"
                  type="number"
                  placeholder="e.g. 15"
                  fullWidth
                  required
                  value={formInputs.stockQty}
                  onChange={handleInputChange}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2.5 }}>
            <Button onClick={() => toggleDialog('updateStock', false)}>Cancel</Button>
            <Button type="submit" variant="contained" sx={{ px: 3 }}>
              Update Count
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* ==================================================== */}
      {/* 5. DIALOG MODAL: CREATE SCHEME                       */}
      {/* ==================================================== */}
      <Dialog open={dialogs.createScheme} onClose={() => toggleDialog('createScheme', false)} maxWidth="sm" fullWidth TransitionComponent={DialogTransition}>
        <form onSubmit={handleCreateSchemeSubmit}>
          <DialogTitle sx={{ fontWeight: 800 }}>Create Festival Scheme Offer</DialogTitle>
          <DialogContent dividers sx={{ py: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  name="schemeTitle"
                  label="Scheme Name"
                  placeholder="e.g. Christmas Bonanza, Monsoon Deal"
                  fullWidth
                  required
                  value={formInputs.schemeTitle}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="schemeDiscount"
                  label="Promo discount value"
                  placeholder="e.g. 15% discount, free generator"
                  fullWidth
                  required
                  value={formInputs.schemeDiscount}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel id="scheme-status-label">Target Status</InputLabel>
                  <Select
                    labelId="scheme-status-label"
                    name="schemeStatus"
                    label="Target Status"
                    defaultValue="Eligible"
                  >
                    <MenuItem value="Eligible">Eligible (Review required)</MenuItem>
                    <MenuItem value="Ready to Launch">Ready (Immediate start)</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2.5 }}>
            <Button onClick={() => toggleDialog('createScheme', false)}>Cancel</Button>
            <Button type="submit" variant="contained" sx={{ px: 3 }}>
              Create Offer
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* ==================================================== */}
      {/* 6. DIALOG MODAL: SEND NOTIFICATION                   */}
      {/* ==================================================== */}
      <Dialog open={dialogs.sendNotification} onClose={() => toggleDialog('sendNotification', false)} maxWidth="xs" fullWidth TransitionComponent={DialogTransition}>
        <form onSubmit={handleSendNotificationSubmit}>
          <DialogTitle sx={{ fontWeight: 800 }}>Broadcast Message Alerts</DialogTitle>
          <DialogContent dividers sx={{ py: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel id="alert-type-label">Dispatch Mode</InputLabel>
                  <Select
                    labelId="alert-type-label"
                    name="alertType"
                    label="Dispatch Mode"
                    value={formInputs.alertType}
                    onChange={handleInputChange}
                  >
                    <MenuItem value="SMS">SMS Message Broadcast</MenuItem>
                    <MenuItem value="Email">Email Circular Newsletter</MenuItem>
                    <MenuItem value="Portal">Internal Portal Notice</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  name="alertMessage"
                  label="Broadcast Text"
                  placeholder="Write message to send out..."
                  multiline
                  rows={4}
                  fullWidth
                  required
                  value={formInputs.alertMessage}
                  onChange={handleInputChange}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2.5 }}>
            <Button onClick={() => toggleDialog('sendNotification', false)}>Cancel</Button>
            <Button type="submit" variant="contained" sx={{ px: 3 }}>
              Send Broadcast
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Operational Toast Notification */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        TransitionComponent={SnackbarTransition}
      >
        <MuiAlert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          icon={<CheckCircle fontSize="inherit" />}
          sx={{ width: '100%', borderRadius: 2, fontWeight: 700 }}
        >
          {snackbar.message}
        </MuiAlert>
      </Snackbar>

    </ThemeProvider>
  );
}
