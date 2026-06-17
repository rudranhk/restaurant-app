import { Link } from 'react-scroll'
import { useState } from 'react'
import { GiHamburgerMenu } from 'react-icons/gi'
import { IoClose } from 'react-icons/io5'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = ['home', 'menu', 'about', 'reservation', 'team']

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>🍽️ La Maison</div>

      <ul style={{ ...styles.links, ...(menuOpen ? styles.linksOpen : {}) }}>
        {navLinks.map((link) => (
          <li key={link}>
            <Link
              to={link}
              smooth={true}
              duration={500}
              offset={-70}
              style={styles.link}
              onClick={() => setMenuOpen(false)}
            >
              {link.charAt(0).toUpperCase() + link.slice(1)}
            </Link>
          </li>
        ))}
      </ul>

      <button style={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <IoClose size={24} /> : <GiHamburgerMenu size={24} />}
      </button>
    </nav>
  )
}

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 2rem',
    height: '70px',
    background: 'rgba(20,20,20,0.95)',
    backdropFilter: 'blur(8px)',
    boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
  },
  logo: {
    color: '#e8b86d',
    fontSize: '1.5rem',
    fontWeight: 700,
    letterSpacing: '1px',
  },
  links: {
    listStyle: 'none',
    display: 'flex',
    gap: '2rem',
    margin: 0,
    padding: 0,
  },
  linksOpen: {
    flexDirection: 'column',
    position: 'absolute',
    top: '70px',
    left: 0,
    right: 0,
    background: 'rgba(20,20,20,0.97)',
    padding: '1rem 2rem 2rem',
    gap: '1.2rem',
  },
  link: {
    color: '#ddd',
    textDecoration: 'none',
    fontSize: '0.95rem',
    letterSpacing: '0.5px',
    cursor: 'pointer',
    textTransform: 'uppercase',
    transition: 'color 0.2s',
  },
  hamburger: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: '#fff',
    cursor: 'pointer',
  },
}

export default Navbar
