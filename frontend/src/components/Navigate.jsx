import { useState } from 'react';
import { Box, Drawer } from '@mui/material';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';
import { AnimatePresence } from 'framer-motion';
import { PageTransition } from '../AnimatedComponents';

export default function Navigate({
  children,
  activeTab,
  setActiveTab,
  unreadNotificationsCount,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNotificationClick = () => {
    // Jump straight to the notifications tab
    setActiveTab('Notifications');
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: 'background.default' }}>
      
      {/* Sidebar - Desktop Version */}
      <Box
        component="nav"
        sx={{
          width: { md: 280 },
          flexShrink: { md: 0 },
          display: { xs: 'none', md: 'block' },
        }}
      >
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      </Box>

      {/* Sidebar - Mobile Responsive Drawer Version */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: 280,
            borderRight: 'none',
          },
        }}
      >
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onCloseMobile={handleDrawerToggle}
        />
      </Drawer>

      {/* Main Content Layout Wrapper */}
      <Box
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - 280px)` },
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
        }}
      >
        <TopNavbar
          activeTab={activeTab}
          onMenuClick={handleDrawerToggle}
          unreadNotificationsCount={unreadNotificationsCount}
          onNotificationBellClick={handleNotificationClick}
        />
        
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: { xs: 2, sm: 3, md: 4 },
            width: '100%',
            mx: 'auto',
          }}
        >
          <AnimatePresence mode="wait">
            <PageTransition key={activeTab}>
              {children}
            </PageTransition>
          </AnimatePresence>
        </Box>
      </Box>
    </Box>
  );
}
