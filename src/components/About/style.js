export const aboutStyles = (theme) => ({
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
  
  facetsGrid: {
    display: 'grid',
    gap: 4,
    gridTemplateColumns: '1fr',
    [theme.breakpoints.up('md')]: {
      gridTemplateColumns: 'repeat(2, 1fr)'
    }
  },
  
  facetCard: {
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
  
  facetContent: {
    p: 4,
    [theme.breakpoints.up('md')]: {
      p: 6
    },
    '&:last-child': {
      pb: 4
    }
  },
  
  facetHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 3,
    mb: 3
  },
  
  iconContainer: {
    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
    p: 2,
    borderRadius: 2,
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    flexShrink: 0
  },
  
  icon: {
    color: theme.palette.common.white,
    fontSize: '1.5rem'
  },
  
  facetText: {
    flex: 1
  },
  
  titleContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    flexWrap: 'wrap',
    mb: 1
  },
  
  facetTitle: {
    fontWeight: 'bold',
    color: theme.palette.text.primary,
    fontSize: '1.5rem'
  },
  
  badge: {
    backgroundColor: theme.palette.accent.main + '1A',
    color: theme.palette.accent.main,
    border: `1px solid ${theme.palette.accent.main}33`,
    fontWeight: 'medium',
    fontSize: '0.75rem'
  },
  
  facetDescription: {
    color: theme.palette.text.secondary,
    lineHeight: 1.6
  }
});