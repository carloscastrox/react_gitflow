import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, Button, Alert, InputAdornment, IconButton, Link, CircularProgress } from '@mui/material';
import Visibility from '@mui/icons-material/VisibilityRounded';
import VisibilityOff from '@mui/icons-material/VisibilityOffRounded';
import AuthLayout from './AuthLayout.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const mismatch = form.confirm.length > 0 && form.password !== form.confirm;
  const short = form.password.length > 0 && form.password.length < 8;

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 8) return setError('La contraseña debe tener al menos 8 caracteres.');
    if (form.password !== form.confirm) return setError('Las contraseñas no coinciden.');
    setBusy(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout>
      <Typography variant="h4" gutterBottom>Abre tu cuenta</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>Es gratis y toma menos de un minuto.</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Box component="form" onSubmit={onSubmit} sx={{ display: 'grid', gap: 2.5 }}>
        <TextField label="Nombre completo" name="name" autoComplete="name" value={form.name} onChange={onChange} required />
        <TextField label="Correo electrónico" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} required />
        <TextField label="Contraseña" name="password" type={show ? 'text' : 'password'} autoComplete="new-password" value={form.password} onChange={onChange} required
          error={short} helperText="Mínimo 8 caracteres"
          InputProps={{ endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShow(!show)} edge="end" aria-label="Mostrar u ocultar contraseña">{show ? <VisibilityOff /> : <Visibility />}</IconButton>
            </InputAdornment>
          ) }} />
        <TextField label="Confirmar contraseña" name="confirm" type={show ? 'text' : 'password'} autoComplete="new-password" value={form.confirm} onChange={onChange} required
          error={mismatch} helperText={mismatch ? 'Las contraseñas no coinciden' : ' '} />
        <Button type="submit" variant="contained" size="large" disabled={busy}>
          {busy ? <CircularProgress size={24} color="inherit" /> : 'Crear cuenta'}
        </Button>
      </Box>
      <Typography sx={{ mt: 3 }} color="text.secondary">
        ¿Ya tienes cuenta?{' '}
        <Link component={RouterLink} to="/login" underline="hover" fontWeight={700}>Inicia sesión</Link>
      </Typography>
    </AuthLayout>
  );
}
