// Realistic B2B SaaS Mock Data for Smart Vendor Dashboard

export const vendorProfile = {
  name: 'Rajesh Kumar',
  role: 'Store Manager',
  accountType: 'Business Account',
  avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100', // Professional headshot
  businessName: 'Smart Vendor Corp',
};

export const overviewStats = [
  {
    id: 'products-listed',
    title: 'Products Listed',
    value: '248',
    subtitle: '+12 this month',
    trend: 'up',
    color: '#4f46e5', // Primary indigo
  },
  {
    id: 'currently-lent',
    title: 'Currently Lent',
    value: '36',
    subtitle: '₹1.24L value',
    trend: 'up',
    color: '#0d9488', // Secondary teal
  },
  {
    id: 'inventory-value',
    title: 'Inventory Value',
    value: '₹8.42L',
    subtitle: '+6.8% this month',
    trend: 'up',
    color: '#3b82f6', // Info blue
  },
  {
    id: 'pending-payments',
    title: 'Pending Payments',
    value: '₹42,500',
    subtitle: '8 transactions',
    trend: 'down', // meaning pending is decreasing (good) or tracking pending count
    color: '#f59e0b', // Warning amber
  },
  {
    id: 'total-revenue',
    title: 'Total Revenue',
    value: '₹3.86L',
    subtitle: '+12.4% this month',
    trend: 'up',
    color: '#10b981', // Success emerald
  },
];

export const inventoryItems = [
  { id: '1', name: 'Power Drill', category: 'Tools', available: 12, lent: 8, status: 'Available' },
  { id: '2', name: 'Generator', category: 'Equipment', available: 3, lent: 5, status: 'Low Stock' },
  { id: '3', name: 'Welding Machine', category: 'Equipment', available: 7, lent: 2, status: 'Available' },
  { id: '4', name: 'Concrete Mixer', category: 'Construction', available: 1, lent: 4, status: 'Critical' },
  { id: '5', name: 'Power Saw', category: 'Tools', available: 8, lent: 0, status: 'Available' },
  { id: '6', name: 'Scaffolding Set', category: 'Construction', available: 15, lent: 12, status: 'Available' },
];

export const lendingActivities = [
  {
    id: 'L-501',
    productName: 'Concrete Mixer',
    customerName: 'Sharma Traders',
    lendDate: '2026-07-28',
    returnDate: '2026-08-12',
    amount: '₹18,500',
    status: 'Overdue',
    overdueDays: 4,
  },
  {
    id: 'L-502',
    productName: 'Power Drill',
    customerName: 'Verma Builders',
    lendDate: '2026-08-10',
    returnDate: '2026-08-20',
    amount: '₹4,500',
    status: 'Active',
  },
  {
    id: 'L-503',
    productName: 'Generator',
    customerName: 'Gupta Contracts',
    lendDate: '2026-08-01',
    returnDate: '2026-08-08',
    amount: '₹12,000',
    status: 'Returned',
  },
  {
    id: 'L-504',
    productName: 'Welding Machine',
    customerName: 'Raj Enterprises',
    lendDate: '2026-08-12',
    returnDate: '2026-08-18',
    amount: '₹7,500',
    status: 'Active',
  },
  {
    id: 'L-505',
    productName: 'Power Saw',
    customerName: 'KK Construction',
    lendDate: '2026-08-15',
    returnDate: '2026-08-22',
    amount: '₹3,200',
    status: 'Pending',
  },
];

export const paymentStats = {
  totalReceived: '₹3,43,500',
  pendingAmount: '₹42,500',
  overdueAmount: '₹18,500',
  chartData: [
    { label: 'Mar', received: 120000, pending: 15000 },
    { label: 'Apr', received: 180000, pending: 22000 },
    { label: 'May', received: 150000, pending: 35000 },
    { label: 'Jun', received: 240000, pending: 18000 },
    { label: 'Jul', received: 290000, pending: 30000 },
    { label: 'Aug', received: 343500, pending: 42500 },
  ],
  transactions: [
    { id: 'T-1', amount: '+ ₹12,500', description: 'Payment from Sharma Traders', time: 'Today, 11:30 AM', type: 'received' },
    { id: 'T-2', amount: '+ ₹8,400', description: 'Payment from Raj Enterprises', time: 'Yesterday, 04:15 PM', type: 'received' },
    { id: 'T-3', amount: '- ₹3,200', description: 'Refund for Scaffolding damage', time: '14 Aug, 02:00 PM', type: 'refund' },
    { id: 'T-4', amount: '+ ₹15,000', description: 'Payment from Verma Builders', time: '11 Aug, 09:30 AM', type: 'received' },
  ],
};

