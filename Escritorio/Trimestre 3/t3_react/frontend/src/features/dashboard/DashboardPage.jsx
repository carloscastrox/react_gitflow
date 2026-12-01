import { useState } from 'react'
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  IconButton,
  Paper,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material'
import AccountBalanceRoundedIcon from '@mui/icons-material/AccountBalanceRounded'
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded'
import CreditCardRoundedIcon from '@mui/icons-material/CreditCardRounded'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import PaymentsRoundedIcon from '@mui/icons-material/PaymentsRounded'
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded'
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import { CLIENT_ROLE } from '../auth/constants/roles'
import { ROUTES } from '../../shared/router'
import { BRAND } from '../../theme'

const MOVEMENTS = [
  { title: 'Pago recibido', detail: 'Transferencia · Hoy, 09:42', amount: 850000, icon: ArrowDownwardRoundedIcon },
  { title: 'Mercado La 14', detail: 'Compra con tarjeta · Ayer, 18:16', amount: -128500, icon: CreditCardRoundedIcon },
  { title: 'Ahorro automático', detail: 'Aporte programado · 12 jun', amount: -200000, icon: TrendingUpRoundedIcon },
]

const money = (amount) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(amount)

const accountNumber = (user) =>
  user.numeroCuenta ?? `**** **** **** ${(user.id ?? '4821').replace(/\D/g, '').slice(-4).padStart(4, '0')}`

function SectionTitle({ eyebrow, title }) {
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{ alignItems: 'flex-end', justifyContent: 'space-between', mb: 2 }}
    >
      <Box>
        <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1.2 }}>
          {eyebrow}
        </Typography>
        <Typography variant="h6">{title}</Typography>
      </Box>
    </Stack>
  )
}

