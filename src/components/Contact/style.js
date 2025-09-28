export const contactStyles = (theme) => ({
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
  
  gridContainer: {
    display: 'grid',
    gap: 6,
    gridTemplateColumns: '1fr',
    [theme.breakpoints.up('lg')]: {
      gridTemplateColumns: '1fr 1fr'
    }
  },
  
  formCard: {
    background: `linear-gradient(135deg, ${theme.palette.background.paper}, ${theme.palette.background.default})`,
    boxShadow: '0 8px 40px rgba(0,0,0,0.12)',
    border: 'none'
  },
  
  formContent: {
    p: 4,
    [theme.breakpoints.up('md')]: {
      p: 6
    }
  },
  
  formTitle: {
    fontWeight: 'bold',
    color: theme.palette.primary.main,
    mb: 4
  },
  
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4
  },
  
  nameGrid: {
    display: 'grid',
    gap: 3,
    gridTemplateColumns: '1fr',
    [theme.breakpoints.up('sm')]: {
      gridTemplateColumns: '1fr 1fr'
    }
  },
  
  textField: {
    '& .MuiOutlinedInput-root': {
      backgroundColor: theme.palette.background.paper,
      '&:hover .MuiOutlinedInput-notchedOutline': {
        borderColor: theme.palette.primary.main + '50'
      },
      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
        borderColor: theme.palette.primary.main
      }
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: theme.palette.primary.main
    }
  },
  
  submitButton: {
    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
    color: theme.palette.common.white,
    padding: '12px 24px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    transition: 'all 0.3s ease',
    '&:hover': {
      opacity: 0.9,
      boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
      transform: 'translateY(-2px)'
    }
  },
  
  infoContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4
  },
  
  infoCard: {
    background: `linear-gradient(135deg, ${theme.palette.background.paper}, ${theme.palette.background.default})`,
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    border: 'none'
  },
  
  infoContent: {
    p: 4,
    [theme.breakpoints.up('md')]: {
      p: 6
    }
  },
  
  infoTitle: {
    fontWeight: 'bold',
    color: theme.palette.primary.main,
    mb: 4
  },
  
  contactList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4
  },
  
  contactItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 3
  },
  
  contactIcon: {
    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
    p: 2,
    borderRadius: 2,
    flexShrink: 0
  },
  
  icon: {
    color: theme.palette.common.white,
    fontSize: '1.25rem'
  },
  
  contactLabel: {
    color: theme.palette.text.secondary,
    fontSize: '0.875rem',
    mb: 0.5
  },
  
  contactValue: {
    color: theme.palette.primary.main,
    fontWeight: 'medium',
    textDecoration: 'none',
    transition: 'color 0.3s ease',
    '&:hover': {
      color: theme.palette.secondary.main
    }
  },
  
  socialCard: {
    background: `linear-gradient(135deg, ${theme.palette.background.paper}, ${theme.palette.background.default})`,
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    border: 'none'
  },
  
  socialContent: {
    p: 4,
    [theme.breakpoints.up('md')]: {
      p: 6
    }
  },
  
  socialTitle: {
    fontWeight: 'bold',
    color: theme.palette.primary.main,
    mb: 4
  },
  
  socialLinks: {
    display: 'flex',
    gap: 3
  },
  
  socialLink: {
    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
    p: 2,
    borderRadius: 2,
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    '&:hover': {
      boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
      transform: 'scale(1.1)'
    }
  },
  
  socialIcon: {
    color: theme.palette.common.white,
    fontSize: '1.5rem'
  }
});