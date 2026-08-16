import { Box, Typography, Button, Card, CardContent } from '@mui/material';
import { Add, SwapHoriz } from '@mui/icons-material';
import { vendorProfile } from '../mockData';
import { motion } from 'framer-motion';
import { fadeUp } from '../motion';

export default function WelcomeBanner({ onAddProduct, onLendProduct }) {
  // Determine greeting based on current time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <Card
      sx={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #4f46e5 0%, #312e81 100%)',
        color: '#ffffff',
        mb: 4,
        boxShadow: '0 10px 25px -5px rgba(79, 70, 229, 0.3)',
      }}
    >
      {/* Decorative Background Graphics */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
        style={{
          position: 'absolute',
          top: -20,
          right: -20,
          width: 200,
          height: 200,
          pointerEvents: 'none',
        }}
      >
        <Box
          sx={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.05)',
          }}
        />
      </motion.div>
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
        style={{
          position: 'absolute',
          bottom: -50,
          right: 100,
          width: 150,
          height: 150,
          pointerEvents: 'none',
        }}
      >
        <Box
          sx={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.03)',
          }}
        />
      </motion.div>
      
      <CardContent sx={{ p: { xs: 3, sm: 4, md: 5 }, position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            gap: 3,
          }}
        >
          <motion.div variants={fadeUp} initial="hidden" animate="visible">
            <Box>
            <Typography
              variant="h4"
              component="h1"
              sx={{
                fontWeight: 800,
                mb: 1,
                fontSize: { xs: '1.75rem', md: '2.25rem' },
                letterSpacing: '-0.02em',
              }}
            >
              {getGreeting()}, {vendorProfile.name.split(' ')[0]} 👋
            </Typography>
            <Typography
              variant="body1"
              sx={{
                opacity: 0.85,
                fontWeight: 500,
                fontSize: { xs: '0.95rem', md: '1.05rem' },
                maxWidth: 480,
              }}
            >
              Here's what's happening with your business today. Monitor your equipment listings, lending schedules, and pending settlements.
            </Typography>
            </Box>
          </motion.div>

          <Box sx={{ display: 'flex', gap: 2, width: { xs: '100%', sm: 'auto' } }}>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} style={{ flex: 1, display: 'flex' }}>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={onAddProduct}
              sx={{
                backgroundColor: '#ffffff',
                color: 'primary.main',
                fontWeight: 700,
                px: 2.5,
                py: 1.25,
                borderRadius: 2.5,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                '&:hover': {
                  backgroundColor: '#f1f5f9',
                  transform: 'translateY(-2px)',
                },
                width: { xs: '100%', sm: 'auto' },
                transition: 'all 0.2s',
              }}
            >
              Add Product
            </Button>
            </motion.div>
            
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} style={{ flex: 1, display: 'flex' }}>
            <Button
              variant="outlined"
              startIcon={<SwapHoriz />}
              onClick={onLendProduct}
              sx={{
                borderColor: 'rgba(255, 255, 255, 0.4)',
                color: '#ffffff',
                fontWeight: 600,
                px: 2.5,
                py: 1.25,
                borderRadius: 2.5,
                borderWidth: 1.5,
                '&:hover': {
                  borderColor: '#ffffff',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  transform: 'translateY(-2px)',
                },
                width: { xs: '100%', sm: 'auto' },
                transition: 'all 0.2s',
              }}
            >
              Lend Product
            </Button>
            </motion.div>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
