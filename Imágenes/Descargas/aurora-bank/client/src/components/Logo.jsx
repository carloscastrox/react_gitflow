import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export function LogoMark({ size = 40 }) {
  return (
    <Box component="svg" viewBox="0 0 64 64" sx={{ width: size, height: size, flexShrink: 0 }} aria-hidden>
      <defs>
        <linearGradient id="ab-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#19D3B0" />
          <stop offset="1" stopColor="#7C5CFF" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#0A1224" />
      <path d="M10 46 L32 12 L54 46" fill="none" stroke="url(#ab-g)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 46 Q32 30 45 46" fill="none" stroke="url(#ab-g)" strokeWidth="5" strokeLinecap="round" opacity=".75" />
    </Box>
  );
}

export default function Logo({ size = 38, light = false }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
      <LogoMark size={size} />
      <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: '-0.02em', color: light ? '#fff' : 'text.primary', lineHeight: 1 }}>
        Aurora Bank
      </Typography>
    </Box>
  );
}
