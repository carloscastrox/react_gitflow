import { AppBar, Toolbar, Container, Box, Button, IconButton, Tooltip, useTheme } from '@mui/material';
import { alpha } from '@mui/material/styles';
import DarkModeIcon from '@mui/icons-material/DarkModeRounded';
import LightModeIcon from '@mui/icons-material/LightModeRounded';
import { Link as RouterLink } from 'react-router-dom';
import Logo from './Logo.jsx';
import { useColorMode } from '../context/ColorModeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const theme = useTheme();
  const { mode, toggle } = useColorMode();
  const { user, logout } = useAuth();

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{
        bgcolor: alpha(theme.palette.background.default, 0.8),
        backdropFilter: 'blur(14px)',
        borderBottom: `1px solid ${theme.palette.divider}`
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: 70, gap: 1 }}>
          <Box component={RouterLink} to="/" sx={{ textDecoration: 'none', color: 'inherit', flexGrow: 1 }}>
            <Logo />
          </Box>
          <Tooltip title={mode === 'dark' ? 'Cambiar a modo día' : 'Cambiar a modo oscuro'}>
            <IconButton onClick={toggle} aria-label="Cambiar tema" sx={{ border: `1px solid ${theme.palette.divider}` }}>
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Tooltip>
          {user ? (
            <>
              {user.role === 'admin' && <Button component={RouterLink} to="/admin" color="inherit">Panel admin</Button>}
              <Button component={RouterLink} to="/dashboard" color="inherit">Mi cuenta</Button>
              <Button variant="outlined" color="inherit" onClick={logout} sx={{ borderColor: 'divider' }}>Cerrar sesión</Button>
            </>
          ) : (
            <>
              <Button component={RouterLink} to="/login" color="inherit" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>Iniciar sesión</Button>
              <Button component={RouterLink} to="/register" variant="contained">Abrir cuenta</Button>
            </>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
