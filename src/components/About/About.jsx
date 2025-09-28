import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  useTheme
} from '@mui/material';
import {
  Business,
  People,
  Favorite,
  EmojiObjects
} from '@mui/icons-material';
import { aboutStyles } from './style';

export const About = () => {
  const theme = useTheme();
  const styles = aboutStyles(theme);

  const facets = [
    {
      icon: Business,
      title: "Entrepreneur",
      description: "Building innovative businesses that create value and drive economic growth across multiple industries.",
      badge: "Business Leader"
    },
    {
      icon: People,
      title: "Community Builder",
      description: "Creating and nurturing communities that bring people together for meaningful connections and collaboration.",
      badge: "Network Creator"
    },
    {
      icon: Favorite,
      title: "Social Impact",
      description: "Dedicated to making a positive difference through various social initiatives and charitable work.",
      badge: "Change Maker"
    },
    {
      icon: EmojiObjects,
      title: "Innovator",
      description: "Constantly exploring new ideas and technologies to solve problems and create opportunities.",
      badge: "Visionary"
    }
  ];

  return (
    <Box component="section" id="about" sx={styles.section}>
      <Box sx={styles.container}>
        {/* Header Section */}
        <Box sx={styles.header}>
          <Typography variant="h2" component="h2" sx={styles.title}>
            Multi-Faceted
            <Box component="span" sx={styles.gradientText}>Leadership</Box>
          </Typography>
          <Typography variant="h6" component="p" sx={styles.subtitle}>
            From entrepreneurship to community building, from innovation to social impact – 
            discover the diverse dimensions that define my mission and vision.
          </Typography>
        </Box>

        {/* Facets Grid */}
        <Box sx={styles.facetsGrid}>
          {facets.map((facet, index) => (
            <Card key={index} sx={styles.facetCard}>
              <CardContent sx={styles.facetContent}>
                <Box sx={styles.facetHeader}>
                  <Box sx={styles.iconContainer}>
                    <facet.icon sx={styles.icon} />
                  </Box>
                  <Box sx={styles.facetText}>
                    <Box sx={styles.titleContainer}>
                      <Typography variant="h5" component="h3" sx={styles.facetTitle}>
                        {facet.title}
                      </Typography>
                      <Chip 
                        label={facet.badge}
                        sx={styles.badge}
                        size="small"
                      />
                    </Box>
                  </Box>
                </Box>
                <Typography variant="body1" sx={styles.facetDescription}>
                  {facet.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  );
};