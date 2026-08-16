
import { Card, CardHeader, CardContent, Typography, Box, Stack, Divider } from '@mui/material';
import { LightbulbOutlined, AutoAwesomeOutlined, TrendingUp, Celebration } from '@mui/icons-material';
import { smartSuggestions } from '../mockData';

import { StaggerGroup, StaggerItem } from '../AnimatedComponents';

const getSuggestionIcon = (type) => {
  switch (type) {
    case 'insight':
      return <LightbulbOutlined sx={{ color: 'warning.main', fontSize: 20 }} />;
    case 'trend':
      return <TrendingUp sx={{ color: 'info.main', fontSize: 20 }} />;
    case 'festival':
      return <Celebration sx={{ color: 'error.main', fontSize: 20 }} />;
    default:
      return <AutoAwesomeOutlined sx={{ color: 'primary.main', fontSize: 20 }} />;
  }
};

export default function SmartSuggestions() {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        border: '1.5px solid',
        borderColor: 'primary.light' + '3a', // Subtle purple border to indicate "AI Assist"
        background: 'linear-gradient(to bottom, #ffffff 0%, #fafcff 100%)',
      }}
    >
      {/* Decorative AI indicator banner */}
      <Box
        sx={{
          position: 'absolute',
          top: 14,
          right: 16,
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          backgroundColor: 'primary.main' + '12',
          py: 0.25,
          px: 1,
          borderRadius: 2,
          '@keyframes shimmer': { '0%': { opacity: 0.7 }, '50%': { opacity: 1 }, '100%': { opacity: 0.7 } },
          animation: 'shimmer 3s ease-in-out infinite'
        }}
      >
        <AutoAwesomeOutlined sx={{ color: 'primary.main', fontSize: 12 }} />
        <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 800, fontSize: '0.65rem', textTransform: 'uppercase' }}>
          AI Copilot
        </Typography>
      </Box>

      <CardHeader
        title={
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Smart Suggestions
          </Typography>
        }
        subheader="Proactive actions to optimize rental revenues"
        sx={{ pb: 1 }}
      />
      <CardContent sx={{ p: 2.5, flexGrow: 1 }}>
        <StaggerGroup>
          <Stack spacing={2}>
            {smartSuggestions.map((s, idx) => (
              <StaggerItem key={s.id}>
                <Box
                sx={{
                  display: 'flex',
                  gap: 1.5,
                  alignItems: 'flex-start',
                  p: 1.5,
                  borderRadius: 2.5,
                  '&:hover': {
                    backgroundColor: '#ffffff',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
                  },
                }}
              >
                <Box
                  sx={{
                    p: 1,
                    borderRadius: 2,
                    backgroundColor: 'background.default',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid #f1f5f9',
                  }}
                >
                  {getSuggestionIcon(s.type)}
                </Box>
                
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.25 }}>
                    {s.message}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500, display: 'block', lineHeight: 1.4 }}>
                    <Box component="span" sx={{ fontWeight: 750, color: 'primary.main' }}>Action: </Box>
                    {s.recommendation}
                  </Typography>
                </Box>
              </Box>
                {idx < smartSuggestions.length - 1 && <Divider sx={{ opacity: 0.5 }} />}
              </StaggerItem>
            ))}
          </Stack>
        </StaggerGroup>
      </CardContent>
    </Card>
  );
}
