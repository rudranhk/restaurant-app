import { useState } from 'react'

const stats = [
  { value: '14+', label: 'Years of Excellence' },
  { value: '50K+', label: 'Happy Guests' },
  { value: '3', label: 'Award-Winning Chefs' },
  { value: '100%', label: 'Fresh Ingredients' },
]

const WhoAreWe = () => {
  const [imgHovered, setImgHovered] = useState(false)

  return (
    <section id="about" style={styles.section}>
      <div style={styles.inner}>
        <div
          style={styles.imgWrap}
          onMouseEnter={() => setImgHovered(true)}
          onMouseLeave={() => setImgHovered(false)}
        >
          <img
            src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=800&q=80"
            alt="Our restaurant kitchen"
            style={{
              ...styles.img,
              transform: imgHovered ? 'scale(1.05)' : 'scale(1)',
            }}
          />
          <div style={styles.imgBadge}>
            <span style={styles.badgeYear}>Est. 2010</span>
          </div>
          <div style={{ ...styles.imgOverlay, opacity: imgHovered ? 1 : 0 }}>
            <p style={styles.overlayText}>Where every meal is a memory</p>
          </div>
        </div>

        <div style={styles.text}>
          <p style={styles.sub}>Our Story</p>
          <h2 style={styles.heading}>Who Are We?</h2>
          <p style={styles.body}>
            La Maison was founded in 2010 with a single belief — that great food is an experience, not just a meal.
            Nestled in the heart of the city, our restaurant blends French culinary tradition with modern creativity
            to offer something truly memorable.
          </p>
          <p style={styles.body}>
            Every dish on our menu is a reflection of our commitment to seasonal ingredients, local producers, and
            the artistry of our kitchen team. We believe in hospitality that feels like coming home.
          </p>

          <div style={styles.statsWrap}>
            {stats.map(({ value, label }) => (
              <StatCard key={label} value={value} label={label} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const StatCard = ({ value, label }) => {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...styles.stat,
        background: hovered ? '#1a1a1a' : '#f9f6f0',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        transition: 'all 0.25s ease',
      }}
    >
      <span style={{ ...styles.statValue, color: hovered ? '#e8b86d' : '#e8b86d' }}>{value}</span>
      <span style={{ ...styles.statLabel, color: hovered ? '#ddd' : '#555' }}>{label}</span>
    </div>
  )
}

const styles = {
  section: {
    padding: '6rem 2rem',
    background: '#fff',
  },
  inner: {
    maxWidth: '1020px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '4rem',
    alignItems: 'center',
  },
  imgWrap: {
    position: 'relative',
    borderRadius: '16px',
    overflow: 'hidden',
    height: '460px',
    cursor: 'pointer',
    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.5s ease',
  },
  imgOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'opacity 0.35s ease',
  },
  overlayText: {
    color: '#fff',
    fontSize: '1.2rem',
    fontStyle: 'italic',
    textAlign: 'center',
    margin: 0,
    letterSpacing: '1px',
  },
  imgBadge: {
    position: 'absolute',
    bottom: '20px',
    left: '20px',
    background: '#e8b86d',
    borderRadius: '8px',
    padding: '0.5rem 1rem',
    zIndex: 1,
  },
  badgeYear: {
    color: '#1a1a1a',
    fontWeight: 700,
    fontSize: '0.9rem',
    letterSpacing: '1px',
  },
  text: {},
  sub: {
    color: '#e8b86d',
    letterSpacing: '3px',
    textTransform: 'uppercase',
    fontSize: '0.85rem',
    margin: '0 0 0.5rem',
  },
  heading: {
    fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
    color: '#1a1a1a',
    margin: '0 0 1.2rem',
  },
  body: {
    color: '#555',
    lineHeight: 1.8,
    fontSize: '1rem',
    marginBottom: '1rem',
  },
  statsWrap: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
    marginTop: '1.5rem',
  },
  stat: {
    borderRadius: '10px',
    padding: '1.2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.3rem',
    cursor: 'default',
  },
  statValue: {
    fontSize: '1.8rem',
    fontWeight: 700,
  },
  statLabel: {
    fontSize: '0.82rem',
    textAlign: 'center',
  },
}

export default WhoAreWe
