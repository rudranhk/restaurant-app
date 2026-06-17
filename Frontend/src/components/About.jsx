const About = () => {
  return (
    <section style={styles.section}>
      <div style={styles.inner}>
        <p style={styles.sub}>Our philosophy</p>
        <h2 style={styles.heading}>Food That Tells a Story</h2>
        <p style={styles.body}>
          At La Maison, food is more than sustenance — it's a narrative. Each plate carries the story of the
          farmer who grew the ingredients, the chef who crafted the recipe, and the guest who savoured every bite.
          We believe in honest cooking: bold flavours, clean techniques, and zero compromise on quality.
        </p>
        <div style={styles.badges}>
          {['Farm to Table', 'Seasonal Menu', 'Sustainable Sourcing', 'No Artificial Additives'].map((b) => (
            <span key={b} style={styles.badge}>{b}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: '5rem 2rem',
    background: '#2d1f0e',
    textAlign: 'center',
  },
  inner: {
    maxWidth: '700px',
    margin: '0 auto',
  },
  sub: {
    color: '#e8b86d',
    letterSpacing: '3px',
    textTransform: 'uppercase',
    fontSize: '0.85rem',
    margin: '0 0 0.5rem',
  },
  heading: {
    fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
    color: '#fff',
    margin: '0 0 1.2rem',
  },
  body: {
    color: '#cbb',
    lineHeight: 1.9,
    fontSize: '1rem',
    marginBottom: '2rem',
  },
  badges: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.8rem',
    justifyContent: 'center',
  },
  badge: {
    background: 'rgba(232,184,109,0.15)',
    border: '1px solid #e8b86d',
    color: '#e8b86d',
    padding: '0.4rem 1rem',
    borderRadius: '20px',
    fontSize: '0.82rem',
    letterSpacing: '0.5px',
  },
}

export default About
