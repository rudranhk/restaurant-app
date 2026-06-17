import { useState } from 'react'

const members = [
  {
    name: 'Chef Antoine Dupont',
    role: 'Head Chef',
    bio: 'Trained in Lyon and Paris, Antoine brings 20 years of fine dining mastery.',
    img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Sophie Martin',
    role: 'Pastry Chef',
    bio: 'Award-winning pastry chef with a flair for modern French desserts.',
    img: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Marco Rossi',
    role: 'Sommelier',
    bio: 'Certified sommelier with expertise in Old World and New World wines.',
    img: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Claire Dubois',
    role: 'Restaurant Manager',
    bio: 'Ensuring every guest leaves with a smile and a reason to return.',
    img: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=400&q=80',
  },
]

const TeamCard = ({ member }) => {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...styles.card,
        transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 20px 40px rgba(0,0,0,0.12)'
          : '0 2px 8px rgba(0,0,0,0.05)',
      }}
    >
      <div style={styles.imgWrap}>
        <img
          src={member.img}
          alt={member.name}
          style={{
            ...styles.img,
            transform: hovered ? 'scale(1.08)' : 'scale(1)',
          }}
        />
        <div style={{ ...styles.overlay, opacity: hovered ? 1 : 0 }}>
          <p style={styles.overlayBio}>{member.bio}</p>
        </div>
      </div>
      <div style={styles.info}>
        <h3 style={styles.name}>{member.name}</h3>
        <p style={styles.role}>{member.role}</p>
      </div>
    </div>
  )
}

const Team = () => {
  return (
    <section id="team" style={styles.section}>
      <p style={styles.sub}>The people behind the plate</p>
      <h2 style={styles.heading}>Meet Our Team</h2>
      <div style={styles.grid}>
        {members.map((member) => (
          <TeamCard key={member.name} member={member} />
        ))}
      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: '6rem 2rem',
    background: '#fff',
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
    color: '#1a1a1a',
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
    borderRadius: '12px',
    overflow: 'hidden',
    background: '#f9f6f0',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'default',
  },
  imgWrap: {
    position: 'relative',
    height: '240px',
    overflow: 'hidden',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.4s ease',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(232,184,109,0.88)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1.2rem',
    transition: 'opacity 0.3s ease',
  },
  overlayBio: {
    color: '#1a1a1a',
    fontSize: '0.92rem',
    lineHeight: 1.6,
    textAlign: 'center',
    fontWeight: 500,
    margin: 0,
  },
  info: {
    padding: '1.2rem',
  },
  name: {
    fontSize: '1rem',
    color: '#1a1a1a',
    margin: '0 0 0.3rem',
    fontWeight: 700,
  },
  role: {
    color: '#e8b86d',
    fontSize: '0.82rem',
    fontWeight: 600,
    margin: 0,
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
}

export default Team
