import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Avatar,
  Divider,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  DashboardOutlined,
  Inventory2Outlined,
  SwapHorizOutlined,
  CategoryOutlined,
  PaymentsOutlined,
  CelebrationOutlined,
  NotificationsNoneOutlined,
  BarChartOutlined,
  SettingsOutlined,
  LogoutOutlined,
  StorefrontOutlined,
} from '@mui/icons-material';
import { vendorProfile } from '../mockData';
import { motion } from 'framer-motion';
import { timing } from '../motion';const menuItems = [
  { text: 'Dashboard', icon: <DashboardOutlined />, id: 'Dashboard' },
  { text: 'Products', icon: <CategoryOutlined />, id: 'Products' },
  { text: 'Lending', icon: <SwapHorizOutlined />, id: 'Lending' },
  { text: 'Inventory', icon: <Inventory2Outlined />, id: 'Inventory' },
  { text: 'Payments', icon: <PaymentsOutlined />, id: 'Payments' },
  { text: 'Schemes & Offers', icon: <CelebrationOutlined />, id: 'Schemes' },
  { text: 'Notifications', icon: <NotificationsNoneOutlined />, id: 'Notifications' },
  { text: 'Reports', icon: <BarChartOutlined />, id: 'Reports' },
  { text: 'Settings', icon: <SettingsOutlined />, id: 'Settings' },
];

export default function Sidebar({ activeTab, setActiveTab, onCloseMobile }) {
  const handleItemClick = (id) => {
    setActiveTab(id);
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  return (
    <Box
      component={motion.div}
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      sx={{
        width: 280,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#ffffff',
        borderRight: '1px solid #f1f5f9',
      }}
    >
      {/* Sidebar Header / Logo */}
      <Box
        sx={{
          p: 3,
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
        }}
      >
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: '10px',
            backgroundColor: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            boxShadow: '0 4px 10px rgba(79, 70, 229, 0.25)',
          }}
        >
          <StorefrontOutlined sx={{ fontSize: 24 }} />
        </Box>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.2 }}>
            Smart Vendor
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
            Management Portal
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ mx: 2, opacity: 0.6 }} />

      {/* Sidebar Menu Items */}
      <Box sx={{ flexGrow: 1, px: 2, py: 3, overflowY: 'auto' }}>
        <List disablePadding>
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <ListItem key={item.id} disablePadding sx={{ mb: 0.5, position: 'relative' }}>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active-indicator"
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      backgroundColor: 'rgba(79, 70, 229, 0.06)',
                      borderRadius: 8,
                      borderLeft: '3px solid #4f46e5',
                      zIndex: 0,
                    }}
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <ListItemButton
                  onClick={() => handleItemClick(item.id)}
                  sx={{
                    borderRadius: 2,
                    py: 1.25,
                    px: 2,
                    backgroundColor: 'transparent',
                    color: isActive ? 'primary.main' : 'text.secondary',
                    zIndex: 1,
                    '&:hover': {
                      backgroundColor: isActive ? 'transparent' : '#f8fafc',
                      color: isActive ? 'primary.main' : 'text.primary',
                      '& .MuiListItemIcon-root': {
                        color: isActive ? 'primary.main' : 'text.primary',
                      },
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 36,
                      color: isActive ? 'primary.main' : 'text.secondary',
                      transition: 'color 0.2s',
                    }}
                  >
                    <motion.span
                      whileHover={{ x: 2 }}
                      transition={{ duration: timing.fast }}
                    >
                      {item.icon}
                    </motion.span>
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    primaryTypographyProps={{
                      fontSize: '0.875rem',
                      fontWeight: isActive ? 600 : 500,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>

      <Divider sx={{ mx: 2, opacity: 0.6 }} />

      {/* Sidebar Footer / Vendor Profile Card */}
      <Box
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: '#f8fafc',
          m: 2,
          borderRadius: 3,
          border: '1px solid #f1f5f9',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
          <Avatar
            src={vendorProfile.avatarUrl}
            alt={vendorProfile.name}
            sx={{
              width: 40,
              height: 40,
              border: '2px solid #ffffff',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            }}
          />
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="subtitle2"
              noWrap
              sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.85rem' }}
            >
              {vendorProfile.name}
            </Typography>
            <Typography
              variant="caption"
              noWrap
              sx={{ display: 'block', color: 'text.secondary', fontWeight: 500, fontSize: '0.75rem' }}
            >
              {vendorProfile.accountType}
            </Typography>
          </Box>
        </Box>
        <Tooltip title="Log Out" arrow placement="top">
          <IconButton
            size="small"
            sx={{
              color: 'text.secondary',
              '&:hover': {
                color: 'error.main',
                backgroundColor: 'rgba(239, 68, 68, 0.08)',
              },
            }}
          >
            <LogoutOutlined fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
}
