import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const initialForm = { firstName: '', lastName: '', email: '', phone: '', date: '', time: '' }

const Reservation = () => {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await axios.post(
        'http://localhost:4000/api/v1/reservation/send',
        form,
        { withCredentials: true }
      )
      toast.success(data.message)
      setForm(initialForm)
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="reservation" style={styles.section}>
      <p style={styles.sub}>Book your spot</p>
      <h2 style={styles.heading}>Make a Reservation</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>First Name</label>
            <input style={styles.input} name="firstName" value={form.firstName} onChange={handleChange} placeholder="John" required />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Last Name</label>
            <input style={styles.input} name="lastName" value={form.lastName} onChange={handleChange} placeholder="Doe" required />
          </div>
        </div>

        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input style={styles.input} type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@example.com" required />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Phone</label>
            <input style={styles.input} name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit number" required maxLength={10} />
          </div>
        </div>

        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Date</label>
            <input style={styles.input} type="date" name="date" value={form.date} onChange={handleChange} required />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Time</label>
            <input style={styles.input} type="time" name="time" value={form.time} onChange={handleChange} required />
          </div>
        </div>

        <button type="submit" style={styles.btn} disabled={loading}>
          {loading ? 'Sending...' : 'Reserve Now'}
        </button>
      </form>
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
    fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
    color: '#1a1a1a',
    margin: '0 0 2.5rem',
  },
  form: {
    maxWidth: '680px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.2rem',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
    textAlign: 'left',
  },
  label: {
    fontSize: '0.85rem',
    color: '#555',
    fontWeight: 600,
  },
  input: {
    padding: '0.75rem 1rem',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '0.95rem',
    outline: 'none',
    background: '#fff',
    color: '#1a1a1a',
  },
  btn: {
    padding: '0.9rem',
    background: '#1a1a1a',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    letterSpacing: '0.5px',
    marginTop: '0.5rem',
  },
}

export default Reservation
