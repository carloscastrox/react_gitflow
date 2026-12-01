import { Box, Container, Typography, Button, Grid, Card, Stack, Chip, Divider, useTheme } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import LockIcon from '@mui/icons-material/LockRounded';
import SwapIcon from '@mui/icons-material/SwapHorizRounded';
import SavingsIcon from '@mui/icons-material/SavingsRounded';
import CardIcon from '@mui/icons-material/CreditCardRounded';
import InsightsIcon from '@mui/icons-material/InsightsRounded';
import SupportIcon from '@mui/icons-material/SupportAgentRounded';
import ContactlessIcon from '@mui/icons-material/ContactlessRounded';
import Logo from '../components/Logo.jsx';
import { auroraGradient } from '../theme.js';

const features = [
  { icon: <SwapIcon />, title: 'Transferencias al instante', text: 'Envía dinero a cualquier hora, sin filas ni costos ocultos.' },
  { icon: <SavingsIcon />, title: 'Ahorro con metas', text: 'Separa dinero para lo que importa y mira cómo crece cada mes.' },
  { icon: <CardIcon />, title: 'Tarjeta digital', text: 'Pausa, reactiva y define límites desde tu celular.' },
  { icon: <InsightsIcon />, title: 'Tus gastos, claros', text: 'Entiende en qué se va tu dinero con resúmenes simples.' },
  { icon: <LockIcon />, title: 'Seguridad en cada paso', text: 'Cifrado de extremo a extremo y alertas en tiempo real.' },
  { icon: <SupportIcon />, title: 'Personas que responden', text: 'Soporte humano todos los días, por chat o llamada.' }
];

const stats = [
  { v: '1,2 M', l: 'clientes activos' },
  { v: '24/7', l: 'banca disponible' },
  { v: '0 $', l: 'cuota de manejo' }
];

function BankCard() {
  return (
    <Box sx={{ position: 'relative', width: '100%', maxWidth: 420, mx: 'auto', aspectRatio: '1.586', borderRadius: 5, p: 3.5, color: '#fff',
      background: 'linear-gradient(135deg, rgba(25,211,176,.9), rgba(63,167,232,.85) 45%, rgba(124,92,255,.95))',
      boxShadow: '0 40px 80px -20px rgba(124,92,255,.55)', transform: { md: 'rotate(-5deg)' }, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Logo size={30} light />
        <ContactlessIcon />
      </Stack>
      <Box>
        <Typography sx={{ letterSpacing: '0.18em', fontWeight: 600, fontSize: { xs: '1.05rem', sm: '1.3rem' } }}>•••• •••• •••• 4821</Typography>
        <Stack direction="row" justifyContent="space-between" sx={{ mt: 1.5, opacity: 0.9 }}>
          <Typography variant="body2" fontWeight={600}>TITULAR</Typography>
          <Typography variant="body2" fontWeight={600}>12/29</Typography>
        </Stack>
      </Box>
    </Box>
  );
}

export default function Home() {
  const theme = useTheme();
  const dark = theme.palette.mode === 'dark';
  return (
    <>
      <Box sx={{ position: 'relative', overflow: 'hidden', pt: { xs: 8, md: 12 }, pb: { xs: 10, md: 14 },
        background: 'radial-gradient(800px 420px at 15% 0%, rgba(25,211,176,.22), transparent 60%), radial-gradient(800px 500px at 95% 20%, rgba(124,92,255,.22), transparent 60%)' }}>
        <Container maxWidth="lg">
          <Grid container spacing={8} alignItems="center">
            <Grid item xs={12} md={7}>
              <Chip label="Banca digital sin comisiones de apertura" color="primary" variant="outlined" sx={{ mb: 3, fontWeight: 600 }} />
              <Typography variant="h1" sx={{ fontSize: { xs: '2.8rem', sm: '3.8rem', md: '4.6rem' }, mb: 3 }}>
                Un banco que amanece contigo.
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 500, maxWidth: 520, mb: 4, lineHeight: 1.6 }}>
                Cuenta, tarjeta y ahorro en una sola app. Abre tu cuenta en minutos y maneja tu dinero con total claridad.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button component={RouterLink} to="/register" size="large" variant="contained" sx={{ background: auroraGradient, color: '#fff' }}>Abrir mi cuenta</Button>
                <Button component={RouterLink} to="/login" size="large" variant="outlined" color="inherit" sx={{ borderColor: 'divider' }}>Ya soy cliente</Button>
              </Stack>
            </Grid>
            <Grid item xs={12} md={5}><BankCard /></Grid>
          </Grid>

          <Card sx={{ mt: { xs: 8, md: 12 }, p: { xs: 3, md: 4 } }}>
            <Grid container spacing={3}>
              {stats.map((s) => (
                <Grid item xs={12} sm={4} key={s.l} sx={{ textAlign: { xs: 'left', sm: 'center' } }}>
                  <Typography variant="h3" sx={{ background: auroraGradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.v}</Typography>
                  <Typography color="text.secondary" fontWeight={500}>{s.l}</Typography>
                </Grid>
              ))}
            </Grid>
          </Card>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' }, mb: 1.5, maxWidth: 560 }}>Todo lo que necesitas, nada que sobre.</Typography>
        <Typography color="text.secondary" sx={{ mb: 6, maxWidth: 520 }}>Herramientas pensadas para el día a día, con una interfaz que se entiende a la primera.</Typography>
        <Grid container spacing={3}>
          {features.map((f) => (
            <Grid item xs={12} sm={6} md={4} key={f.title}>
              <Card sx={{ p: 3.5, height: '100%' }}>
                <Box sx={{ width: 48, height: 48, borderRadius: 3, display: 'grid', placeItems: 'center', mb: 2.5, color: 'primary.main',
                  bgcolor: dark ? 'rgba(46,220,188,.12)' : 'rgba(11,143,124,.1)' }}>{f.icon}</Box>
                <Typography variant="h6" gutterBottom>{f.title}</Typography>
                <Typography color="text.secondary">{f.text}</Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container maxWidth="lg" sx={{ pb: { xs: 8, md: 12 } }}>
        <Box sx={{ borderRadius: 6, p: { xs: 4, md: 8 }, color: '#fff', textAlign: 'center',
          background: 'radial-gradient(700px 300px at 0% 0%, rgba(25,211,176,.5), transparent 60%), radial-gradient(700px 400px at 100% 100%, rgba(124,92,255,.6), transparent 60%), #0A1224' }}>
          <Typography variant="h3" sx={{ mb: 2 }}>Empieza hoy con Aurora Bank</Typography>
          <Typography sx={{ color: 'rgba(255,255,255,.78)', mb: 4 }}>Crea tu cuenta gratis y recibe tu tarjeta digital al instante.</Typography>
          <Button component={RouterLink} to="/register" size="large" variant="contained" sx={{ bgcolor: '#fff', color: '#0A1224', '&:hover': { bgcolor: '#E8EEF9' } }}>Crear cuenta gratis</Button>
        </Box>
      </Container>

      <Divider />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={2}>
          <Logo size={30} />
          <Typography variant="body2" color="text.secondary">© {new Date().getFullYear()} Aurora Bank. Proyecto de demostración, no es una entidad financiera real.</Typography>
        </Stack>
      </Container>
    </>
  );
}
