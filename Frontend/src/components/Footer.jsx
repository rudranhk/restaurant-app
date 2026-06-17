const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.inner}>
        <div style={styles.brand}>
          <span style={styles.logo}>🍽️ La Maison</span>
          <p style={styles.tagline}>Fine Dining, Unforgettable Moments</p>
        </div>
        <div style={styles.col}>
          <h4 style={styles.colTitle}>Hours</h4>
          <p style={styles.text}>Mon – Fri: 12pm – 10pm</p>
          <p style={styles.text}>Sat – Sun: 11am – 11pm</p>
        </div>
        <div style={styles.col}>
          <h4 style={styles.colTitle}>Contact</h4>
          <p style={styles.text}>123 Rue de la Paix, Paris</p>
          <p style={styles.text}>+1 (555) 123-4567</p>
          <p style={styles.text}>hello@lamaison.com</p>
        </div>
      </div>
      <div style={styles.bottom}>
        <p style={styles.copy}>© {new Date().getFullYear()} La Maison. All rights reserved.</p>
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    background: '#111',
    color: '#aaa',
    padding: '4rem 2rem 0',
  },
  inner: {
    maxWidth: '960px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2.5rem',
    paddingBottom: '3rem',
    borderBottom: '1px solid #2a2a2a',
  },
  brand: {},
  logo: {
    color: '#e8b86d',
    fontSize: '1.4rem',
    fontWeight: 700,
  },
  tagline: {
    fontSize: '0.85rem',
    marginTop: '0.5rem',
    color: '#888',
  },
  col: {},
  colTitle: {
    color: '#fff',
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    marginBottom: '1rem',
  },
  text: {
    fontSize: '0.88rem',
    lineHeight: 1.8,
    margin: 0,
    color: '#888',
  },
  bottom: {
    textAlign: 'center',
    padding: '1.5rem 0',
  },
  copy: {
    fontSize: '0.8rem',
    color: '#555',
    margin: 0,
  },
}

export default Footer
