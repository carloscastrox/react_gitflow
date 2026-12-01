import { Container, Typography, Grid, Card, Box, Stack, Button, List, ListItem, ListItemAvatar, Avatar, ListItemText, IconButton, Tooltip, useTheme } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopyRounded';
import SendIcon from '@mui/icons-material/NorthEastRounded';
import ReceiveIcon from '@mui/icons-material/SouthWestRounded';
import SavingsIcon from '@mui/icons-material/SavingsRounded';
import ShoppingIcon from '@mui/icons-material/ShoppingBagRounded';
import PaymentsIcon from '@mui/icons-material/PaymentsRounded';
import RestaurantIcon from '@mui/icons-material/RestaurantRounded';
import { useAuth } from '../context/AuthContext.jsx';
import { auroraGradient } from '../theme.js';

const money = (n) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

const movements = [
  { icon: <PaymentsIcon />, title: 'Depósito de nómina', date: 'Hoy', amount: 1800000 },
  { icon: <RestaurantIcon />, title: 'Restaurante El Poblado', date: 'Ayer', amount: -86500 },
  { icon: <ShoppingIcon />, title: 'Compra en línea', date: '28 nov', amount: -214900 },
  { icon: <SavingsIcon />, title: 'Ahorro: Viaje', date: '26 nov', amount: -300000 }
];

const actions = [
  { icon: <SendIcon />, label: 'Transferir' },
  { icon: <ReceiveIcon />, label: 'Recibir' },
  { icon: <SavingsIcon />, label: 'Ahorrar' }
];

export default function Dashboard() {
  const { user } = useAuth();
  const theme = useTheme();
  const first = user.name.split(' ')[0];

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
      <Typography variant="h4" sx={{ mb: 0.5 }}>Hola, {first}</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>Este es el resumen de tu cuenta.</Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Box sx={{ borderRadius: 5, p: { xs: 3, md: 4.5 }, color: '#fff', minHeight: 230, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            background: auroraGradient, boxShadow: '0 30px 60px -25px rgba(124,92,255,.6)' }}>
            <Box>
              <Typography sx={{ opacity: 0.85, fontWeight: 600 }}>Saldo disponible</Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2.3rem', md: '3.2rem' } }}>{money(user.balance)}</Typography>
            </Box>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography sx={{ opacity: 0.9, fontWeight: 600 }}>Cuenta de ahorros · {user.accountNumber}</Typography>
              <Tooltip title="Copiar número">
                <IconButton size="small" sx={{ color: '#fff' }} onClick={() => navigator.clipboard?.writeText(user.accountNumber)} aria-label="Copiar número de cuenta">
                  <ContentCopyIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Box>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card sx={{ p: 3.5, height: '100%' }}>
            <Typography variant="h6" sx={{ mb: 2.5 }}>Acciones rápidas</Typography>
            <Stack direction="row" spacing={2}>
              {actions.map((a) => (
                <Button key={a.label} variant="outlined" color="inherit" sx={{ flex: 1, flexDirection: 'column', gap: 1, py: 2, borderColor: 'divider' }}>
                  <Box sx={{ color: 'primary.main', display: 'flex' }}>{a.icon}</Box>
                  {a.label}
                </Button>
              ))}
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
              Titular: <b>{user.name}</b><br />{user.email}
            </Typography>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card sx={{ p: { xs: 2, md: 3.5 } }}>
            <Typography variant="h6" sx={{ mb: 1, px: { xs: 1, md: 0 } }}>Últimos movimientos</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ px: { xs: 1, md: 0 } }}>Datos de ejemplo</Typography>
            <List>
              {movements.map((m) => (
                <ListItem key={m.title} divider sx={{ borderColor: theme.palette.divider }} secondaryAction={
                  <Typography fontWeight={700} color={m.amount > 0 ? 'primary.main' : 'text.primary'}>{m.amount > 0 ? '+' : ''}{money(m.amount)}</Typography>
                }>
                  <ListItemAvatar><Avatar sx={{ bgcolor: 'action.hover', color: 'text.primary' }}>{m.icon}</Avatar></ListItemAvatar>
                  <ListItemText primary={m.title} secondary={m.date} primaryTypographyProps={{ fontWeight: 600 }} sx={{ pr: 12 }} />
                </ListItem>
              ))}
            </List>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
