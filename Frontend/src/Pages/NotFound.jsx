import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div style={{ padding: 24, fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Arial' }}>
      <h1>404 - Not Found</h1>
      <p>The page you requested does not exist.</p>
      <p>
        <Link to="/">Go to Home</Link>
      </p>
    </div>
  )
}

