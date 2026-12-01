import { createTheme, alpha } from '@mui/material/styles';

export const auroraGradient = 'linear-gradient(135deg, #19D3B0 0%, #3FA7E8 50%, #7C5CFF 100%)';

export const getTheme = (mode) => {
  const dark = mode === 'dark';
  return createTheme({
    palette: {
      mode,
      primary: { main: dark ? '#2EDCBC' : '#0B8F7C', contrastText: dark ? '#06231E' : '#FFFFFF' },
      secondary: { main: dark ? '#9A84FF' : '#5B3DF5' },
      background: dark
        ? { default: '#0A1224', paper: '#111B33' }
        : { default: '#F3F6FB', paper: '#FFFFFF' },
      text: dark
        ? { primary: '#E8EEF9', secondary: '#9FB0CC' }
        : { primary: '#0A1224', secondary: '#4F5F7D' },
      divider: dark ? alpha('#9FB0CC', 0.16) : alpha('#0A1224', 0.09)
    },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily: '"Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif',
      h1: { fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1.05 },
      h2: { fontWeight: 800, letterSpacing: '-0.03em' },
      h3: { fontWeight: 700, letterSpacing: '-0.02em' },
      h4: { fontWeight: 700, letterSpacing: '-0.02em' },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 700 },
      button: { textTransform: 'none', fontWeight: 700 }
    },
    components: {
      MuiCssBaseline: { styleOverrides: { body: { WebkitFontSmoothing: 'antialiased' } } },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: { root: { borderRadius: 12, paddingInline: 22 }, sizeLarge: { paddingBlock: 12, fontSize: '1rem' } }
      },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({ border: `1px solid ${theme.palette.divider}`, boxShadow: 'none' })
        }
      },
      MuiTextField: { defaultProps: { variant: 'outlined', fullWidth: true } },
      MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 12 } } }
    }
  });
};
