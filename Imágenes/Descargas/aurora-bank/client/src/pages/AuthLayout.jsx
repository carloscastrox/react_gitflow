import { Box, Typography, Stack, IconButton, Tooltip, useTheme } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkModeRounded';
import LightModeIcon from '@mui/icons-material/LightModeRounded';
import ShieldIcon from '@mui/icons-material/VerifiedUserRounded';
import BoltIcon from '@mui/icons-material/BoltRounded';
import SupportIcon from '@mui/icons-material/SupportAgentRounded';
import { Link as RouterLink } from 'react-router-dom';
import Logo from '../components/Logo.jsx';
import { useColorMode } from '../context/ColorModeContext.jsx';

const points = [
  { icon: <ShieldIcon />, text: 'Tus datos viajan cifrados y tu contraseña nunca se guarda en texto plano.' },
  { icon: <BoltIcon />, text: 'Abre tu cuenta en menos de un minuto.' },
  { icon: <SupportIcon />, text: 'Atención humana, todos los días.' }
];

export default function AuthLayout({ children }) {
  const { mode, toggle } = useColorMode();
  const theme = useTheme();
  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: 6,
          color: '#fff',
          position: 'relative',
          overflow: 'hidden',
          background:
            'radial-gradient(900px 500px at 10% 0%, rgba(25,211,176,.45), transparent 60%), radial-gradient(800px 600px at 100% 100%, rgba(124,92,255,.55), transparent 55%), #0A1224'
        }}
      >
        <Box component={RouterLink} to="/" sx={{ textDecoration: 'none' }}><Logo light /></Box>
        <Box>
          <Typography variant="h3" sx={{ mb: 4, maxWidth: 440 }}>Tu dinero, con la claridad de una mañana despejada.</Typography>
          <Stack spacing={2.5}>
            {points.map((p) => (
              <Stack key={p.text} direction="row" spacing={1.5} alignItems="flex-start" sx={{ maxWidth: 440 }}>
                <Box sx={{ color: '#2EDCBC', mt: '2px' }}>{p.icon}</Box>
                <Typography sx={{ color: 'rgba(255,255,255,.82)' }}>{p.text}</Typography>
              </Stack>
            ))}
          </Stack>
        </Box>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,.55)' }}>© {new Date().getFullYear()} Aurora Bank</Typography>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: { xs: 3, sm: 6 }, position: 'relative', bgcolor: 'background.default' }}>
        <Tooltip title={mode === 'dark' ? 'Modo día' : 'Modo oscuro'}>
          <IconButton onClick={toggle} aria-label="Cambiar tema" sx={{ position: 'absolute', top: 20, right: 20, border: `1px solid ${theme.palette.divider}` }}>
            {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Tooltip>
        <Box sx={{ width: '100%', maxWidth: 420 }}>
          <Box component={RouterLink} to="/" sx={{ display: { xs: 'inline-block', md: 'none' }, textDecoration: 'none', mb: 4 }}><Logo /></Box>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
