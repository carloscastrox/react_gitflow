import React, { useState } from 'react'
import imgelian from '../../assets/imgelian.jpg'

const styles = {
  card: {
    width: '300px',
    margin: '2rem auto',
    padding: '2.2rem 1.5rem',
    textAlign: 'center',
    background: 'linear-gradient(145deg, #5b2be0, #1e90ff)',
    color: '#fff',
    borderRadius: '28px',
    boxShadow: '0 18px 40px rgba(30, 20, 120, 0.35)',
    fontFamily: '"Poppins", "Segoe UI", system-ui, sans-serif',
    transition: 'transform 0.35s ease, box-shadow 0.35s ease',
  },
  foto: {
    width: '130px',
    height: '130px',
    objectFit: 'cover',
    borderRadius: '50%',
    border: '5px solid #ffd54f',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.35)',
  },
  nombre: {
    margin: '1.1rem 0 0.3rem',
    fontSize: '1.7rem',
    fontWeight: 700,
    letterSpacing: '0.02em',
  },
  programa: {
    margin: 0,
    fontWeight: 600,
    letterSpacing: '0.18em',
    color: '#ffd54f',
  },
  ambiente: {
    display: 'inline-block',
    marginTop: '0.9rem',
    padding: '0.35rem 1.1rem',
    background: 'rgba(255, 255, 255, 0.18)',
    border: '1px solid rgba(255, 255, 255, 0.35)',
    borderRadius: '999px',
    fontSize: '0.9rem',
  },
}

export const ComponentElian = () => {
  const [hover, setHover] = useState(false)

  return (
    <div
      style={{
        ...styles.card,
        transform: hover ? 'translateY(-8px) scale(1.03)' : 'none',
        boxShadow: hover
          ? '0 26px 50px rgba(30, 20, 120, 0.5)'
          : styles.card.boxShadow,
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img style={styles.foto} src={imgelian} alt="Foto de Elian" />
      <h1 style={styles.nombre}>Elian Mendoza</h1>
      <p style={styles.programa}>ADSO</p>
      <p style={styles.ambiente}>Ambiente 703</p>
    </div>
  )
}