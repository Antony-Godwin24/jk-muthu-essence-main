import React from 'react';
import {
  Button,
  Typography,
  Box,
  useTheme
} from '@mui/material';
import { KeyboardArrowDown } from '@mui/icons-material';
import { heroStyles } from './style';
import heroImage from '@/assets/jk-muthu-hero.jpg'; // Add this import

export const Hero = () => {
  const theme = useTheme();
  const styles = heroStyles(theme, heroImage); // Pass heroImage to styles

  const scrollToNext = () => {
    const nextSection = document.getElementById('about');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box component="section" sx={styles.section}>
      {/* Background */}
      <Box sx={styles.background}>
        <Box sx={styles.gradientOverlay} />
        <Box sx={styles.imageOverlay} />
      </Box>

      {/* Content */}
      <Box sx={styles.content}>
        <Box sx={styles.textContainer}>
          <Typography variant="h1" component="h1" sx={styles.title}>
            JK
            <Box component="span" sx={styles.gradientText}>Muthu</Box>
          </Typography>
          <Typography variant="h5" component="p" sx={styles.subtitle}>
            Entrepreneur • Community Builder • Social Impact Leader
          </Typography>
          <Box sx={styles.buttonContainer}>
            <Button 
              variant="contained"
              size="large"
              sx={styles.primaryButton}
              onClick={scrollToNext}
            >
              Discover My Journey
            </Button>
            <Button 
              variant="outlined"
              size="large"
              sx={styles.secondaryButton}
            >
              Get in Touch
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Scroll indicator */}
      <Box sx={styles.scrollIndicator}>
        <Box
          component="button"
          onClick={scrollToNext}
          sx={styles.scrollButton}
        >
          <KeyboardArrowDown sx={styles.scrollIcon} />
        </Box>
      </Box>
    </Box>
  );
};