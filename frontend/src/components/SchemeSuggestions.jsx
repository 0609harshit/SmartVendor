import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Typography,
  Box,
  Button,
  Chip,
} from '@mui/material';
import { Celebration, StarBorder, ArrowForward } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { hover, tap } from '../motion';
import { StaggerGroup, StaggerItem } from '../AnimatedComponents';
import { festivalSchemes } from '../mockData';

export default function SchemeSuggestions({ onApplyScheme, setActiveTab }) {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardHeader
        title={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Celebration sx={{ color: 'warning.main', fontSize: 24 }} />
            <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
              Recommended Schemes for You
            </Typography>
          </Box>
        }
        subheader="AI-driven growth opportunities tailored to your active inventory"
        sx={{ pb: 1 }}
      />
      <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <StaggerGroup>
          <Grid container spacing={3} sx={{ mb: 2 }}>
            {festivalSchemes.map((scheme) => (
              <Grid item xs={12} sm={6} md={4} key={scheme.id}>
                <StaggerItem style={{ height: '100%' }}>
                  <motion.div whileHover={hover.card} whileTap={tap.card} style={{ height: '100%' }}>
                    <Box
                      sx={{
                        p: 2.5,
                  height: '100%',
                  borderRadius: 3.5,
                  border: '1.5px dashed',
                  borderColor: 'divider',
                  backgroundColor: '#fafafa',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  '&:hover': {
                    borderColor: 'primary.light',
                    backgroundColor: '#ffffff',
                    boxShadow: '0 8px 20px -8px rgba(79, 70, 229, 0.08)',
                  },
                  transition: 'all 0.2s ease-in-out',
                }}
              >
                {/* Header Tag */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Chip
                    label={scheme.status}
                    color={scheme.badgeColor}
                    size="small"
                    sx={{
                      fontWeight: 700,
                      fontSize: '0.7rem',
                      height: 22,
                    }}
                  />
                  <StarBorder sx={{ color: 'warning.light', fontSize: 20 }} />
                </Box>

                {/* Content */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
                    {scheme.title}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main', mb: 1.5, fontSize: '0.825rem' }}>
                    {scheme.tagline}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem', mb: 2 }}>
                    {scheme.description}
                  </Typography>

                  {/* Highlights/Rules */}
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      backgroundColor: 'background.default',
                      border: '1px solid #f1f5f9',
                    }}
                  >
                    <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', color: 'text.primary', mb: 0.5 }}>
                      Offer details:
                    </Typography>
                    <Typography variant="caption" sx={{ fontWeight: 500, color: 'text.secondary', display: 'block' }}>
                      {scheme.offerText}
                    </Typography>
                  </Box>
                </Box>

                {/* Actions */}
                <Button
                  fullWidth
                  variant="outlined"
                  size="small"
                  onClick={() => onApplyScheme(scheme.title)}
                  sx={{
                    fontWeight: 700,
                    borderRadius: 2,
                    borderColor: 'primary.main',
                    color: 'primary.main',
                    '&:hover': {
                      backgroundColor: 'primary.main',
                      color: '#ffffff',
                    },
                    py: 0.75,
                    transition: 'all 0.15s',
                  }}
                >
                  {scheme.buttonText}
                </Button>
                    </Box>
                  </motion.div>
                </StaggerItem>
              </Grid>
            ))}
          </Grid>
        </StaggerGroup>
        
        {/* Footer Actions */}
        <Box sx={{ mt: 'auto', pt: 2, display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid #f1f5f9' }}>
          <Button
            size="small"
            color="primary"
            endIcon={<ArrowForward />}
            onClick={() => setActiveTab('Schemes')}
            sx={{
              fontWeight: 600,
              '&:hover': {
                backgroundColor: 'rgba(79, 70, 229, 0.04)',
                transform: 'translateX(4px)',
              },
              transition: 'transform 0.2s, background-color 0.2s',
            }}
          >
            View All Schemes
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
