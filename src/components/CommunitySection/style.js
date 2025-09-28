export const communityStyles = (theme, communityImage) => ({
  section: {
    py: 10,
    px: 3,
    [theme.breakpoints.up('md')]: {
      py: 15,
      px: 6
    }
  },
  
  container: {
    maxWidth: '1200px',
    margin: '0 auto'
  },
  
  header: {
    textAlign: 'center',
    mb: 8,
    [theme.breakpoints.up('md')]: {
      mb: 12
    }
  },
  
  title: {
    fontSize: '3rem',
    fontWeight: 'bold',
    color: theme.palette.primary.main,
    mb: 2,
    display: 'block',
    [theme.breakpoints.up('md')]: {
      fontSize: '3.5rem'
    }
  },
  
  gradientText: {
    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    display: 'block',
    fontSize: '3rem',
    fontWeight: 'bold',
    [theme.breakpoints.up('md')]: {
      fontSize: '3.5rem'
    }
  },
  
  subtitle: {
    fontSize: '1.25rem',
    color: theme.palette.text.secondary,
    maxWidth: '800px',
    margin: '0 auto',
    lineHeight: 1.6
  },
  
  heroImageContainer: {
    mb: 8,
    [theme.breakpoints.up('md')]: {
      mb: 12
    }
  },
  
  heroImage: {
    position: 'relative',
    borderRadius: 3,
    overflow: 'hidden',
    boxShadow: '0 8px 40px rgba(0,0,0,0.15)',
    height: 320,
    backgroundImage: `url(${communityImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    [theme.breakpoints.up('md')]: {
      height: 400
    }
  },
  
  heroOverlay: {
    position: 'absolute',
    inset: 0,
    background: `linear-gradient(to right, ${theme.palette.primary.main}CC, ${theme.palette.accent.main}99)`
  },
  
  heroContent: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    color: theme.palette.common.white,
    p: 4,
    maxWidth: '800px',
    margin: '0 auto'
  },
  
  heroTitle: {
    fontSize: '2rem',
    fontWeight: 'bold',
    mb: 3,
    [theme.breakpoints.up('md')]: {
      fontSize: '2.5rem'
    }
  },
  
  heroText: {
    fontSize: '1.125rem',
    color: theme.palette.common.white + 'E6',
    mb: 4,
    lineHeight: 1.6
  },
  
  heroButton: {
    backgroundColor: theme.palette.common.white + '33',
    backdropFilter: 'blur(10px)',
    border: `1px solid ${theme.palette.common.white}4D`,
    color: theme.palette.common.white,
    padding: '10px 24px',
    fontSize: '1rem',
    fontWeight: 'medium',
    '&:hover': {
      backgroundColor: theme.palette.common.white + '4D',
      borderColor: theme.palette.common.white
    }
  },
  
  initiativesGrid: {
    display: 'grid',
    gap: 4,
    gridTemplateColumns: '1fr',
    [theme.breakpoints.up('md')]: {
      gridTemplateColumns: 'repeat(2, 1fr)'
    }
  },
  
  initiativeCard: {
    background: `linear-gradient(135deg, ${theme.palette.background.paper}, ${theme.palette.background.default})`,
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    border: 'none',
    transition: 'all 0.3s ease',
    height: '100%',
    '&:hover': {
      boxShadow: '0 8px 40px rgba(0,0,0,0.15)',
      transform: 'translateY(-4px)'
    }
  },
  
  initiativeContent: {
    p: 4,
    [theme.breakpoints.up('md')]: {
      p: 6
    }
  },
  
  initiativeHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 3,
    mb: 4
  },
  
  initiativeIcon: {
    background: `linear-gradient(135deg, ${theme.palette.accent.main}, ${theme.palette.secondary.main})`,
    p: 2,
    borderRadius: 2,
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    flexShrink: 0
  },
  
  icon: {
    color: theme.palette.common.white,
    fontSize: '1.5rem'
  },
  
  initiativeText: {
    flex: 1
  },
  
  titleContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    flexWrap: 'wrap',
    mb: 1
  },
  
  initiativeTitle: {
    fontWeight: 'bold',
    color: theme.palette.text.primary,
    fontSize: '1.25rem'
  },
  
  badge: {
    backgroundColor: theme.palette.accent.main + '1A',
    color: theme.palette.accent.main,
    border: `1px solid ${theme.palette.accent.main}33`,
    fontWeight: 'medium',
    fontSize: '0.75rem'
  },
  
  impactText: {
    color: theme.palette.primary.main + 'B3',
    fontWeight: 'medium',
    fontSize: '0.875rem'
  },
  
  initiativeDescription: {
    color: theme.palette.text.secondary,
    lineHeight: 1.6
  }
});