export const festivalSchemes = [
  {
    id: 'sch-diwali',
    title: 'Diwali Special',
    tagline: 'Increase your lending demand during Diwali',
    offerText: '10% promotional offer',
    description: 'Provide festive discounts to return customers and attract contractors running seasonal construction projects.',
    status: 'Ready to Launch',
    buttonText: 'View Scheme',
    badgeColor: 'warning',
  },
  {
    id: 'sch-dussehra',
    title: 'Dussehra Demand Boost',
    tagline: 'High demand expected for heavy construction equipment',
    offerText: 'Recommended products: Generator, Welding Machine',
    description: 'Auto-adjust price curves for major equipment ahead of regional puja preparations and construction rushes.',
    status: 'Eligible',
    buttonText: 'Apply Scheme',
    badgeColor: 'success',
  },
  {
    id: 'sch-clearance',
    title: 'Stock Clearance Offer',
    tagline: 'Move slow-moving inventory before the festive season',
    offerText: 'Promote: Power Saw, Scaffolding Set',
    description: 'Bulk bundle rates for long-term lending agreements to clear warehouse capacity for seasonal incoming equipment.',
    status: 'In Progress',
    buttonText: 'Create Offer',
    badgeColor: 'info',
  },
];

export const initialNotifications = [
  {
    id: 'n-1',
    message: 'New lending request received from Singhal Projects for Generator',
    time: '10 mins ago',
    read: false,
    type: 'notification',
    category: 'request',
  },
  {
    id: 'n-2',
    message: 'Payment received from Sharma Traders - ₹12,500',
    time: '1 hour ago',
    read: false,
    type: 'notification',
    category: 'payment',
  },
  {
    id: 'n-3',
    message: 'Product returned: Power Saw by KK Construction',
    time: '3 hours ago',
    read: true,
    type: 'notification',
    category: 'return',
  },
  {
    id: 'n-4',
    message: 'Customer message received from Verma Builders',
    time: '1 day ago',
    read: true,
    type: 'notification',
    category: 'message',
  },
  // Alerts
  {
    id: 'a-1',
    message: 'Stock running low for Generator (only 3 units available in store)',
    time: '2 hours ago',
    read: false,
    type: 'alert',
    category: 'stock',
  },
  {
    id: 'a-2',
    message: 'Lending overdue: Concrete Mixer is 4 days overdue by Sharma Traders',
    time: '4 hours ago',
    read: false,
    type: 'alert',
    category: 'overdue',
  },
  {
    id: 'a-3',
    message: 'Pending payment from Verma Builders - ₹4,500 (invoice overdue)',
    time: '2 days ago',
    read: true,
    type: 'alert',
    category: 'payment',
  },
  {
    id: 'a-4',
    message: 'Expiring festival scheme: Dussehra Demand Boost ends in 2 days',
    time: '3 days ago',
    read: true,
    type: 'alert',
    category: 'scheme',
  },
];

export const smartSuggestions = [
  {
    id: 's-1',
    message: 'You have 8 products with low utilization.',
    recommendation: 'Create a promotional lending offer to move inventory.',
    type: 'insight',
  },
  {
    id: 's-2',
    message: 'Generator demand has increased this month by 28%.',
    recommendation: 'Increase available inventory to capture peak demand.',
    type: 'trend',
  },
  {
    id: 's-3',
    message: 'Diwali is approaching (under 30 days).',
    recommendation: 'Activate your festive lending scheme to boost bookings.',
    type: 'festival',
  },
  {
    id: 's-4',
    message: 'Sharma Traders is currently overdue by 4 days on Concrete Mixer.',
    recommendation: 'Send a payment/return reminder to speed up collections.',
    type: 'action',
  },
];

export const stockOverviewData = [
  {
    id: 'st-1',
    name: 'Power Drill',
    iconName: 'Build',
    available: 12,
    lent: 8,
    total: 20,
    percentage: 60,
    status: 'Available',
    statusColor: 'success',
  },
  {
    id: 'st-2',
    name: 'Generator',
    iconName: 'Power',
    available: 3,
    lent: 5,
    total: 8,
    percentage: 37.5,
    status: 'Low Stock',
    statusColor: 'warning',
  },
  {
    id: 'st-3',
    name: 'Welding Machine',
    iconName: 'Flash',
    available: 7,
    lent: 2,
    total: 9,
    percentage: 77.8,
    status: 'Available',
    statusColor: 'success',
  },
  {
    id: 'st-4',
    name: 'Concrete Mixer',
    iconName: 'Engineering',
    available: 1,
    lent: 4,
    total: 5,
    percentage: 20,
    status: 'Critical',
    statusColor: 'error',
  },
  {
    id: 'st-5',
    name: 'Power Saw',
    iconName: 'Handyman',
    available: 8,
    lent: 0,
    total: 8,
    percentage: 100,
    status: 'Available',
    statusColor: 'success',
  },
];
