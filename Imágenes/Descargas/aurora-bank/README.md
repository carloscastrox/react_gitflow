# Aurora Bank

Frontend: React + Vite + Material UI (modo día/oscuro) · Backend: Node + Express + MongoDB (Mongoose) + JWT.

```
aurora-bank/
├── client/   → Frontend (se despliega en Vercel)
└── server/   → API (se despliega en Render)
```

## 1. Instalación local

Necesitas Node.js 18 o superior.

```bash
# Terminal 1 – API
cd server
npm install
cp .env.example .env      # en Windows: copy .env.example .env
# edita .env con tu MONGODB_URI y JWT_SECRET
npm run dev

# Terminal 2 – Frontend
cd client
npm install
npm run dev
```

Abre http://localhost:5173

## 2. MongoDB Atlas

1. Crea cuenta en https://www.mongodb.com/atlas y un clúster gratis (M0).
2. Database Access → Add New Database User (usuario + contraseña, evita símbolos raros).
3. Network Access → Add IP Address → `0.0.0.0/0` (necesario para Render).
4. Database → Connect → Drivers → copia la cadena y agrega el nombre de la base antes del `?`:
   `mongodb+srv://USUARIO:PASSWORD@cluster0.xxxxx.mongodb.net/aurora-bank?retryWrites=true&w=majority`
5. Pégala en `server/.env` como `MONGODB_URI`.

## 3. Subir a GitHub

```bash
cd aurora-bank
git init
git add .
git commit -m "Aurora Bank"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/aurora-bank.git
git push -u origin main
```

## 4. Desplegar API en Render

1. render.com → New + → Web Service → conecta tu repo.
2. Configura:
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance type: Free
3. Environment Variables:
   - `MONGODB_URI` = tu cadena de Atlas
   - `JWT_SECRET` = una cadena larga aleatoria
   - `CLIENT_URL` = (lo completas después con la URL de Vercel)
4. Deploy. Prueba `https://TU-API.onrender.com/` → debe responder `{"ok":true,...}`.

Nota: en el plan gratis Render duerme el servicio tras 15 min; la primera petición puede tardar ~50 s.

## 5. Desplegar Frontend en Vercel

1. vercel.com → Add New → Project → importa el repo.
2. Configura:
   - Root Directory: `client`
   - Framework Preset: Vite
3. Environment Variables: `VITE_API_URL` = `https://TU-API.onrender.com` (sin `/` final).
4. Deploy.

## 6. Conectar ambos (CORS)

Vuelve a Render → Environment → `CLIENT_URL` = `https://TU-APP.vercel.app` (sin `/` final) → guarda (se redepliega solo).
Si usas dominio propio, sepáralos con coma: `https://a.vercel.app,https://midominio.com`.

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| POST | /api/auth/register | Crea usuario `{name,email,password}` |
| POST | /api/auth/login | Inicia sesión `{email,password}` |
| GET | /api/auth/me | Usuario actual (Bearer token) |

## Problemas comunes

- **CORS error**: `CLIENT_URL` no coincide exactamente con la URL de Vercel.
- **MongoDB no conecta**: revisa usuario/contraseña, IP `0.0.0.0/0` y el nombre de la base en la URI.
- **404 al recargar en Vercel**: ya está resuelto con `client/vercel.json`.
- Cambiaste `VITE_API_URL`: en Vercel debes hacer Redeploy, las variables se leen al compilar.
