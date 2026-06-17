import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'

const slides = [
  {
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80',
    tag: 'Welcome to La Maison',
    heading: 'Fine Dining,\nUnforgettable Moments',
  },
  {
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80',
    tag: 'Crafted with Passion',
    heading: 'Every Dish,\nA Work of Art',
  },
  {
    img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80',
    tag: 'An Atmosphere Like No Other',
    heading: 'Where Memories\nAre Made',
  },
]

const HeroSection = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000)
    return () => clearInterval(t)
  }, [])

  const { img, tag, heading } = slides[current]

  return (
    <section id="home" style={styles.section}>
      <div
        style={{
          ...styles.bg,
          backgroundImage: `url(${img})`,
          transition: 'background-image 0.8s ease',
        }}
      />
      <div style={styles.overlay} />

      <div style={styles.content}>
        <p style={styles.tagline}>{tag}</p>
        <h1 style={styles.heading}>
          {heading.split('\n').map((line, i) => (
            <span key={i}>{line}<br /></span>
          ))}
        </h1>
        <p style={styles.sub}>
          Experience the art of cuisine in an atmosphere crafted for every occasion.
        </p>
        <div style={styles.buttons}>
          <Link to="reservation" smooth duration={500} offset={-70}>
            <button style={styles.btnPrimary}>Reserve a Table</button>
          </Link>
          <Link to="menu" smooth duration={500} offset={-70}>
            <button style={styles.btnSecondary}>View Menu</button>
          </Link>
        </div>
      </div>

      <div style={styles.dots}>
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              ...styles.dot,
              background: i === current ? '#e8b86d' : 'rgba(255,255,255,0.4)',
              transform: i === current ? 'scale(1.3)' : 'scale(1)',
            }}
          />
        ))}
      </div>
    </section>
  )
}

const styles = {
  section: {
    position: 'relative',
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    overflow: 'hidden',
  },
  bg: {
    position: 'absolute',
    inset: 0,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.65) 100%)',
  },
  content: {
    position: 'relative',
    zIndex: 1,
    padding: '0 1.5rem',
    maxWidth: '720px',
  },
  tagline: {
    color: '#e8b86d',
    letterSpacing: '4px',
    textTransform: 'uppercase',
    fontSize: '0.85rem',
    marginBottom: '1rem',
  },
  heading: {
    color: '#fff',
    fontSize: 'clamp(2.4rem, 6vw, 4.2rem)',
    fontWeight: 700,
    lineHeight: 1.2,
    margin: '0 0 1.2rem',
    textShadow: '0 2px 12px rgba(0,0,0,0.4)',
  },
  sub: {
    color: '#ddd',
    fontSize: '1.05rem',
    lineHeight: 1.7,
    marginBottom: '2.2rem',
  },
  buttons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  btnPrimary: {
    padding: '0.9rem 2.2rem',
    background: '#e8b86d',
    color: '#1a1a1a',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    letterSpacing: '0.5px',
    transition: 'opacity 0.2s',
  },
  btnSecondary: {
    padding: '0.9rem 2.2rem',
    background: 'transparent',
    color: '#fff',
    border: '2px solid rgba(255,255,255,0.8)',
    borderRadius: '4px',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    letterSpacing: '0.5px',
  },
  dots: {
    position: 'absolute',
    bottom: '2.5rem',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: '0.6rem',
    zIndex: 2,
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
    transition: 'all 0.3s ease',
  },
}

export default HeroSection
