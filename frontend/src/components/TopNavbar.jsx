import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Box,
  InputBase,
  Avatar,
  Tooltip,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Search as SearchIcon,
  NotificationsOutlined,
  ChatBubbleOutlineOutlined,
  HelpOutlineOutlined,
} from '@mui/icons-material';
import { vendorProfile } from '../mockData';

export default function TopNavbar({
  activeTab,
  onMenuClick,
  unreadNotificationsCount,
  onNotificationBellClick,
}) {

  // Get Page Title & Subtitle based on active tab
  const getHeaderDetails = () => {
    switch (activeTab) {
      case 'Dashboard':
        return { title: 'Dashboard', subtitle: 'Manage your business at a glance' };
      case 'Products':
        return { title: 'Products', subtitle: 'Add, edit, and organize your catalog' };
      case 'Lending':
        return { title: 'Lending Activity', subtitle: 'Track equipment lending contracts & agreements' };
      case 'Inventory':
        return { title: 'Inventory Overview', subtitle: 'Check quantities, stock capacities, and health' };
      case 'Payments':
        return { title: 'Payments & Revenue', subtitle: 'Monitor collections, refunds, and earnings' };
      case 'Schemes':
        return { title: 'Schemes & Offers', subtitle: 'Launch seasonal discount and holiday campaigns' };
      case 'Notifications':
        return { title: 'Alerts & Messages', subtitle: 'Stay updated on stock alerts and client requests' };
      case 'Reports':
        return { title: 'Performance Reports', subtitle: 'Analyze revenue growth and asset utilization' };
      case 'Settings':
        return { title: 'Portal Settings', subtitle: 'Configure account credentials and workspace preferences' };
      default:
        return { title: 'Smart Vendor', subtitle: 'Portal Dashboard' };
    }
  };

  const { title, subtitle } = getHeaderDetails();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #f1f5f9',
        color: 'text.primary',
        zIndex: (theme) => theme.zIndex.drawer - 1,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', minHeight: { xs: 70, md: 80 } }}>
        
        {/* Left Side: Hamburger (Mobile) and Page Header */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={onMenuClick}
            sx={{ mr: 2, display: { md: 'none' }, color: 'text.secondary' }}
          >
            <MenuIcon />
          </IconButton>
          
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              {title}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500, fontSize: '0.825rem' }}>
              {subtitle}
            </Typography>
          </Box>
        </Box>

        {/* Right Side: Search & Actions Panel */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 } }}>
          
          {/* Search Box */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#f8fafc',
              borderRadius: 2.5,
              px: 2,
              py: 0.75,
              width: { xs: 140, sm: 220, md: 280 },
              border: '1px solid #f1f5f9',
              '&:focus-within': {
                borderColor: 'primary.light',
                backgroundColor: '#ffffff',
                boxShadow: '0 0 0 3px rgba(79, 70, 229, 0.08)',
              },
            }}
          >
            <SearchIcon sx={{ color: 'text.secondary', mr: 1, fontSize: 20 }} />
            <InputBase
              placeholder="Search contracts, stock..."
              sx={{
                fontSize: '0.875rem',
                color: 'text.primary',
                width: '100%',
                fontWeight: 500,
              }}
            />
          </Box>

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            {/* Help Button */}
            <Tooltip title="Help Center" arrow>
              <IconButton
                size="large"
                sx={{
                  color: 'text.secondary',
                  borderRadius: 2,
                  '&:hover': { backgroundColor: '#f8fafc', color: 'primary.main' },
                }}
              >
                <HelpOutlineOutlined fontSize="small" />
              </IconButton>
            </Tooltip>

            {/* Chat/Messages */}
            <Tooltip title="Messages" arrow>
              <IconButton
                size="large"
                sx={{
                  color: 'text.secondary',
                  borderRadius: 2,
                  '&:hover': { backgroundColor: '#f8fafc', color: 'primary.main' },
                }}
              >
                <Badge badgeContent={3} color="primary" slotProps={{ badge: { style: { fontSize: '0.65rem' } } }}>
                  <ChatBubbleOutlineOutlined fontSize="small" />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* Notifications */}
            <Tooltip title="Notifications" arrow>
              <IconButton
                size="large"
                onClick={onNotificationBellClick}
                sx={{
                  color: 'text.secondary',
                  borderRadius: 2,
                  '&:hover': { backgroundColor: '#f8fafc', color: 'primary.main' },
                }}
              >
                <Badge
                  badgeContent={unreadNotificationsCount}
                  color="error"
                  slotProps={{ badge: { style: { fontSize: '0.65rem' } } }}
                >
                  <NotificationsOutlined fontSize="small" />
                </Badge>
              </IconButton>
            </Tooltip>
          </Box>

          {/* User Profile Avatar */}
          <Avatar
            src={vendorProfile.avatarUrl}
            alt={vendorProfile.name}
            sx={{
              width: 38,
              height: 38,
              cursor: 'pointer',
              border: '2px solid #f1f5f9',
              transition: 'transform 0.2s',
              '&:hover': {
                transform: 'scale(1.05)',
                borderColor: 'primary.light',
              },
            }}
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
