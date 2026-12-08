import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#6495ED',
      light: '#A7C7FF',
      dark: '#255A9B',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#FF6B9D',
      light: '#FFB3CE',
      dark: '#E91E63',
      contrastText: '#ffffff',
    },
    background: {
      default: '#FAFBFF',
      paper: '#ffffff',
    },
    text: {
      primary: '#26364A',
      secondary: '#586779',
    },
    success: {
      main: '#48BB78',
      light: '#9AE6B4',
      dark: '#27804D',
    },
    warning: {
      main: '#ED8936',
      light: '#FBD38D',
      dark: '#9C4C0C',
    },
    info: {
      main: '#4299E1',
      light: '#90CDF4',
      dark: '#24679A',
    },
  },
  typography: {
    fontFamily: '"Inter", "Avenir Next", "Segoe UI", sans-serif',
    h1: {
      fontFamily: 'Georgia, "Times New Roman", serif',
      fontSize: 'clamp(2.75rem, 5vw, 4.75rem)',
      fontWeight: 600,
      lineHeight: 1.08,
      letterSpacing: '-0.04em',
    },
    h2: {
      fontFamily: 'Georgia, "Times New Roman", serif',
      fontSize: 'clamp(2.1rem, 3.5vw, 3.25rem)',
      fontWeight: 600,
      lineHeight: 1.15,
      letterSpacing: '-0.03em',
    },
    h3: {
      fontFamily: 'Georgia, "Times New Roman", serif',
      fontSize: 'clamp(1.75rem, 2.6vw, 2.5rem)',
      fontWeight: 600,
      lineHeight: 1.2,
      letterSpacing: '-0.025em',
    },
    h4: {
      fontFamily: 'Georgia, "Times New Roman", serif',
      fontSize: 'clamp(1.45rem, 2vw, 1.9rem)',
      fontWeight: 600,
      lineHeight: 1.25,
    },
    h5: {
      fontSize: '1.2rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: '1.05rem',
      fontWeight: 650,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.75,
    },
    body2: {
      fontSize: '0.925rem',
      lineHeight: 1.7,
    },
    button: {
      textTransform: 'none',
      fontWeight: 650,
      letterSpacing: '0.005em',
    },
  },
  shape: {
    borderRadius: 18,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#FAFBFF',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          minHeight: 44,
          borderRadius: 999,
          padding: '11px 22px',
          fontSize: '0.96rem',
          fontWeight: 650,
          boxShadow: 'none',
          transition: 'background-color 160ms ease, color 160ms ease, border-color 160ms ease',
          '&:hover': {
            boxShadow: 'none',
          },
          '&:focus-visible': {
            outline: '3px solid rgba(37, 90, 155, 0.4)',
            outlineOffset: 3,
          },
        },
        containedPrimary: {
          backgroundColor: '#255A9B',
          '&:hover': {
            backgroundColor: '#1D487E',
          },
        },
        sizeLarge: {
          minHeight: 52,
          padding: '14px 28px',
          fontSize: '1rem',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          borderRadius: 20,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(250, 251, 255, 0.94)',
          backdropFilter: 'blur(16px)',
          boxShadow: 'none',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid rgba(50, 80, 120, 0.1)',
          borderRadius: 20,
          boxShadow: '0 8px 28px rgba(39, 61, 88, 0.055)',
          transition: 'box-shadow 180ms ease, border-color 180ms ease',
          '&:hover': {
            boxShadow: '0 12px 34px rgba(39, 61, 88, 0.09)',
            borderColor: 'rgba(100, 149, 237, 0.28)',
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          '&::before': {
            display: 'none',
          },
        },
      },
    },
  },
});

export default theme;
