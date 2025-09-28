export const businessStyles = (theme, businessImage) => ({
  section: {
    py: 10,
    px: 3,
    backgroundColor: theme.palette.secondary.main + '20',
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
  
  featuredImageContainer: {
    mb: 8,
    [theme.breakpoints.up('md')]: {
      mb: 12
    }
  },
  
  featuredImage: {
    position: 'relative',
    borderRadius: 3,
    overflow: 'hidden',
    boxShadow: '0 8px 40px rgba(0,0,0,0.15)',
    height: 320,
    backgroundImage: `url(${businessImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    [theme.breakpoints.up('md')]: {
      height: 400
    }
  },
  
  imageOverlay: {
    position: 'absolute',
    inset: 0,
    background: `linear-gradient(135deg, ${theme.palette.primary.main}99, ${theme.palette.secondary.main}99)`
  },
  
  imageContent: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    color: theme.palette.common.white,
    p: 4
  },
  
  imageTitle: {
    fontSize: '2rem',
    fontWeight: 'bold',
    mb: 4,
    [theme.breakpoints.up('md')]: {
      fontSize: '2.5rem'
    }
  },
  
  imageButton: {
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
  
  businessGrid: {
    display: 'grid',
    gap: 4,
    gridTemplateColumns: '1fr',
    [theme.breakpoints.up('md')]: {
      gridTemplateColumns: 'repeat(2, 1fr)'
    }
  },
  
  businessCard: {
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
  
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 3
  },
  
  cardIcon: {
    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
    p: 2,
    borderRadius: 2,
    flexShrink: 0
  },
  
  icon: {
    color: theme.palette.common.white,
    fontSize: '1.5rem'
  },
  
  cardTitle: {
    fontWeight: 'bold',
    color: theme.palette.text.primary,
    mb: 0.5
  },
  
  cardStatus: {
    color: theme.palette.accent.main,
    fontWeight: 'medium',
    fontSize: '0.875rem'
  },
  
  cardDescription: {
    color: theme.palette.text.secondary,
    lineHeight: 1.6
  }
});