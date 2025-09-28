export const heroStyles = (theme) => ({
  section: {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  },
  
  background: {
    position: 'absolute',
    inset: 0,
    zIndex: 0
  },
  
  gradientOverlay: {
    position: 'absolute',
    inset: 0,
    background: `linear-gradient(135deg, ${theme.palette.primary.main}E6, ${theme.palette.secondary.main}E6)`
  },
  
  imageOverlay: {
    position: 'absolute',
    inset: 0,
    opacity: 0.2,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  },
  
  content: {
    position: 'relative',
    zIndex: 10,
    textAlign: 'center',
    color: theme.palette.common.white,
    px: 3,
    maxWidth: '1200px',
    margin: '0 auto'
  },
  
  textContainer: {
    animation: 'fadeInUp 1s ease-out'
  },
  
  title: {
    fontSize: '4rem',
    fontWeight: 'bold',
    mb: 3,
    lineHeight: 1.1,
    display: 'block',
    [theme.breakpoints.up('md')]: {
      fontSize: '6rem'
    }
  },
  
  gradientText: {
    background: `linear-gradient(135deg, ${theme.palette.common.white}, ${theme.palette.secondary.light})`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    display: 'block',
    fontSize: '4rem',
    fontWeight: 'bold',
    [theme.breakpoints.up('md')]: {
      fontSize: '6rem'
    }
  },
  
  subtitle: {
    fontSize: '1.25rem',
    color: theme.palette.common.white + 'E6',
    mb: 6,
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: 1.6,
    [theme.breakpoints.up('md')]: {
      fontSize: '1.5rem'
    }
  },
  
  buttonContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
    justifyContent: 'center',
    [theme.breakpoints.up('sm')]: {
      flexDirection: 'row'
    }
  },
  
  primaryButton: {
    backgroundColor: theme.palette.common.white + '1A',
    backdropFilter: 'blur(10px)',
    border: `1px solid ${theme.palette.common.white}33`,
    color: theme.palette.common.white,
    padding: '12px 32px',
    fontSize: '1.1rem',
    fontWeight: 'medium',
    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: theme.palette.common.white + '33',
      boxShadow: '0 6px 25px rgba(0,0,0,0.2)',
      transform: 'translateY(-2px)'
    }
  },
  
  secondaryButton: {
    borderColor: theme.palette.common.white + '4D',
    color: theme.palette.common.white,
    padding: '12px 32px',
    fontSize: '1.1rem',
    fontWeight: 'medium',
    backdropFilter: 'blur(10px)',
    backgroundColor: 'transparent',
    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: theme.palette.common.white + '1A',
      borderColor: theme.palette.common.white,
      boxShadow: '0 6px 25px rgba(0,0,0,0.2)',
      transform: 'translateY(-2px)'
    }
  },
  
  scrollIndicator: {
    position: 'absolute',
    bottom: 32,
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 10
  },
  
  scrollButton: {
    color: theme.palette.common.white + 'B3',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 1,
    animation: 'bounce 2s infinite',
    transition: 'color 0.3s ease',
    '&:hover': {
      color: theme.palette.common.white
    },
    '@keyframes bounce': {
      '0%, 20%, 50%, 80%, 100%': {
        transform: 'translateY(0)'
      },
      '40%': {
        transform: 'translateY(-10px)'
      },
      '60%': {
        transform: 'translateY(-5px)'
      }
    }
  },
  
  scrollIcon: {
    fontSize: '2.5rem'
  },
  
  // Animations
  '@global': {
    '@keyframes fadeInUp': {
      from: {
        opacity: 0,
        transform: 'translateY(30px)'
      },
      to: {
        opacity: 1,
        transform: 'translateY(0)'
      }
    }
  }
});