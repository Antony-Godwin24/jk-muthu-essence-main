import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Chip,
  useTheme
} from '@mui/material';
import {
  People,
  Handshake,
  MenuBook,
  EmojiEvents
} from '@mui/icons-material';
import { communityStyles } from './style';
import communityImage from '@/assets/community-work.jpg';

export const CommunitySection = () => {
  const theme = useTheme();
  const styles = communityStyles(theme, communityImage);

  const initiatives = [
    {
      icon: People,
      title: "Community Networks",
      description: "Building vibrant communities that foster collaboration, learning, and mutual support among members.",
      impact: "5000+ Members",
      badge: "Active"
    },
    {
      icon: Handshake,
      title: "Social Initiatives",
      description: "Leading various charitable projects and social welfare programs to create lasting positive change.",
      impact: "50+ Projects",
      badge: "Ongoing"
    },
    {
      icon: MenuBook,
      title: "Educational Programs",
      description: "Developing and supporting educational initiatives that empower individuals with knowledge and skills.",
      impact: "1000+ Students",
      badge: "Growing"
    },
    {
      icon: EmojiEvents,
      title: "Recognition Programs",
      description: "Creating platforms to celebrate and recognize outstanding contributions to society and business.",
      impact: "100+ Awards",
      badge: "Annual"
    }
  ];

  return (
    <Box component="section" sx={styles.section}>
      <Box sx={styles.container}>
        {/* Header Section */}
        <Box sx={styles.header}>
          <Typography variant="h2" component="h2" sx={styles.title}>
            Community &
            <Box component="span" sx={styles.gradientText}>Social Impact</Box>
          </Typography>
          <Typography variant="h6" component="p" sx={styles.subtitle}>
            Creating meaningful connections and driving positive change through 
            community building and social initiatives.
          </Typography>
        </Box>

        {/* Hero Image */}
        <Box sx={styles.heroImageContainer}>
          <Box sx={styles.heroImage}>
            <Box sx={styles.heroOverlay} />
            <Box sx={styles.heroContent}>
              <Typography variant="h3" component="h3" sx={styles.heroTitle}>
                Empowering Communities
              </Typography>
              <Typography variant="body1" sx={styles.heroText}>
                Together, we build stronger communities and create opportunities for everyone to thrive.
              </Typography>
              <Button variant="contained" sx={styles.heroButton}>
                Join Our Community
              </Button>
            </Box>
          </Box>
        </Box>

        {/* Initiatives Grid */}
        <Box sx={styles.initiativesGrid}>
          {initiatives.map((initiative, index) => (
            <Card key={index} sx={styles.initiativeCard}>
              <CardContent sx={styles.initiativeContent}>
                <Box sx={styles.initiativeHeader}>
                  <Box sx={styles.initiativeIcon}>
                    <initiative.icon sx={styles.icon} />
                  </Box>
                  <Box sx={styles.initiativeText}>
                    <Box sx={styles.titleContainer}>
                      <Typography variant="h5" component="h3" sx={styles.initiativeTitle}>
                        {initiative.title}
                      </Typography>
                      <Chip 
                        label={initiative.badge}
                        sx={styles.badge}
                        size="small"
                      />
                    </Box>
                    <Typography variant="body2" sx={styles.impactText}>
                      {initiative.impact}
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="body1" sx={styles.initiativeDescription}>
                  {initiative.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  );
};