/** Panel personal con información y movimientos de ejemplo, listo para enlazar con una API. */
export default function DashboardPage({ user, onLogout }) {
  const [balanceVisible, setBalanceVisible] = useState(true)
  if (!user) return null

  const initials = `${user.nombre?.[0] ?? ''}${user.apellidos?.[0] ?? ''}`.toUpperCase()
  const fullName = [user.nombre, user.apellidos].filter(Boolean).join(' ')
  const number = accountNumber(user)

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar
        position="static"
        elevation={0}
        color="inherit"
        sx={{ bgcolor: 'background.paper', borderBottom: 1, borderColor: 'divider' }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: 76 }}>
            <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2.5,
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                }}
              >
                <AccountBalanceRoundedIcon />
              </Box>
              <Box>
                <Typography variant="h6" sx={{ lineHeight: 1.15 }}>Aurora Bank</Typography>
                <Typography variant="caption" color="text.secondary">Banca personal</Typography>
              </Box>
            </Stack>
            <Box sx={{ flexGrow: 1 }} />
            <Stack direction="row" spacing={{ xs: 1, sm: 2 }} sx={{ alignItems: 'center' }}>
              <Chip
                icon={<ShieldRoundedIcon />}
                label="Cuenta protegida"
                color="success"
                variant="outlined"
                size="small"
                sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
              />
              <Avatar sx={{ bgcolor: 'primary.main', width: 38, height: 38 }}>
                {initials || 'AB'}
              </Avatar>
              <Button
                href={ROUTES.HOME}
                variant="outlined"
                size="small"
                startIcon={<LogoutRoundedIcon />}
                onClick={onLogout}
                sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
              >
                Cerrar sesión
              </Button>
              <IconButton
                component="a"
                href={ROUTES.HOME}
                aria-label="Cerrar sesión"
                onClick={onLogout}
                sx={{ display: { xs: 'inline-flex', sm: 'none' } }}
              >
                <LogoutRoundedIcon />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ alignItems: { sm: 'center' }, justifyContent: 'space-between', mb: 3 }}
        >
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              {CLIENT_ROLE.greeting}
            </Typography>
            <Typography variant="h4" component="h1">
              {user.nombre || 'Cliente'}
              {user.apellidos ? ` ${user.apellidos}` : ''}
            </Typography>
          </Box>
          <Chip
            label="Entorno de demostración · datos ficticios"
            color="warning"
            variant="outlined"
            size="small"
          />
        </Stack>

        <Paper
          elevation={0}
          sx={{
            position: 'relative',
            overflow: 'hidden',
            p: { xs: 3, md: 4 },
            mb: 3,
            borderRadius: 4,
            color: '#FFFFFF',
            background: `linear-gradient(120deg, ${BRAND.navyDark} 0%, ${BRAND.navy} 58%, ${BRAND.navyLight} 100%)`,
            '&::after': {
              content: '""',
              position: 'absolute',
              width: 300,
              height: 300,
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '50%',
              right: { xs: -180, md: -80 },
              top: -150,
            },
          }}
        >
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={3}
            sx={{ position: 'relative', zIndex: 1, justifyContent: 'space-between' }}
          >
            <Box>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)' }}>
                  Saldo disponible
                </Typography>
                <IconButton
                  aria-label={balanceVisible ? 'Ocultar saldo' : 'Mostrar saldo'}
                  onClick={() => setBalanceVisible((visible) => !visible)}
                  size="small"
                  sx={{ color: '#FFFFFF' }}
                >
                  {balanceVisible ? <VisibilityOffOutlinedIcon fontSize="small" /> : <VisibilityOutlinedIcon fontSize="small" />}
                </IconButton>
              </Stack>
              <Typography
                variant="h3"
                sx={{ fontSize: { xs: '2.1rem', md: '2.8rem' }, mt: 0.75, mb: 1 }}
              >
                {balanceVisible ? money(12480500) : '••••••••'}
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)' }}>
                Cuenta de ahorros · {number}
              </Typography>
            </Box>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'flex-end' }}>
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: 2,
                  bgcolor: 'rgba(255,255,255,0.12)',
                }}
              >
                <PaymentsRoundedIcon sx={{ color: BRAND.goldLight }} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.65)' }}>
                  TITULAR DE LA CUENTA
                </Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  {fullName || user.email}
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </Paper>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.65fr) minmax(270px, 0.85fr)' },
            gap: 3,
            alignItems: 'start',
          }}
        >
          <Box>
            <SectionTitle eyebrow="Tu actividad" title="Movimientos recientes" />
            <Paper elevation={0} sx={{ border: 1, borderColor: 'divider', borderRadius: 3 }}>
              {MOVEMENTS.map(({ title, detail, amount, icon: Icon }, index) => (
                <Box key={title}>
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: 'center', px: { xs: 2, sm: 2.5 }, py: 2 }}
                  >
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        flexShrink: 0,
                        display: 'grid',
                        placeItems: 'center',
                        borderRadius: 2,
                        bgcolor: amount > 0 ? 'rgba(46,125,91,0.1)' : 'action.hover',
                        color: amount > 0 ? 'success.main' : 'text.secondary',
                      }}
                    >
                      <Icon fontSize="small" />
                    </Box>
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>{title}</Typography>
                      <Typography variant="caption" color="text.secondary">{detail}</Typography>
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 700, whiteSpace: 'nowrap', color: amount > 0 ? 'success.main' : 'text.primary' }}
                    >
                      {amount > 0 ? '+' : '−'}{money(Math.abs(amount))}
                    </Typography>
                  </Stack>
                  {index < MOVEMENTS.length - 1 && <Divider />}
                </Box>
              ))}
            </Paper>
          </Box>

          <Box>
            <SectionTitle eyebrow="Tu producto" title="Datos de la cuenta" />
            <Paper elevation={0} sx={{ p: 2.5, border: 1, borderColor: 'divider', borderRadius: 3 }}>
              <Stack spacing={2}>
                <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      display: 'grid',
                      placeItems: 'center',
                      borderRadius: 2,
                      bgcolor: 'action.hover',
                      color: 'primary.main',
                    }}
                  >
                    <AccountBalanceRoundedIcon fontSize="small" />
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>Ahorros Aurora</Typography>
                    <Typography variant="caption" color="text.secondary">Producto personal · COP</Typography>
                  </Box>
                </Stack>
                <Divider />
                <Box>
                  <Typography variant="caption" color="text.secondary">Número de cuenta</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.35 }}>{number}</Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">Titular</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.35 }}>{fullName || 'Pendiente de completar'}</Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">Correo asociado</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.35, overflowWrap: 'anywhere' }}>
                    {user.email}
                  </Typography>
                </Box>
                {user.documento && (
                  <Box>
                    <Typography variant="caption" color="text.secondary">Documento</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.35 }}>{user.documento}</Typography>
                  </Box>
                )}
                {user.telefono && (
                  <Box>
                    <Typography variant="caption" color="text.secondary">Teléfono</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.35 }}>{user.telefono}</Typography>
                  </Box>
                )}
                <Divider />
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <ShieldRoundedIcon fontSize="small" color="success" />
                  <Typography variant="caption" color="text.secondary">Estado: activa</Typography>
                </Stack>
              </Stack>
            </Paper>
          </Box>
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 3, textAlign: 'center' }}>
          Vista de demostración: saldo y movimientos son datos ficticios y no representan información bancaria real.
        </Typography>
      </Container>
    </Box>
  )
}
