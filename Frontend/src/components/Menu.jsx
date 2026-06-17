import { useState } from 'react'

const menuItems = [
  { category: 'Starters', items: [
    {
      name: 'Bruschetta al Pomodoro',
      desc: 'Toasted bread with fresh tomatoes, basil and olive oil',
      price: '$9',
      img: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Burrata & Prosciutto',
      desc: 'Creamy burrata with aged prosciutto and arugula',
      price: '$14',
      img: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'French Onion Soup',
      desc: 'Slow-cooked onions, rich beef broth, gruyère crust',
      price: '$11',
      img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80',
    },
  ]},
  { category: 'Mains', items: [
    {
      name: 'Filet Mignon',
      desc: '8oz centre-cut tenderloin, truffle butter, seasonal veg',
      price: '$42',
      img: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Pan-Seared Salmon',
      desc: 'Atlantic salmon, lemon beurre blanc, asparagus',
      price: '$28',
      img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Mushroom Risotto',
      desc: 'Wild mushrooms, aged parmesan, white wine reduction',
      price: '$22',
      img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=600&q=80',
    },
  ]},
  { category: 'Desserts', items: [
    {
      name: 'Crème Brûlée',
      desc: 'Classic vanilla custard with caramelised sugar crust',
      price: '$10',
      img: 'https://images.unsplash.com/photo-1488477181228-c2b3fa6a8b8f?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Chocolate Fondant',
      desc: 'Warm dark chocolate cake, vanilla bean ice cream',
      price: '$12',
      img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Tiramisu',
      desc: 'Espresso-soaked ladyfingers, mascarpone cream',
      price: '$11',
      img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80',
    },
  ]},
]

const MenuCard = ({ item }) => {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...styles.card,
        transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 16px 40px rgba(0,0,0,0.15)'
          : '0 2px 10px rgba(0,0,0,0.08)',
      }}
    >
      <div style={styles.imgWrap}>
        <img
          src={item.img}
          alt={item.name}
          style={{
            ...styles.img,
            transform: hovered ? 'scale(1.1)' : 'scale(1)',
          }}
        />
        <div style={{ ...styles.imgOverlay, opacity: hovered ? 1 : 0 }}>
          <p style={styles.overlayDesc}>{item.desc}</p>
        </div>
        <span style={styles.priceBadge}>{item.price}</span>
      </div>
      <div style={styles.cardBody}>
        <h4 style={styles.itemName}>{item.name}</h4>
        <p style={styles.desc}>{item.desc}</p>
      </div>
    </div>
  )
}

const Menu = () => {
  const [activeTab, setActiveTab] = useState('Starters')
  const active = menuItems.find((m) => m.category === activeTab)

  return (
    <section id="menu" style={styles.section}>
      <p style={styles.sub}>Crafted with passion</p>
      <h2 style={styles.heading}>Our Menu</h2>

      <div style={styles.tabs}>
        {menuItems.map(({ category }) => (
          <button
            key={category}
            onClick={() => setActiveTab(category)}
            style={{
              ...styles.tab,
              background: activeTab === category ? '#1a1a1a' : 'transparent',
              color: activeTab === category ? '#e8b86d' : '#555',
              borderColor: activeTab === category ? '#1a1a1a' : '#ddd',
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div style={styles.grid}>
        {active.items.map((item) => (
          <MenuCard key={item.name} item={item} />
        ))}
      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: '6rem 2rem',
    background: '#f9f6f0',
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
    fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
    color: '#1a1a1a',
    margin: '0 0 2rem',
  },
  tabs: {
    display: 'flex',
    gap: '0.8rem',
    justifyContent: 'center',
    marginBottom: '2.5rem',
    flexWrap: 'wrap',
  },
  tab: {
    padding: '0.6rem 1.6rem',
    border: '2px solid',
    borderRadius: '30px',
    fontSize: '0.9rem',
    fontWeight: 600,
    cursor: 'pointer',
    letterSpacing: '0.5px',
    transition: 'all 0.25s ease',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
    maxWidth: '960px',
    margin: '0 auto',
  },
  card: {
    background: '#fff',
    borderRadius: '12px',
    overflow: 'hidden',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
  },
  imgWrap: {
    position: 'relative',
    height: '200px',
    overflow: 'hidden',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s ease',
    display: 'block',
  },
  imgOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(0,0,0,0.65)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1rem',
    transition: 'opacity 0.3s ease',
  },
  overlayDesc: {
    color: '#fff',
    fontSize: '0.95rem',
    lineHeight: 1.6,
    textAlign: 'center',
    margin: 0,
  },
  priceBadge: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    background: '#e8b86d',
    color: '#1a1a1a',
    fontWeight: 700,
    fontSize: '0.9rem',
    padding: '0.3rem 0.7rem',
    borderRadius: '20px',
  },
  cardBody: {
    padding: '1.2rem 1.4rem',
    textAlign: 'left',
  },
  itemName: {
    fontWeight: 700,
    color: '#1a1a1a',
    fontSize: '1rem',
    margin: '0 0 0.4rem',
  },
  desc: {
    color: '#777',
    fontSize: '0.85rem',
    lineHeight: 1.6,
    margin: 0,
  },
}

export default Menu
