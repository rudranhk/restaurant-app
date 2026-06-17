const qualities = [
  { icon: '🌿', title: 'Fresh & Local', desc: 'We source 100% of our produce from local farms every morning.' },
  { icon: '👨‍🍳', title: 'Expert Chefs', desc: 'Our team trained in Michelin-starred kitchens across Europe.' },
  { icon: '🕯️', title: 'Elegant Ambiance', desc: 'Every detail of our space is designed for a perfect evening.' },
  { icon: '🍷', title: 'Curated Wine List', desc: 'Over 80 labels hand-picked by our in-house sommelier.' },
]

const Qualtiites = () => {
  return (
    <section style={styles.section}>
      <p style={styles.sub}>Why choose us</p>
      <h2 style={styles.heading}>What Sets Us Apart</h2>
      <div style={styles.grid}>
        {qualities.map(({ icon, title, desc }) => (
          <div key={title} style={styles.card}>
            <div style={styles.icon}>{icon}</div>
            <h3 style={styles.title}>{title}</h3>
            <p style={styles.desc}>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: '6rem 2rem',
    background: '#1a1a1a',
    textAlign: 'center',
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
    margin: '0 0 3rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.5rem',
    maxWidth: '960px',
    margin: '0 auto',
  },
  card: {
    background: '#2a2a2a',
    borderRadius: '10px',
    padding: '2rem 1.5rem',
    border: '1px solid #333',
  },
  icon: {
    fontSize: '2.2rem',
    marginBottom: '1rem',
  },
  title: {
    color: '#e8b86d',
    fontSize: '1.1rem',
    margin: '0 0 0.7rem',
  },
  desc: {
    color: '#aaa',
    fontSize: '0.9rem',
    lineHeight: 1.7,
    margin: 0,
  },
}

export default Qualtiites
