import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, Button, Alert, InputAdornment, IconButton, Link, CircularProgress } from '@mui/material';
import Visibility from '@mui/icons-material/VisibilityRounded';
import VisibilityOff from '@mui/icons-material/VisibilityOffRounded';
import MailIcon from '@mui/icons-material/MailOutlineRounded';
import AuthLayout from './AuthLayout.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
     const u = await login(form.email, form.password);
      navigate(u.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout>
      <Typography variant="h4" gutterBottom>Bienvenido de nuevo</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>Ingresa a tu cuenta para ver tus movimientos.</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Box component="form" onSubmit={onSubmit} sx={{ display: 'grid', gap: 2.5 }}>
        <TextField label="Correo electrónico" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} required
          InputProps={{ endAdornment: <InputAdornment position="end"><MailIcon color="action" /></InputAdornment> }} />
        <TextField label="Contraseña" name="password" type={show ? 'text' : 'password'} autoComplete="current-password" value={form.password} onChange={onChange} required
          InputProps={{ endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShow(!show)} edge="end" aria-label="Mostrar u ocultar contraseña">{show ? <VisibilityOff /> : <Visibility />}</IconButton>
            </InputAdornment>
          ) }} />
        <Button type="submit" variant="contained" size="large" disabled={busy}>
          {busy ? <CircularProgress size={24} color="inherit" /> : 'Iniciar sesión'}
        </Button>
      </Box>
      <Typography sx={{ mt: 3 }} color="text.secondary">
        ¿Aún no tienes cuenta?{' '}
        <Link component={RouterLink} to="/register" underline="hover" fontWeight={700}>Abre tu cuenta</Link>
      </Typography>
    </AuthLayout>
  );
}
