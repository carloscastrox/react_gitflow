import { useEffect, useMemo, useState, useCallback } from 'react';
import {
  Container, Typography, Grid, Card, Box, TextField, InputAdornment, Table, TableHead, TableRow, TableCell, TableBody,
  TableContainer, Chip, IconButton, Tooltip, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions,
  Button, Alert, CircularProgress, MenuItem
} from '@mui/material';
import SearchIcon from '@mui/icons-material/SearchRounded';
import EditIcon from '@mui/icons-material/EditRounded';
import DeleteIcon from '@mui/icons-material/DeleteOutlineRounded';
import PeopleIcon from '@mui/icons-material/PeopleAltRounded';
import ShieldIcon from '@mui/icons-material/AdminPanelSettingsRounded';
import WalletIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

const money = (n) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n || 0);
const date = (d) => new Date(d).toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' });

export default function Admin() {
  const { token, user: me } = useAuth();
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [q, setQ] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [edit, setEdit] = useState(null);
  const [del, setDel] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const [u, s] = await Promise.all([api('/api/admin/users', { token }), api('/api/admin/stats', { token })]);
      setUsers(u.users);
      setStats(s);
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { load(); }, [load]);

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? users.filter((u) => [u.name, u.email, u.accountNumber].some((v) => v?.toLowerCase().includes(t))) : users;
  }, [users, q]);

  const saveEdit = async () => {
    setBusy(true);
    try {
      await api(`/api/admin/users/${edit.id}`, { method: 'PATCH', token, body: { balance: Number(edit.balance), role: edit.role } });
      setEdit(null);
      await load();
    } catch (e) { setError(e.message); setEdit(null); } finally { setBusy(false); }
  };

  const confirmDelete = async () => {
    setBusy(true);
    try {
      await api(`/api/admin/users/${del.id}`, { method: 'DELETE', token });
      setDel(null);
      await load();
    } catch (e) { setError(e.message); setDel(null); } finally { setBusy(false); }
  };

  const cards = [
    { icon: <PeopleIcon />, label: 'Clientes registrados', value: stats?.totalUsers ?? '—' },
    { icon: <ShieldIcon />, label: 'Administradores', value: stats?.totalAdmins ?? '—' },
    { icon: <WalletIcon />, label: 'Saldo total en cuentas', value: stats ? money(stats.totalBalance) : '—' }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
      <Typography variant="h4" sx={{ mb: 0.5 }}>Panel de administración</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>Sesión iniciada como {me.name}.</Typography>

      {error && <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>{error}</Alert>}

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {cards.map((c) => (
          <Grid item xs={12} sm={4} key={c.label}>
            <Card sx={{ p: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
              <Box sx={{ width: 48, height: 48, borderRadius: 3, display: 'grid', placeItems: 'center', color: 'primary.main', bgcolor: 'action.hover' }}>{c.icon}</Box>
              <Box>
                <Typography variant="h5">{c.value}</Typography>
                <Typography variant="body2" color="text.secondary">{c.label}</Typography>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card sx={{ p: { xs: 2, md: 3 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, flexWrap: 'wrap', mb: 2 }}>
          <Typography variant="h6">Usuarios</Typography>
          <TextField size="small" placeholder="Buscar por nombre, correo o cuenta" value={q} onChange={(e) => setQ(e.target.value)}
            sx={{ width: { xs: '100%', sm: 340 } }}
            InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }} />
        </Box>

        {loading ? (
          <Box sx={{ display: 'grid', placeItems: 'center', py: 6 }}><CircularProgress /></Box>
        ) : (
          <TableContainer>
            <Table size="medium">
              <TableHead>
                <TableRow>
                  <TableCell>Nombre</TableCell><TableCell>Correo</TableCell><TableCell>Cuenta</TableCell>
                  <TableCell>Rol</TableCell><TableCell align="right">Saldo</TableCell><TableCell>Registro</TableCell><TableCell align="right">Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((u) => (
                  <TableRow key={u.id} hover>
                    <TableCell sx={{ fontWeight: 600 }}>{u.name}</TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell>{u.accountNumber}</TableCell>
                    <TableCell><Chip size="small" label={u.role === 'admin' ? 'Administrador' : 'Cliente'} color={u.role === 'admin' ? 'primary' : 'default'} variant={u.role === 'admin' ? 'filled' : 'outlined'} /></TableCell>
                    <TableCell align="right">{money(u.balance)}</TableCell>
                    <TableCell>{date(u.createdAt)}</TableCell>
                    <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                      <Tooltip title="Editar"><IconButton aria-label="Editar usuario" onClick={() => setEdit({ id: u.id, name: u.name, balance: u.balance, role: u.role })}><EditIcon /></IconButton></Tooltip>
                      <Tooltip title={u.id === me.id ? 'No puedes eliminarte' : 'Eliminar'}>
                        <span><IconButton aria-label="Eliminar usuario" color="error" disabled={u.id === me.id} onClick={() => setDel(u)}><DeleteIcon /></IconButton></span>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
                {!filtered.length && (
                  <TableRow><TableCell colSpan={7} align="center" sx={{ py: 5, color: 'text.secondary' }}>No hay usuarios que coincidan con la búsqueda.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>

      <Dialog open={Boolean(edit)} onClose={() => setEdit(null)} fullWidth maxWidth="xs">
        <DialogTitle>Editar usuario</DialogTitle>
        <DialogContent sx={{ display: 'grid', gap: 2.5, pt: '12px !important' }}>
          <Typography color="text.secondary">{edit?.name}</Typography>
          <TextField label="Saldo (COP)" type="number" value={edit?.balance ?? ''} onChange={(e) => setEdit({ ...edit, balance: e.target.value })} inputProps={{ min: 0 }} />
          <TextField select label="Rol" value={edit?.role ?? 'user'} onChange={(e) => setEdit({ ...edit, role: e.target.value })}>
            <MenuItem value="user">Cliente</MenuItem>
            <MenuItem value="admin">Administrador</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions sx={{ p: 2.5 }}>
          <Button color="inherit" onClick={() => setEdit(null)}>Cancelar</Button>
          <Button variant="contained" onClick={saveEdit} disabled={busy}>Guardar cambios</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={Boolean(del)} onClose={() => setDel(null)}>
        <DialogTitle>Eliminar usuario</DialogTitle>
        <DialogContent>
          <DialogContentText>Se eliminará la cuenta de {del?.name} ({del?.email}). Esta acción no se puede deshacer.</DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2.5 }}>
          <Button color="inherit" onClick={() => setDel(null)}>Cancelar</Button>
          <Button variant="contained" color="error" onClick={confirmDelete} disabled={busy}>Eliminar</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}