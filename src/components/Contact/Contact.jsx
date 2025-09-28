import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  TextField,
  useTheme
} from '@mui/material';
import {
  Email,
  Phone,
  LocationOn,
  LinkedIn,
  Twitter,
  Instagram
} from '@mui/icons-material';
import { contactStyles } from './style';

export const Contact = () => {
  const theme = useTheme()
  const styles = contactStyles(theme);

  const contactInfo = [
    {
      icon: Email,
      label: "Email",
      value: "hello@jkmuthu.com",
      link: "mailto:hello@jkmuthu.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 98765 43210",
      link: "tel:+919876543210"
    },
    {
      icon: LocationOn,
      label: "Location",
      value: "Chennai, India",
      link: "#"
    }
  ];

  const socialLinks = [
    { icon: LinkedIn, label: "LinkedIn", link: "#" },
    { icon: Twitter, label: "Twitter", link: "#" },
    { icon: Instagram, label: "Instagram", link: "#" }
  ];

  return (
    <Box component="section" sx={styles.section}>
      <Box sx={styles.container}>
        {/* Header Section */}
        <Box sx={styles.header}>
          <Typography variant="h2" component="h2" sx={styles.title}>
            Let's
            <Box component="span" sx={styles.gradientText}>Connect</Box>
          </Typography>
          <Typography variant="h6" component="p" sx={styles.subtitle}>
            Ready to collaborate, discuss opportunities, or simply have a conversation? 
            I'd love to hear from you.
          </Typography>
        </Box>

        <Box sx={styles.gridContainer}>
          {/* Contact Form */}
          <Card sx={styles.formCard}>
            <CardContent sx={styles.formContent}>
              <Typography variant="h4" component="h3" sx={styles.formTitle}>
                Send a Message
              </Typography>
              <Box component="form" sx={styles.form}>
                <Box sx={styles.nameGrid}>
                  <TextField
                    fullWidth
                    label="First Name"
                    placeholder="Your first name"
                    sx={styles.textField}
                  />
                  <TextField
                    fullWidth
                    label="Last Name"
                    placeholder="Your last name"
                    sx={styles.textField}
                  />
                </Box>
                <TextField
                  fullWidth
                  type="email"
                  label="Email"
                  placeholder="your.email@example.com"
                  sx={styles.textField}
                />
                <TextField
                  fullWidth
                  label="Subject"
                  placeholder="What's this about?"
                  sx={styles.textField}
                />
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Message"
                  placeholder="Tell me more about your idea or inquiry..."
                  sx={styles.textField}
                />
                <Button 
                  variant="contained" 
                  fullWidth 
                  sx={styles.submitButton}
                >
                  Send Message
                </Button>
              </Box>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <Box sx={styles.infoContainer}>
            <Card sx={styles.infoCard}>
              <CardContent sx={styles.infoContent}>
                <Typography variant="h4" component="h3" sx={styles.infoTitle}>
                  Get in Touch
                </Typography>
                <Box sx={styles.contactList}>
                  {contactInfo.map((info, index) => (
                    <Box key={index} sx={styles.contactItem}>
                      <Box sx={styles.contactIcon}>
                        <info.icon sx={styles.icon} />
                      </Box>
                      <Box>
                        <Typography variant="body2" sx={styles.contactLabel}>
                          {info.label}
                        </Typography>
                        <Box
                          component="a"
                          href={info.link}
                          sx={styles.contactValue}
                        >
                          {info.value}
                        </Box>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>

            <Card sx={styles.socialCard}>
              <CardContent sx={styles.socialContent}>
                <Typography variant="h5" component="h3" sx={styles.socialTitle}>
                  Follow Me
                </Typography>
                <Box sx={styles.socialLinks}>
                  {socialLinks.map((social, index) => (
                    <Box
                      key={index}
                      component="a"
                      href={social.link}
                      sx={styles.socialLink}
                      aria-label={social.label}
                    >
                      <social.icon sx={styles.socialIcon} />
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};