import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Box,
  Button,
  useTheme,
} from '@mui/material';
import {
  TrendingUp,
  TrackChanges,
  Public,
  Bolt
} from '@mui/icons-material';
import { businessStyles } from './style';
import businessImage from '@/assets/business-network.jpg';

export const BusinessSection = () => {
  const theme = useTheme();
  const styles = businessStyles(theme, businessImage);

  const businesses = [
    {
      icon: TrendingUp,
      title: "Tech Ventures",
      description: "Leading innovative technology companies that transform industries and create digital solutions for tomorrow's challenges.",
      status: "Active Portfolio"
    },
    {
      icon: TrackChanges,
      title: "Strategic Consulting",
      description: "Helping businesses scale and optimize their operations through strategic planning and innovative methodologies.",
      status: "Growing Practice"
    },
    {
      icon: Public,
      title: "Global Partnerships",
      description: "Building international business relationships and facilitating cross-border collaborations for mutual growth.",
      status: "Expanding Network"
    },
    {
      icon: Bolt,
      title: "Startup Incubation",
      description: "Mentoring and investing in early-stage startups with high potential for social and economic impact.",
      status: "Active Investor"
    }
  ];

  return (
    <Box component="section" sx={styles.section}>
      <Box sx={styles.container}>
        {/* Header Section */}
        <Box sx={styles.header}>
          <Typography variant="h2" component="h2" sx={styles.title}>
            Business
            <Box component="span" sx={styles.gradientText}>Ventures</Box>
          </Typography>
          <Typography variant="h6" component="p" sx={styles.subtitle}>
            A diverse portfolio of businesses and initiatives focused on innovation, 
            growth, and positive impact across multiple sectors.
          </Typography>
        </Box>

        {/* Featured Image */}
        <Box sx={styles.featuredImageContainer}>
          <Box sx={styles.featuredImage}>
            <Box sx={styles.imageOverlay} />
            <Box sx={styles.imageContent}>
              <Typography variant="h3" component="h3" sx={styles.imageTitle}>
                Building Tomorrow's Economy
              </Typography>
              <Button variant="contained" sx={styles.imageButton}>
                View Portfolio
              </Button>
            </Box>
          </Box>
        </Box>

        {/* Business Cards */}
        <Box sx={styles.businessGrid}>
          {businesses.map((business, index) => (
            <Card key={index} sx={styles.businessCard}>
              <CardHeader
                title={
                  <Box sx={styles.cardHeader}>
                    <Box sx={styles.cardIcon}>
                      <business.icon sx={styles.icon} />
                    </Box>
                    <Box>
                      <Typography variant="h5" component="h3" sx={styles.cardTitle}>
                        {business.title}
                      </Typography>
                      <Typography variant="body2" sx={styles.cardStatus}>
                        {business.status}
                      </Typography>
                    </Box>
                  </Box>
                }
              />
              <CardContent>
                <Typography variant="body1" sx={styles.cardDescription}>
                  {business.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  );
};