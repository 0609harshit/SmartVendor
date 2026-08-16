import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { timing, ease } from '../motion';
import {
  Card,
  CardHeader,
  CardContent,
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Tabs,
  Tab,
  Button,
  Chip,
} from '@mui/material';
import {
  NotificationsOutlined,
  WarningAmber,
  PaymentsOutlined,
  AssignmentTurnedInOutlined,
  MessageOutlined,
  CheckCircleOutlined,
  AssignmentLateOutlined,
} from '@mui/icons-material';

// Helper to get category icon for notifications
const getNotificationIcon = (category) => {
  switch (category) {
    case 'request':
      return { icon: <NotificationsOutlined />, color: '#3b82f6', bg: '#eff6ff' };
    case 'payment':
      return { icon: <PaymentsOutlined />, color: '#10b981', bg: '#ecfdf5' };
    case 'return':
      return { icon: <AssignmentTurnedInOutlined />, color: '#06b6d4', bg: '#ecfeff' };
    case 'message':
      return { icon: <MessageOutlined />, color: '#8b5cf6', bg: '#f5f3ff' };
    default:
      return { icon: <NotificationsOutlined />, color: '#64748b', bg: '#f8fafc' };
  }
};

// Helper to get category icon for alerts
const getAlertIcon = (category) => {
  switch (category) {
    case 'stock':
      return { icon: <WarningAmber />, color: '#f59e0b', bg: '#fffbeb' };
    case 'overdue':
      return { icon: <AssignmentLateOutlined />, color: '#ef4444', bg: '#fef2f2' };
    case 'payment':
      return { icon: <PaymentsOutlined />, color: '#ef4444', bg: '#fef2f2' };
    case 'scheme':
      return { icon: <NotificationsOutlined />, color: '#eab308', bg: '#fef9c3' };
    default:
      return { icon: <WarningAmber />, color: '#64748b', bg: '#f8fafc' };
  }
};

export default function NotificationsPanel({
  notifications,
  onMarkRead,
  onMarkAllRead,
}) {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const notificationList = notifications.filter((n) => n.type === 'notification');
  const alertList = notifications.filter((n) => n.type === 'alert');

  const unreadNotifications = notificationList.filter((n) => !n.read).length;
  const unreadAlerts = alertList.filter((a) => !a.read).length;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardHeader
        title={
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Alerts & Messages
          </Typography>
        }
        action={
          <Button
            size="small"
            onClick={onMarkAllRead}
            disabled={notifications.every((n) => n.read)}
            sx={{ fontWeight: 700, textTransform: 'none' }}
          >
            Mark all read
          </Button>
        }
        sx={{ pb: 0 }}
      />
      
      <Box sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}>
        <Tabs value={tabValue} onChange={handleTabChange} aria-label="notification categories">
          <Tab
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  Notifications
                </Typography>
                {unreadNotifications > 0 && (
                  <Chip
                    label={unreadNotifications}
                    size="small"
                    color="primary"
                    sx={{ height: 18, fontSize: '0.65rem', fontWeight: 800 }}
                  />
                )}
              </Box>
            }
          />
          <Tab
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  Alerts
                </Typography>
                {unreadAlerts > 0 && (
                  <Chip
                    label={unreadAlerts}
                    size="small"
                    color="error"
                    sx={{ height: 18, fontSize: '0.65rem', fontWeight: 800 }}
                  />
                )}
              </Box>
            }
          />
        </Tabs>
      </Box>

      <CardContent sx={{ p: 0, flexGrow: 1, overflowY: 'auto', maxHeight: 350 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={tabValue}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: timing.standard, ease: ease.out }}
            style={{ height: '100%' }}
          >
            {tabValue === 0 ? (
              /* Notifications Tab */
              notificationList.length === 0 ? (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                No notifications to display
              </Typography>
            </Box>
          ) : (
              <List disablePadding>
                <AnimatePresence initial={false}>
                  {notificationList.map((item) => {
                    const iconDetails = getNotificationIcon(item.category);
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <ListItem
                    key={item.id}
                    secondaryAction={
                      <AnimatePresence>
                        {!item.read && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <IconButton
                              edge="end"
                              aria-label="mark read"
                              size="small"
                              onClick={() => onMarkRead(item.id)}
                              sx={{ color: 'success.main' }}
                            >
                              <CheckCircleOutlined fontSize="small" />
                            </IconButton>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    }
                    sx={{
                      borderBottom: '1px solid #f8fafc',
                      backgroundColor: item.read ? 'transparent' : 'rgba(79, 70, 229, 0.02)',
                      px: 2.5,
                      py: 1.5,
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar
                        sx={{
                          backgroundColor: iconDetails.bg,
                          color: iconDetails.color,
                          width: 36,
                          height: 36,
                        }}
                      >
                        {iconDetails.icon}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: item.read ? 500 : 700,
                            color: item.read ? 'text.primary' : 'text.primary',
                            fontSize: '0.825rem',
                          }}
                        >
                          {item.message}
                        </Typography>
                      }
                      secondary={
                        <Typography
                          variant="caption"
                          sx={{
                            color: 'text.secondary',
                            fontWeight: 600,
                            display: 'block',
                            mt: 0.5,
                          }}
                        >
                          {item.time} {!item.read && '• Unread'}
                        </Typography>
                      }
                        />
                      </ListItem>
                    </motion.div>
                  );
                })}
                </AnimatePresence>
              </List>
          )
        ) : (
          /* Alerts Tab */
          alertList.length === 0 ? (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                No alerts to display
              </Typography>
            </Box>
          ) : (
            <List disablePadding>
              <AnimatePresence initial={false}>
                {alertList.map((item) => {
                  const iconDetails = getAlertIcon(item.category);
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <ListItem
                    key={item.id}
                    secondaryAction={
                      <AnimatePresence>
                        {!item.read && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <IconButton
                              edge="end"
                              aria-label="mark read"
                              size="small"
                              onClick={() => onMarkRead(item.id)}
                              sx={{ color: 'success.main' }}
                            >
                              <CheckCircleOutlined fontSize="small" />
                            </IconButton>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    }
                    sx={{
                      borderBottom: '1px solid #f8fafc',
                      backgroundColor: item.read ? 'transparent' : 'rgba(239, 68, 68, 0.02)',
                      px: 2.5,
                      py: 1.5,
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar
                        sx={{
                          backgroundColor: iconDetails.bg,
                          color: iconDetails.color,
                          width: 36,
                          height: 36,
                        }}
                      >
                        {iconDetails.icon}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: item.read ? 500 : 700,
                            color: item.read ? 'text.primary' : 'error.dark',
                            fontSize: '0.825rem',
                          }}
                        >
                          {item.message}
                        </Typography>
                      }
                      secondary={
                        <Typography
                          variant="caption"
                          sx={{
                            color: 'text.secondary',
                            fontWeight: 600,
                            display: 'block',
                            mt: 0.5,
                          }}
                        >
                          {item.time} {!item.read && '• Urgent'}
                        </Typography>
                      }
                        />
                      </ListItem>
                    </motion.div>
                  );
                })}
                </AnimatePresence>
              </List>
            )
          )}
          </motion.div>
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
